# Recipe API - Express + MongoDB

A complete REST API for recipe management with Express.js and MongoDB, designed as a Spoonacular alternative for learning purposes.

## 🚀 Features

- ✅ Random recipes
- ✅ Recipe search with filters (cuisine, diet, meal type, cooking time)
- ✅ Recipe details by ID
- ✅ Similar recipes
- ✅ Autocomplete search
- ✅ Filter by cuisine, meal type, cooking time
- ✅ Nutrition information
- ✅ Full CRUD operations

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

## 🛠️ Installation

### 1. Clone or create the project

```bash
mkdir recipe-api
cd recipe-api
```

### 2. Initialize package.json

```bash
npm init -y
```

### 3. Install dependencies

```bash
npm install express mongoose dotenv cors
npm install -D nodemon
```

### 4. Create folder structure

```bash
mkdir -p src/config src/models src/routes src/controllers src/middleware src/data
```

### 5. Set up environment variables

Create `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/recipe-app
NODE_ENV=development
```

## 💾 MongoDB Setup

### Option 1: Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB:

```bash
   # macOS
   brew services start mongodb-community

   # Windows - MongoDB runs as a service

   # Linux
   sudo systemctl start mongod
```

### Option 2: MongoDB Atlas (Cloud)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster
4. Get connection string
5. Update `.env`:

```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipe-app
```

## 🌱 Seed Database

Populate database with sample recipes:

```bash
npm run seed
```

## 🏃‍♂️ Run the API

### Development mode with auto-reload

```bash
npm run dev
```

### Production mode

```bash
npm start
```

API will be available at: http://localhost:5000

## 📚 API Endpoints

### Base URL
`http://localhost:5000/api/recipes`

### 1. Get Random Recipes

**GET** `/api/recipes/random?number=12`

**Query Parameters:**
- `number` (optional): Number of recipes to return (default: 12)

**Example Response:**
```json
{
  "recipes": [...],
  "number": 12
}
```

### 2. Search Recipes

**GET** `/api/recipes/complexSearch?query=chicken&cuisine=Italian&maxReadyTime=30`

**Query Parameters:**
- `query` (optional): Search term
- `cuisine` (optional): Cuisine type (Italian, Mexican, etc.)
- `diet` (optional): Diet type (vegetarian, vegan, gluten free)
- `type` (optional): Meal type (breakfast, lunch, dinner, dessert)
- `maxReadyTime` (optional): Maximum cooking time in minutes
- `minProtein` (optional): Minimum protein in grams
- `maxCalories` (optional): Maximum calories
- `number` (optional): Results per page (default: 12)
- `offset` (optional): Pagination offset (default: 0)

**Example Response:**
```json
{
  "results": [...],
  "offset": 0,
  "number": 12,
  "totalResults": 45
}
```

### 3. Get Recipe by ID

**GET** `/api/recipes/:id`

**Example Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Chicken Biryani",
  "image": "...",
  "summary": "...",
  "readyInMinutes": 60,
  "servings": 4,
  "extendedIngredients": [...],
  "analyzedInstructions": [...],
  "nutrition": {}
}
```

### 4. Get Similar Recipes

**GET** `/api/recipes/:id/similar?number=6`

**Query Parameters:**
- `number` (optional): Number of similar recipes (default: 6)

### 5. Get Recipes by Cuisine

**GET** `/api/recipes/cuisine/Italian?number=12`

### 6. Get Recipes by Meal Type

**GET** `/api/recipes/type/breakfast?number=12`

### 7. Get Quick Recipes

**GET** `/api/recipes/quick/30?number=12`

Get recipes that can be prepared in 30 minutes or less.

### 8. Autocomplete Search

**GET** `/api/recipes/autocomplete?query=chick&number=5`

Returns recipe titles matching the query.

### 9. Get All Cuisines

**GET** `/api/recipes/cuisines`

Returns list of all available cuisines.

### 10. Get All Dish Types

**GET** `/api/recipes/dish-types`

Returns list of all available dish types.

## 🧪 Testing with cURL

**Get random recipes:**
```bash
curl http://localhost:5000/api/recipes/random?number=5
```

**Search for vegetarian pasta:**
```bash
curl "http://localhost:5000/api/recipes/complexSearch?query=pasta&diet=vegetarian"
```

**Get recipe details:**
```bash
curl http://localhost:5000/api/recipes/RECIPE_ID
```