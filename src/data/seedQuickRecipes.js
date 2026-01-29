import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Recipe from '../models/Recipe.js';

dotenv.config();

const quickRecipes = [
  {
    title: "Shakshuka",
    description: "Eggs poached in a spicy tomato and pepper sauce, perfect for breakfast or brunch.",
    image: "https://images.unsplash.com/photo-1590412200988-a4363c8f30cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 25,
    servings: 4,
    difficulty: "Easy",
    category: "Breakfast",
    cuisines: ["North African", "Middle Eastern"],
    ingredients: [
      { name: "Eggs", quantity: "6", unit: "pieces" },
      { name: "Tomatoes", quantity: "4", unit: "large" },
      { name: "Bell Peppers", quantity: "2", unit: "pieces" },
      { name: "Onion", quantity: "1", unit: "large" },
      { name: "Garlic", quantity: "3", unit: "cloves" },
      { name: "Paprika", quantity: "1", unit: "tsp" },
      { name: "Cumin", quantity: "1", unit: "tsp" },
      { name: "Feta Cheese", quantity: "100", unit: "g" },
      { name: "Parsley", quantity: "1/4", unit: "cup" }
    ],
    instructions: [
      { step: 1, text: "Sauté chopped onion and bell peppers until soft." },
      { step: 2, text: "Add garlic and spices, cook for 1 minute." },
      { step: 3, text: "Add chopped tomatoes and simmer for 10 minutes." },
      { step: 4, text: "Make wells in sauce and crack eggs into them." },
      { step: 5, text: "Cover and cook until eggs are set to your liking." },
      { step: 6, text: "Garnish with feta and parsley." }
    ],
    nutrition: { calories: 220, protein: 12, carbs: 15, fat: 14, fiber: 4 },
    tags: ["Vegetarian", "Quick", "Healthy", "Breakfast"],
    author: "North African",
    rating: 4.7,
    reviewCount: 156,
    prepTime: 10,
    cookTime: 15,
    vegetarian: true,
    glutenFree: true
  },
  {
    title: "Fattoush Salad",
    description: "Lebanese bread salad with crispy pita chips and fresh vegetables.",
    image: "https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Lunch",
    cuisines: ["Lebanese"],
    ingredients: [
      { name: "Pita Bread", quantity: "2", unit: "pieces" },
      { name: "Cucumber", quantity: "1", unit: "large" },
      { name: "Tomatoes", quantity: "3", unit: "medium" },
      { name: "Radishes", quantity: "6", unit: "pieces" },
      { name: "Mint", quantity: "1/2", unit: "cup" },
      { name: "Sumac", quantity: "1", unit: "tsp" },
      { name: "Lemon Juice", quantity: "3", unit: "tbsp" },
      { name: "Olive Oil", quantity: "1/4", unit: "cup" }
    ],
    instructions: [
      { step: 1, text: "Toast pita until crispy, then break into pieces." },
      { step: 2, text: "Chop all vegetables into bite-sized pieces." },
      { step: 3, text: "Whisk lemon juice, olive oil, sumac, salt, and pepper." },
      { step: 4, text: "Toss everything together just before serving." }
    ],
    nutrition: { calories: 180, protein: 4, carbs: 20, fat: 10, fiber: 5 },
    tags: ["Vegetarian", "Vegan", "Quick", "Healthy"],
    author: "Lebanese",
    rating: 4.6,
    reviewCount: 123,
    prepTime: 15,
    cookTime: 5,
    vegetarian: true,
    vegan: true
  }
];

const seedQuickRecipes = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Recipe.insertMany(quickRecipes);
    console.log(`✅ Added ${quickRecipes.length} quick recipes`);
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

seedQuickRecipes();