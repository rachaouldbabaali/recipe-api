import express from 'express';
import {
  getRandomRecipes,
  searchRecipes,
  getRecipeById,
  getSimilarRecipes,
  getRecipesByCuisine,
  getRecipesByType,
  getQuickRecipes,
  getHealthyRecipes,
  autocompleteRecipes,
  getAllCuisines,
  getAllCategories,
  getAllTags,
} from '../controllers/recipeController.js';

const router = express.Router();

// Search & Random
router.get('/random', getRandomRecipes);
router.get('/complexSearch', searchRecipes);
router.get('/autocomplete', autocompleteRecipes);

// Filters
router.get('/cuisine/:cuisine', getRecipesByCuisine);
router.get('/type/:type', getRecipesByType);
router.get('/quick/:maxTime?', getQuickRecipes);
router.get('/healthy', getHealthyRecipes);

// Meta
router.get('/cuisines', getAllCuisines);
router.get('/categories', getAllCategories);
router.get('/tags', getAllTags);

// Single Recipe
router.get('/:id/similar', getSimilarRecipes);
router.get('/:id', getRecipeById);

export default router;