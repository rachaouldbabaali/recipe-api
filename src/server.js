import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/database.js';
import recipeRoutes from './routes/recipes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Halal Recipes API',
    version: '1.0.0',
    endpoints: {
      random: '/api/recipes/random',
      search: '/api/recipes/complexSearch',
      recipeById: '/api/recipes/:id',
      similar: '/api/recipes/:id/similar',
      byCuisine: '/api/recipes/cuisine/:cuisine',
      byType: '/api/recipes/type/:type',
      quick: '/api/recipes/quick/:maxTime',
      healthy: '/api/recipes/healthy',
      autocomplete: '/api/recipes/autocomplete',
      cuisines: '/api/recipes/cuisines',
      categories: '/api/recipes/categories',
      tags: '/api/recipes/tags',
    }
  });
});

app.use('/api/recipes', recipeRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}`);
});