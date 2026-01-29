import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Recipe title is required'],
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  image: {
    type: String,
    required: true,
  },
  readyInMinutes: {
    type: Number,
    required: true,
    min: 1,
  },
  servings: {
    type: Number,
    required: true,
    min: 1,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Medium',
  },
  category: {
    type: String,
    enum: ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Appetizer'],
    default: 'Dinner',
  },
  cuisines: [{
    type: String,
    enum: [
      'Middle Eastern', 'Mediterranean', 'Indian', 'Turkish', 
      'Algerian', 'Pakistani', 'Arabic', 'Asian', 'European',
      'American', 'African', 'Mexican','Lebanese','Palestinian','Jordanian','Syrian','North African'
    ]
  }],
  ingredients: [{
    name: String,
    quantity: String,
    unit: String,
  }],
  instructions: [{
    step: Number,
    text: String,
  }],
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number,
    fiber: Number,
  },
  tags: [{
    type: String,
    enum: [
      'Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 
      'Low-Carb', 'High-Protein', 'Quick', 'Healthy', 
      'Halal', 'Comfort Food', 'One-Pot', 'Meal Prep',
      'Special Occasion', 'Traditional', 'Festive',
      'Street Food', 'Energy Boost', 'Fresh', 'Spicy',
      'Appetizer', 'Dessert', 'Sweet', 'Grilled',
      'Slow Cooked', 'Breakfast'
    ]
  }],
  author: {
    type: String,
    default: 'Community',
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 4.5,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  prepTime: {
    type: Number,
    min: 0,
    default: 0,
  },
  cookTime: {
    type: Number,
    min: 0,
    default: 0,
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Indexes for better search performance
recipeSchema.index({ title: 'text', description: 'text' });
recipeSchema.index({ cuisines: 1 });
recipeSchema.index({ category: 1 });
recipeSchema.index({ tags: 1 });
recipeSchema.index({ readyInMinutes: 1 });
recipeSchema.index({ rating: -1 });

// Virtual for total time (prep + cook)
recipeSchema.virtual('totalTime').get(function() {
  return (this.prepTime || 0) + (this.cookTime || 0);
});

// Virtual for formatted difficulty with icon
recipeSchema.virtual('difficultyIcon').get(function() {
  switch(this.difficulty) {
    case 'Easy': return '🥄';
    case 'Medium': return '🔪';
    case 'Hard': return '👨‍🍳';
    default: return '🍳';
  }
});

// Virtual for formatted tags as string
recipeSchema.virtual('tagsString').get(function() {
  return this.tags?.join(', ') || '';
});

// Virtual for rating stars
recipeSchema.virtual('ratingStars').get(function() {
  return '⭐'.repeat(Math.round(this.rating));
});

const Recipe = mongoose.model('Recipe', recipeSchema);

export default Recipe;