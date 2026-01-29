import Recipe from '../models/Recipe.js';

// @desc    Get random recipes
// @route   GET /api/recipes/random
// @access  Public
export const getRandomRecipes = async (req, res) => {
  try {
    const { number = 12 } = req.query;
    const limit = parseInt(number);

    // Get random recipes using MongoDB aggregation
    const recipes = await Recipe.aggregate([
      { $sample: { size: limit } },
      {
        $addFields: {
          cuisines: { $ifNull: ['$cuisines', []] },
          tags: { $ifNull: ['$tags', []] }
        }
      }
    ]);

    res.json({
      recipes,
      number: recipes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Search recipes
// @route   GET /api/recipes/complexSearch
// @access  Public
export const searchRecipes = async (req, res) => {
  try {
    const {
      query = '',
      cuisine,
      type,
      maxReadyTime,
      minProtein,
      maxCalories,
      number = 12,
      offset = 0,
      tags,
    } = req.query;

    const limit = parseInt(number);
    const skip = parseInt(offset);

    // Build query
    let searchQuery = {};

    // Text search
    if (query) {
      searchQuery.$or = [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
        { 'ingredients.name': { $regex: query, $options: 'i' } }
      ];
    }

    // Cuisine filter
    if (cuisine && cuisine !== 'All Cuisines') {
      searchQuery.cuisines = { $in: [cuisine] };
    }

    // Category filter (meal type)
    if (type && type !== 'All Types') {
      searchQuery.category = type;
    }

    // Time filter
    if (maxReadyTime) {
      searchQuery.readyInMinutes = { $lte: parseInt(maxReadyTime) };
    }

    // Tags filter
    if (tags) {
      const tagsArray = tags.split(',').map(tag => tag.trim());
      searchQuery.tags = { $all: tagsArray };
    }

    // Nutrition filters
    if (minProtein) {
      searchQuery['nutrition.protein'] = { $gte: parseInt(minProtein) };
    }

    if (maxCalories) {
      searchQuery['nutrition.calories'] = { $lte: parseInt(maxCalories) };
    }

    // Execute query
    const recipes = await Recipe.find(searchQuery)
      .sort({ rating: -1 })
      .limit(limit)
      .skip(skip);

    const totalResults = await Recipe.countDocuments(searchQuery);

    res.json({
      results: recipes,
      offset: skip,
      number: recipes.length,
      totalResults,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recipe by ID
// @route   GET /api/recipes/:id
// @access  Public
export const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get similar recipes
// @route   GET /api/recipes/:id/similar
// @access  Public
export const getSimilarRecipes = async (req, res) => {
  try {
    const { number = 6 } = req.query;
    const limit = parseInt(number);

    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({ message: 'Recipe not found' });
    }

    // Find similar recipes based on cuisine and tags
    const similarRecipes = await Recipe.find({
      _id: { $ne: recipe._id },
      $or: [
        { cuisines: { $in: recipe.cuisines } },
        { tags: { $in: recipe.tags } },
        { category: recipe.category }
      ]
    })
    .limit(limit);

    res.json(similarRecipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recipes by cuisine
// @route   GET /api/recipes/cuisine/:cuisine
// @access  Public
export const getRecipesByCuisine = async (req, res) => {
  try {
    const { cuisine } = req.params;
    const { number = 12 } = req.query;
    const limit = parseInt(number);

    const recipes = await Recipe.find({
      cuisines: { $in: [cuisine] }
    })
    .sort({ rating: -1 })
    .limit(limit);

    res.json({
      results: recipes,
      number: recipes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get recipes by meal type
// @route   GET /api/recipes/type/:type
// @access  Public
export const getRecipesByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { number = 12 } = req.query;
    const limit = parseInt(number);

    const recipes = await Recipe.find({
      category: type
    })
    .sort({ rating: -1 })
    .limit(limit);

    res.json({
      results: recipes,
      number: recipes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get quick recipes (under specified time)
// @route   GET /api/recipes/quick/:maxTime
// @access  Public
export const getQuickRecipes = async (req, res) => {
  try {
    const { maxTime = 30 } = req.params;
    const { number = 12 } = req.query;
    const limit = parseInt(number);

    const recipes = await Recipe.find({
      readyInMinutes: { $lte: parseInt(maxTime) },
      tags: 'Quick'
    })
    .sort({ rating: -1 })
    .limit(limit);

    res.json({
      results: recipes,
      number: recipes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get healthy recipes
// @route   GET /api/recipes/healthy
// @access  Public
export const getHealthyRecipes = async (req, res) => {
  try {
    const { number = 12 } = req.query;
    const limit = parseInt(number);

    const recipes = await Recipe.find({
      tags: 'Healthy',
      'nutrition.calories': { $lte: 500 }
    })
    .sort({ rating: -1 })
    .limit(limit);

    res.json({
      results: recipes,
      number: recipes.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Autocomplete recipe search
// @route   GET /api/recipes/autocomplete
// @access  Public
export const autocompleteRecipes = async (req, res) => {
  try {
    const { query, number = 5 } = req.query;
    const limit = parseInt(number);

    if (!query) {
      return res.json([]);
    }

    const recipes = await Recipe.find({
      title: { $regex: `^${query}`, $options: 'i' }
    })
    .select('_id title image')
    .limit(limit);

    res.json(recipes.map(r => ({
      id: r._id,
      title: r.title,
      image: r.image,
    })));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all cuisines
// @route   GET /api/recipes/cuisines
// @access  Public
export const getAllCuisines = async (req, res) => {
  try {
    const cuisines = await Recipe.distinct('cuisines');
    res.json(cuisines.filter(c => c).sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all categories
// @route   GET /api/recipes/categories
// @access  Public
export const getAllCategories = async (req, res) => {
  try {
    const categories = await Recipe.distinct('category');
    res.json(categories.filter(c => c).sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all tags
// @route   GET /api/recipes/tags
// @access  Public
export const getAllTags = async (req, res) => {
  try {
    const tags = await Recipe.distinct('tags');
    res.json(tags.filter(t => t).sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};