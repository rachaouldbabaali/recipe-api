import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Recipe from '../models/Recipe.js';

dotenv.config();

const halalRecipes = [
  {
    title: "Chicken Biryani",
    description: "A fragrant and flavorful rice dish layered with spiced chicken, caramelized onions, and aromatic basmati rice, cooked to perfection with saffron and mint.",
    image: "https://images.unsplash.com/photo-1585937421612-70ca003675ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 90,
    servings: 6,
    difficulty: "Medium",
    category: "Dinner",
    cuisines: ["Pakistani", "Indian", "Middle Eastern"],
    ingredients: [
      { name: "Basmati Rice", quantity: "3", unit: "cups" },
      { name: "Chicken", quantity: "1.5", unit: "kg", original: "1.5 kg chicken, cut into pieces" },
      { name: "Onions", quantity: "4", unit: "large", original: "4 large onions, thinly sliced" },
      { name: "Yogurt", quantity: "1", unit: "cup", original: "1 cup plain yogurt" },
      { name: "Ginger Garlic Paste", quantity: "3", unit: "tbsp", original: "3 tbsp ginger-garlic paste" },
      { name: "Biryani Masala", quantity: "3", unit: "tbsp", original: "3 tbsp biryani masala" },
      { name: "Mint Leaves", quantity: "1", unit: "cup", original: "1 cup fresh mint leaves" },
      { name: "Cilantro", quantity: "1", unit: "cup", original: "1 cup fresh cilantro" },
      { name: "Saffron", quantity: "1", unit: "pinch", original: "1 pinch saffron strands" },
      { name: "Ghee", quantity: "4", unit: "tbsp", original: "4 tbsp ghee or oil" }
    ],
    instructions: [
      { step: 1, text: "Wash and soak basmati rice for 30 minutes. Drain and set aside." },
      { step: 2, text: "Marinate chicken with yogurt, ginger-garlic paste, half the biryani masala, salt, and half the mint and cilantro. Let it marinate for at least 2 hours." },
      { step: 3, text: "Heat ghee in a large pot. Fry sliced onions until golden brown and crispy. Remove half for garnish." },
      { step: 4, text: "Add marinated chicken to the pot and cook for 10 minutes until chicken changes color." },
      { step: 5, text: "In a separate pot, boil water with salt, bay leaves, and cardamom. Add rice and cook until 70% done. Drain." },
      { step: 6, text: "Layer half the rice over the chicken. Sprinkle half the remaining herbs, fried onions, and saffron milk." },
      { step: 7, text: "Add remaining chicken and top with remaining rice. Add final layer of herbs, onions, and saffron." },
      { step: 8, text: "Cover tightly and cook on low heat (dum) for 25-30 minutes." },
      { step: 9, text: "Let it rest for 10 minutes before gently mixing and serving with raita." }
    ],
    nutrition: {
      calories: 520,
      protein: 38,
      carbs: 65,
      fat: 15,
      fiber: 4
    },
    tags: ["Halal", "High-Protein", "Comfort Food", "Special Occasion"],
    author: "Traditional Pakistani",
    rating: 4.9,
    reviewCount: 234,
    prepTime: 40,
    cookTime: 50,
    pricePerServing: 280,
    healthScore: 68,
    vegetarian: false,
    vegan: false,
    glutenFree: true,
    dairyFree: false
  },
  {
    title: "Beef Shawarma",
    description: "Tender, marinated beef strips grilled to perfection and wrapped in warm pita bread with fresh vegetables and creamy garlic sauce.",
    image: "https://images.unsplash.com/photo-1567174662076-ba3c9e2d8c21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 45,
    servings: 4,
    difficulty: "Medium",
    category: "Lunch",
    cuisines: ["Arabic", "Middle Eastern"],
    ingredients: [
      { name: "Beef Sirloin", quantity: "600", unit: "g", original: "600g beef sirloin, thinly sliced" },
      { name: "Pita Bread", quantity: "8", unit: "pieces", original: "8 pita bread rounds" },
      { name: "Yogurt", quantity: "1", unit: "cup", original: "1 cup plain yogurt" },
      { name: "Garlic", quantity: "6", unit: "cloves", original: "6 cloves garlic, minced" },
      { name: "Lemon Juice", quantity: "3", unit: "tbsp", original: "3 tbsp fresh lemon juice" },
      { name: "Shawarma Spices", quantity: "2", unit: "tbsp", original: "2 tbsp shawarma spice mix" },
      { name: "Tahini", quantity: "1/2", unit: "cup", original: "½ cup tahini paste" },
      { name: "Tomatoes", quantity: "3", unit: "medium", original: "3 tomatoes, sliced" },
      { name: "Cucumber", quantity: "1", unit: "large", original: "1 large cucumber, sliced" },
      { name: "Lettuce", quantity: "1", unit: "head", original: "1 head lettuce, shredded" }
    ],
    instructions: [
      { step: 1, text: "Slice beef thinly against the grain for maximum tenderness." },
      { step: 2, text: "Mix yogurt, garlic, lemon juice, shawarma spices, salt, and pepper in a bowl." },
      { step: 3, text: "Marinate beef in the mixture for at least 4 hours or overnight." },
      { step: 4, text: "Heat a grill pan or skillet over high heat. Cook beef in batches until charred and cooked through." },
      { step: 5, text: "Prepare garlic sauce by mixing tahini with lemon juice, garlic, and water until creamy." },
      { step: 6, text: "Warm pita bread in oven or on stovetop." },
      { step: 7, text: "Assemble shawarma: Spread garlic sauce on pita, add lettuce, tomatoes, cucumber, and beef." },
      { step: 8, text: "Roll tightly and wrap in foil or parchment paper for easy eating." }
    ],
    nutrition: {
      calories: 420,
      protein: 35,
      carbs: 45,
      fat: 16,
      fiber: 5
    },
    tags: ["Halal", "High-Protein", "Quick", "Street Food"],
    author: "Middle Eastern Street Food",
    rating: 4.8,
    reviewCount: 189,
    prepTime: 30,
    cookTime: 15,
    pricePerServing: 320,
    healthScore: 72,
    vegetarian: false,
    vegan: false,
    glutenFree: false,
    dairyFree: false
  },
  {
    title: "Hummus with Olive Oil",
    description: "Creamy, smooth chickpea dip made with tahini, lemon juice, and garlic, drizzled with extra virgin olive oil and paprika.",
    image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 15,
    servings: 6,
    difficulty: "Easy",
    category: "Appetizer",
    cuisines: ["Middle Eastern", "Mediterranean"],
    ingredients: [
      { name: "Chickpeas", quantity: "2", unit: "cans", original: "2 cans (15oz each) chickpeas, drained" },
      { name: "Tahini", quantity: "1/3", unit: "cup", original: "⅓ cup tahini paste" },
      { name: "Lemon Juice", quantity: "1/4", unit: "cup", original: "¼ cup fresh lemon juice" },
      { name: "Garlic", quantity: "3", unit: "cloves", original: "3 cloves garlic" },
      { name: "Olive Oil", quantity: "1/4", unit: "cup", original: "¼ cup extra virgin olive oil" },
      { name: "Cumin", quantity: "1", unit: "tsp", original: "1 tsp ground cumin" },
      { name: "Salt", quantity: "1", unit: "tsp", original: "1 tsp salt" },
      { name: "Ice Water", quantity: "3-4", unit: "tbsp", original: "3-4 tbsp ice water" }
    ],
    instructions: [
      { step: 1, text: "Drain and rinse chickpeas thoroughly. Reserve a few for garnish." },
      { step: 2, text: "In a food processor, combine chickpeas, tahini, lemon juice, garlic, cumin, and salt." },
      { step: 3, text: "Blend while slowly adding olive oil through the feed tube." },
      { step: 4, text: "Add ice water one tablespoon at a time until desired creamy consistency is reached." },
      { step: 5, text: "Blend for 3-4 minutes until completely smooth and creamy." },
      { step: 6, text: "Transfer to a serving bowl, create a well in the center with the back of a spoon." },
      { step: 7, text: "Drizzle with olive oil, sprinkle with paprika and reserved chickpeas." },
      { step: 8, text: "Serve with warm pita bread or fresh vegetables." }
    ],
    nutrition: {
      calories: 210,
      protein: 7,
      carbs: 18,
      fat: 13,
      fiber: 6
    },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Healthy", "Quick"],
    author: "Traditional Levantine",
    rating: 4.7,
    reviewCount: 156,
    prepTime: 10,
    cookTime: 0,
    pricePerServing: 85,
    healthScore: 88,
    vegetarian: true,
    vegan: true,
    glutenFree: true,
    dairyFree: true
  },
  {
    title: "Chicken Tagine",
    description: "Slow-cooked chicken stew with preserved lemons, olives, and warm spices, cooked in a traditional clay pot.",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 120,
    servings: 6,
    difficulty: "Medium",
    category: "Dinner",
    cuisines: ["Algerian"],
    ingredients: [
      { name: "Chicken Thighs", quantity: "8", unit: "pieces", original: "8 chicken thighs, bone-in" },
      { name: "Preserved Lemons", quantity: "2", unit: "pieces", original: "2 preserved lemons, quartered" },
      { name: "Green Olives", quantity: "1", unit: "cup", original: "1 cup green olives, pitted" },
      { name: "Onions", quantity: "2", unit: "large", original: "2 large onions, sliced" },
      { name: "Ginger", quantity: "1", unit: "tbsp", original: "1 tbsp grated fresh ginger" },
      { name: "Saffron", quantity: "1", unit: "pinch", original: "1 pinch saffron threads" },
      { name: "Honey", quantity: "2", unit: "tbsp", original: "2 tbsp honey" },
      { name: "Cinnamon Stick", quantity: "1", unit: "piece", original: "1 cinnamon stick" },
      { name: "Chicken Stock", quantity: "2", unit: "cups", original: "2 cups chicken stock" },
      { name: "Cilantro", quantity: "1/2", unit: "cup", original: "½ cup fresh cilantro, chopped" }
    ],
    instructions: [
      { step: 1, text: "Season chicken thighs with salt, pepper, and half the spices." },
      { step: 2, text: "Heat oil in tagine or heavy pot. Brown chicken on both sides, then remove." },
      { step: 3, text: "In the same pot, sauté onions until soft and golden." },
      { step: 4, text: "Add ginger, remaining spices, and cinnamon stick. Cook for 1 minute until fragrant." },
      { step: 5, text: "Return chicken to pot. Add preserved lemons, honey, and chicken stock." },
      { step: 6, text: "Bring to a boil, then reduce heat to low. Cover and simmer for 1 hour." },
      { step: 7, text: "Add olives and cook for another 15 minutes." },
      { step: 8, text: "Garnish with fresh cilantro and serve with couscous or crusty bread." }
    ],
    nutrition: {
      calories: 380,
      protein: 32,
      carbs: 18,
      fat: 20,
      fiber: 3
    },
    tags: ["Halal", "Comfort Food", "One-Pot", "Slow Cooked"],
    author: "Traditional",
    rating: 4.8,
    reviewCount: 127,
    prepTime: 30,
    cookTime: 90,
    pricePerServing: 310,
    healthScore: 75,
    vegetarian: false,
    vegan: false,
    glutenFree: true,
    dairyFree: true
  },
  {
    title: "Falafel Plate",
    description: "Crispy, golden-brown chickpea patties served with tahini sauce, fresh salad, and warm pita bread.",
    image: "https://images.unsplash.com/photo-1579626572329-783b619896c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 50,
    servings: 4,
    difficulty: "Medium",
    category: "Lunch",
    cuisines: ["Middle Eastern", "Mediterranean"],
    ingredients: [
      { name: "Dried Chickpeas", quantity: "2", unit: "cups", original: "2 cups dried chickpeas" },
      { name: "Parsley", quantity: "1", unit: "bunch", original: "1 large bunch fresh parsley" },
      { name: "Cilantro", quantity: "1", unit: "bunch", original: "1 bunch fresh cilantro" },
      { name: "Onion", quantity: "1", unit: "large", original: "1 large onion, chopped" },
      { name: "Garlic", quantity: "5", unit: "cloves", original: "5 cloves garlic" },
      { name: "Cumin", quantity: "2", unit: "tsp", original: "2 tsp ground cumin" },
      { name: "Baking Soda", quantity: "1", unit: "tsp", original: "1 tsp baking soda" },
      { name: "Sesame Seeds", quantity: "2", unit: "tbsp", original: "2 tbsp sesame seeds" },
      { name: "Pita Bread", quantity: "4", unit: "pieces", original: "4 pita bread rounds" },
      { name: "Mixed Salad", quantity: "4", unit: "cups", original: "4 cups mixed salad greens" }
    ],
    instructions: [
      { step: 1, text: "Soak dried chickpeas in plenty of water overnight (at least 12 hours)." },
      { step: 2, text: "Drain chickpeas and pat dry. Do not cook them." },
      { step: 3, text: "In a food processor, combine chickpeas, parsley, cilantro, onion, garlic, and spices." },
      { step: 4, text: "Pulse until mixture is finely ground but not pureed." },
      { step: 5, text: "Add baking soda and sesame seeds. Mix well and refrigerate for 30 minutes." },
      { step: 6, text: "Form mixture into small patties or balls." },
      { step: 7, text: "Heat oil to 350°F (175°C) and fry falafel until golden brown and crispy." },
      { step: 8, text: "Serve hot with tahini sauce, salad, and warm pita bread." }
    ],
    nutrition: {
      calories: 320,
      protein: 14,
      carbs: 40,
      fat: 12,
      fiber: 10
    },
    tags: ["Vegetarian", "Vegan", "High-Protein", "Healthy", "Street Food"],
    author: "Traditional Egyptian",
    rating: 4.7,
    reviewCount: 203,
    prepTime: 30,
    cookTime: 20,
    pricePerServing: 195,
    healthScore: 85,
    vegetarian: true,
    vegan: true,
    glutenFree: false,
    dairyFree: true
  },
  {
    title: "Turkish Lentil Soup",
    description: "Comforting red lentil soup flavored with Turkish spices, topped with dried mint and a squeeze of lemon.",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 40,
    servings: 6,
    difficulty: "Easy",
    category: "Lunch",
    cuisines: ["Turkish", "Middle Eastern"],
    ingredients: [
      { name: "Red Lentils", quantity: "2", unit: "cups", original: "2 cups red lentils, rinsed" },
      { name: "Onion", quantity: "1", unit: "large", original: "1 large onion, chopped" },
      { name: "Carrots", quantity: "2", unit: "medium", original: "2 medium carrots, chopped" },
      { name: "Potatoes", quantity: "2", unit: "medium", original: "2 medium potatoes, cubed" },
      { name: "Tomato Paste", quantity: "2", unit: "tbsp", original: "2 tbsp tomato paste" },
      { name: "Red Pepper Paste", quantity: "1", unit: "tbsp", original: "1 tbsp red pepper paste (optional)" },
      { name: "Cumin", quantity: "1", unit: "tsp", original: "1 tsp ground cumin" },
      { name: "Dried Mint", quantity: "1", unit: "tbsp", original: "1 tbsp dried mint" },
      { name: "Lemon", quantity: "1", unit: "piece", original: "1 lemon, cut into wedges" },
      { name: "Vegetable Stock", quantity: "6", unit: "cups", original: "6 cups vegetable stock" }
    ],
    instructions: [
      { step: 1, text: "Rinse red lentils thoroughly until water runs clear." },
      { step: 2, text: "In a large pot, sauté onion and carrots in olive oil until softened." },
      { step: 3, text: "Add tomato paste and red pepper paste. Cook for 2 minutes." },
      { step: 4, text: "Add lentils, potatoes, cumin, and vegetable stock." },
      { step: 5, text: "Bring to a boil, then reduce heat and simmer for 25-30 minutes until lentils are tender." },
      { step: 6, text: "Use an immersion blender to puree the soup to desired consistency (optional)." },
      { step: 7, text: "Stir in dried mint and adjust seasoning." },
      { step: 8, text: "Serve hot with lemon wedges and crusty bread." }
    ],
    nutrition: {
      calories: 240,
      protein: 16,
      carbs: 42,
      fat: 3,
      fiber: 9
    },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Healthy", "Comfort Food"],
    author: "Traditional Turkish",
    rating: 4.6,
    reviewCount: 178,
    prepTime: 15,
    cookTime: 25,
    pricePerServing: 110,
    healthScore: 90,
    vegetarian: true,
    vegan: true,
    glutenFree: true,
    dairyFree: true
  },
  {
    title: "Date and Banana Smoothie",
    description: "Energy-boosting smoothie made with dates, banana, and almond milk, perfect for suhoor or breakfast.",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 10,
    servings: 2,
    difficulty: "Easy",
    category: "Breakfast",
    cuisines: ["Middle Eastern"],
    ingredients: [
      { name: "Dates", quantity: "8", unit: "pieces", original: "8 Medjool dates, pitted" },
      { name: "Bananas", quantity: "2", unit: "large", original: "2 large ripe bananas" },
      { name: "Almond Milk", quantity: "2", unit: "cups", original: "2 cups unsweetened almond milk" },
      { name: "Greek Yogurt", quantity: "1/2", unit: "cup", original: "½ cup Greek yogurt" },
      { name: "Honey", quantity: "1", unit: "tbsp", original: "1 tbsp honey (optional)" },
      { name: "Cinnamon", quantity: "1/2", unit: "tsp", original: "½ tsp ground cinnamon" },
      { name: "Chia Seeds", quantity: "1", unit: "tbsp", original: "1 tbsp chia seeds" },
      { name: "Ice Cubes", quantity: "1", unit: "cup", original: "1 cup ice cubes" }
    ],
    instructions: [
      { step: 1, text: "Soak dates in warm water for 10 minutes to soften." },
      { step: 2, text: "Peel bananas and break into chunks." },
      { step: 3, text: "In a blender, combine soaked dates, bananas, almond milk, and Greek yogurt." },
      { step: 4, text: "Add cinnamon, chia seeds, and honey if using." },
      { step: 5, text: "Blend on high until smooth and creamy." },
      { step: 6, text: "Add ice cubes and blend again until smooth." },
      { step: 7, text: "Taste and adjust sweetness if needed." },
      { step: 8, text: "Pour into glasses and serve immediately." }
    ],
    nutrition: {
      calories: 280,
      protein: 8,
      carbs: 62,
      fat: 3,
      fiber: 8
    },
    tags: ["Vegetarian", "Quick", "Healthy", "Breakfast", "Energy Boost"],
    author: "Traditional Arabic",
    rating: 4.5,
    reviewCount: 94,
    prepTime: 10,
    cookTime: 0,
    pricePerServing: 125,
    healthScore: 82,
    vegetarian: true,
    vegan: false,
    glutenFree: true,
    dairyFree: false
  },
  {
    title: "Chicken Kebab",
    description: "Tender, marinated chicken skewers grilled to perfection, served with rice pilaf and grilled vegetables.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 35,
    servings: 4,
    difficulty: "Easy",
    category: "Dinner",
    cuisines: ["Turkish", "Middle Eastern"],
    ingredients: [
      { name: "Chicken Breast", quantity: "600", unit: "g", original: "600g chicken breast, cubed" },
      { name: "Yogurt", quantity: "1/2", unit: "cup", original: "½ cup plain yogurt" },
      { name: "Lemon Juice", quantity: "3", unit: "tbsp", original: "3 tbsp fresh lemon juice" },
      { name: "Olive Oil", quantity: "2", unit: "tbsp", original: "2 tbsp olive oil" },
      { name: "Garlic", quantity: "4", unit: "cloves", original: "4 cloves garlic, minced" },
      { name: "Paprika", quantity: "1", unit: "tsp", original: "1 tsp paprika" },
      { name: "Cumin", quantity: "1", unit: "tsp", original: "1 tsp ground cumin" },
      { name: "Sumac", quantity: "1", unit: "tsp", original: "1 tsp sumac" },
      { name: "Bell Peppers", quantity: "2", unit: "pieces", original: "2 bell peppers, cubed" },
      { name: "Onion", quantity: "1", unit: "large", original: "1 large onion, cubed" }
    ],
    instructions: [
      { step: 1, text: "Cut chicken breast into 1-inch cubes for even cooking." },
      { step: 2, text: "In a bowl, mix yogurt, lemon juice, olive oil, garlic, and all spices." },
      { step: 3, text: "Add chicken to marinade, cover, and refrigerate for at least 2 hours or overnight." },
      { step: 4, text: "Soak wooden skewers in water for 30 minutes to prevent burning." },
      { step: 5, text: "Thread chicken, bell peppers, and onions onto skewers alternately." },
      { step: 6, text: "Preheat grill or grill pan to medium-high heat." },
      { step: 7, text: "Grill kebabs for 8-10 minutes, turning occasionally, until chicken is cooked through." },
      { step: 8, text: "Serve hot with rice pilaf, salad, and garlic sauce." }
    ],
    nutrition: {
      calories: 280,
      protein: 35,
      carbs: 12,
      fat: 10,
      fiber: 3
    },
    tags: ["Halal", "High-Protein", "Quick", "Grilled", "Healthy"],
    author: "Traditional Turkish",
    rating: 4.7,
    reviewCount: 165,
    prepTime: 25,
    cookTime: 10,
    pricePerServing: 240,
    healthScore: 78,
    vegetarian: false,
    vegan: false,
    glutenFree: true,
    dairyFree: false
  },
  {
    title: "Tabbouleh Salad",
    description: "Fresh parsley salad with bulgur wheat, tomatoes, mint, and a zesty lemon dressing, perfect as a side dish.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 30,
    servings: 6,
    difficulty: "Easy",
    category: "Appetizer",
    cuisines: ["Lebanese", "Middle Eastern"],
    ingredients: [
      { name: "Parsley", quantity: "3", unit: "bunches", original: "3 large bunches flat-leaf parsley" },
      { name: "Bulgur Wheat", quantity: "1/2", unit: "cup", original: "½ cup fine bulgur wheat" },
      { name: "Tomatoes", quantity: "4", unit: "medium", original: "4 medium tomatoes, finely chopped" },
      { name: "Green Onions", quantity: "6", unit: "pieces", original: "6 green onions, finely chopped" },
      { name: "Mint", quantity: "1/2", unit: "cup", original: "½ cup fresh mint leaves, chopped" },
      { name: "Lemon Juice", quantity: "1/3", unit: "cup", original: "⅓ cup fresh lemon juice" },
      { name: "Olive Oil", quantity: "1/3", unit: "cup", original: "⅓ cup extra virgin olive oil" },
      { name: "Cucumber", quantity: "1", unit: "medium", original: "1 medium cucumber, finely chopped" }
    ],
    instructions: [
      { step: 1, text: "Rinse bulgur wheat and soak in hot water for 15 minutes. Drain well." },
      { step: 2, text: "Wash parsley thoroughly and dry completely. Finely chop with a sharp knife (do not use food processor)." },
      { step: 3, text: "Finely chop tomatoes, green onions, cucumber, and mint leaves." },
      { step: 4, text: "In a large bowl, combine chopped parsley, vegetables, and drained bulgur." },
      { step: 5, text: "In a small bowl, whisk together lemon juice, olive oil, salt, and pepper." },
      { step: 6, text: "Pour dressing over salad and toss gently to combine." },
      { step: 7, text: "Let salad rest for 15-20 minutes to allow flavors to meld." },
      { step: 8, text: "Serve at room temperature with lettuce leaves for scooping." }
    ],
    nutrition: {
      calories: 180,
      protein: 4,
      carbs: 18,
      fat: 12,
      fiber: 6
    },
    tags: ["Vegetarian", "Vegan", "Gluten-Free", "Healthy", "Fresh"],
    author: "Traditional Lebanese",
    rating: 4.6,
    reviewCount: 142,
    prepTime: 25,
    cookTime: 0,
    pricePerServing: 95,
    healthScore: 92,
    vegetarian: true,
    vegan: true,
    glutenFree: false,
    dairyFree: true
  },
  {
    title: "Kunafa with Cheese",
    description: "Sweet cheese pastry made with shredded kataifi dough, filled with Akkawi cheese and soaked in sugar syrup.",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 75,
    servings: 12,
    difficulty: "Hard",
    category: "Dessert",
    cuisines: ["Palestinian", "Middle Eastern"],
    ingredients: [
      { name: "Kataifi Dough", quantity: "500", unit: "g", original: "500g kataifi dough (shredded phyllo)" },
      { name: "Akkawi Cheese", quantity: "500", unit: "g", original: "500g Akkawi cheese, grated" },
      { name: "Butter", quantity: "200", unit: "g", original: "200g unsalted butter, melted" },
      { name: "Sugar", quantity: "2", unit: "cups", original: "2 cups sugar" },
      { name: "Water", quantity: "1", unit: "cup", original: "1 cup water" },
      { name: "Lemon Juice", quantity: "1", unit: "tbsp", original: "1 tbsp lemon juice" },
      { name: "Rose Water", quantity: "1", unit: "tsp", original: "1 tsp rose water" },
      { name: "Pistachios", quantity: "1/2", unit: "cup", original: "½ cup crushed pistachios" },
      { name: "Heavy Cream", quantity: "1/2", unit: "cup", original: "½ cup heavy cream (optional)" }
    ],
    instructions: [
      { step: 1, text: "Soak Akkawi cheese in water for 2 hours to reduce saltiness. Drain and grate." },
      { step: 2, text: "Prepare syrup: Combine sugar, water, and lemon juice. Boil for 10 minutes, then add rose water. Cool completely." },
      { step: 3, text: "Shred kataifi dough and mix with melted butter until all strands are coated." },
      { step: 4, text: "Press half the dough mixture into a greased baking pan (9x13 inch)." },
      { step: 5, text: "Spread grated cheese evenly over the dough layer." },
      { step: 6, text: "Top with remaining dough, pressing down gently." },
      { step: 7, text: "Bake at 350°F (175°C) for 40-45 minutes until golden brown." },
      { step: 8, text: "Immediately pour cold syrup over hot kunafa. Let it absorb for 10 minutes." },
      { step: 9, text: "Invert onto serving plate, garnish with pistachios, and serve warm." }
    ],
    nutrition: {
      calories: 420,
      protein: 12,
      carbs: 58,
      fat: 18,
      fiber: 2
    },
    tags: ["Vegetarian", "Dessert", "Sweet", "Special Occasion"],
    author: "Traditional Palestinian",
    rating: 4.9,
    reviewCount: 267,
    prepTime: 45,
    cookTime: 45,
    pricePerServing: 180,
    healthScore: 35,
    vegetarian: true,
    vegan: false,
    glutenFree: false,
    dairyFree: false
  },
  {
    title: "Lamb Mansaf",
    description: "Jordan's national dish featuring tender lamb cooked in fermented dried yogurt sauce, served over rice and bread.",
    image: "https://images.unsplash.com/photo-1600334582222-9530d74cdf8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 150,
    servings: 8,
    difficulty: "Hard",
    category: "Dinner",
    cuisines: ["Jordanian", "Middle Eastern"],
    ingredients: [
      { name: "Lamb Shoulder", quantity: "2", unit: "kg", original: "2kg lamb shoulder, cut into pieces" },
      { name: "Jameed", quantity: "500", unit: "g", original: "500g jameed (dried fermented yogurt)" },
      { name: "Basmati Rice", quantity: "4", unit: "cups", original: "4 cups basmati rice" },
      { name: "Shrak Bread", quantity: "4", unit: "pieces", original: "4 large shrak or markook bread" },
      { name: "Almonds", quantity: "1", unit: "cup", original: "1 cup blanched almonds" },
      { name: "Pine Nuts", quantity: "1/2", unit: "cup", original: "½ cup pine nuts" },
      { name: "Onions", quantity: "2", unit: "large", original: "2 large onions, chopped" },
      { name: "Bay Leaves", quantity: "3", unit: "pieces", original: "3 bay leaves" },
      { name: "Cardamom", quantity: "6", unit: "pods", original: "6 cardamom pods" },
      { name: "Cinnamon Stick", quantity: "2", unit: "pieces", original: "2 cinnamon sticks" }
    ],
    instructions: [
      { step: 1, text: "Soak jameed in water overnight. Blend until smooth to make yogurt sauce." },
      { step: 2, text: "Brown lamb pieces in a large pot. Remove and set aside." },
      { step: 3, text: "In the same pot, sauté onions until golden. Return lamb and add spices." },
      { step: 4, text: "Add water to cover lamb and simmer for 1.5 hours until tender." },
      { step: 5, text: "Strain jameed sauce and add to lamb. Cook for another 30 minutes." },
      { step: 6, text: "Toast almonds and pine nuts in ghee until golden." },
      { step: 7, text: "Cook rice with lamb broth and spices until fluffy." },
      { step: 8, text: "Line serving platter with bread, top with rice, then lamb. Pour sauce over everything." },
      { step: 9, text: "Garnish with toasted nuts and serve family-style." }
    ],
    nutrition: {
      calories: 650,
      protein: 45,
      carbs: 75,
      fat: 22,
      fiber: 4
    },
    tags: ["Halal", "Special Occasion", "Traditional", "Festive"],
    author: "Traditional Jordanian",
    rating: 4.9,
    reviewCount: 189,
    prepTime: 60,
    cookTime: 90,
    pricePerServing: 450,
    healthScore: 62,
    vegetarian: false,
    vegan: false,
    glutenFree: false,
    dairyFree: false
  },
  {
    title: "Muhammara Dip",
    description: "Spicy red pepper and walnut dip from Syria, flavored with pomegranate molasses and cumin.",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    readyInMinutes: 25,
    servings: 6,
    difficulty: "Easy",
    category: "Appetizer",
    cuisines: ["Syrian", "Middle Eastern"],
    ingredients: [
      { name: "Roasted Red Peppers", quantity: "4", unit: "large", original: "4 large red bell peppers, roasted" },
      { name: "Walnuts", quantity: "1", unit: "cup", original: "1 cup walnuts, toasted" },
      { name: "Breadcrumbs", quantity: "1/2", unit: "cup", original: "½ cup breadcrumbs" },
      { name: "Pomegranate Molasses", quantity: "3", unit: "tbsp", original: "3 tbsp pomegranate molasses" },
      { name: "Lemon Juice", quantity: "2", unit: "tbsp", original: "2 tbsp fresh lemon juice" },
      { name: "Garlic", quantity: "2", unit: "cloves", original: "2 cloves garlic" },
      { name: "Cumin", quantity: "1", unit: "tsp", original: "1 tsp ground cumin" },
      { name: "Red Pepper Flakes", quantity: "1", unit: "tsp", original: "1 tsp red pepper flakes" },
      { name: "Olive Oil", quantity: "1/4", unit: "cup", original: "¼ cup olive oil" },
      { name: "Pomegranate Seeds", quantity: "1/4", unit: "cup", original: "¼ cup pomegranate seeds for garnish" }
    ],
    instructions: [
      { step: 1, text: "Roast red peppers over open flame or under broiler until charred. Place in bowl, cover with plastic wrap for 10 minutes." },
      { step: 2, text: "Peel skins, remove seeds, and chop peppers." },
      { step: 3, text: "Toast walnuts in dry pan until fragrant, about 5 minutes." },
      { step: 4, text: "In a food processor, combine roasted peppers, walnuts, breadcrumbs, garlic, cumin, and red pepper flakes." },
      { step: 5, text: "Pulse until mixture is coarse but well combined." },
      { step: 6, text: "Add pomegranate molasses and lemon juice. Process until smooth." },
      { step: 7, text: "With processor running, slowly drizzle in olive oil until emulsified." },
      { step: 8, text: "Transfer to serving bowl, garnish with pomegranate seeds and drizzle of olive oil." },
      { step: 9, text: "Serve with warm pita bread or fresh vegetables." }
    ],
    nutrition: {
      calories: 210,
      protein: 5,
      carbs: 15,
      fat: 16,
      fiber: 3
    },
    tags: ["Vegetarian", "Vegan", "Healthy", "Spicy", "Appetizer"],
    author: "Traditional Syrian",
    rating: 4.7,
    reviewCount: 134,
    prepTime: 20,
    cookTime: 5,
    pricePerServing: 115,
    healthScore: 80,
    vegetarian: true,
    vegan: true,
    glutenFree: false,
    dairyFree: true
  }
];

const seedDatabase = async () => {
  try {
    console.log('🔍 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing recipes
    await mongoose.connection.db.collection('recipes').deleteMany({});
    console.log('🗑️  Cleared existing recipes');

    // Insert new recipes
    await Recipe.insertMany(halalRecipes);
    console.log(`✅ Successfully seeded ${halalRecipes.length} halal recipes`);

    // Show statistics
    const count = await Recipe.countDocuments();
    console.log(`📊 Total recipes in database: ${count}`);
    
    // Show cuisine distribution
    const cuisines = await Recipe.distinct('cuisines');
    console.log(`🌍 Available cuisines: ${cuisines.filter(c => c).length} types`);
    
    // Show category distribution
    const categories = await Recipe.distinct('category');
    console.log(`📂 Categories: ${categories.join(', ')}`);
    
    // Show tags distribution
    const tags = await Recipe.distinct('tags');
    console.log(`🏷️  Tags: ${tags.length} types`);
    
    // Show difficulty distribution
    const difficulties = await Recipe.aggregate([
      { $group: { _id: '$difficulty', count: { $sum: 1 } } }
    ]);
    console.log('📈 Difficulty distribution:');
    difficulties.forEach(d => console.log(`   ${d._id}: ${d.count} recipes`));
    
    // Show a sample recipe
    const sample = await Recipe.findOne();
    console.log('\n📝 Sample recipe preview:');
    console.log(`   Title: ${sample.title}`);
    console.log(`   Category: ${sample.category}`);
    console.log(`   Ready in: ${sample.readyInMinutes} minutes`);
    console.log(`   Rating: ${sample.rating} ⭐ (${sample.reviewCount} reviews)`);
    
    mongoose.connection.close();
    console.log('\n👋 Database connection closed');
    console.log('🎉 Seeding complete! Your halal recipes are ready to use.');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();