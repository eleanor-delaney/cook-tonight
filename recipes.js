// The recipe "database" for the app. Each recipe lists:
//   minutes      – total time to make it
//   tags         – dietary labels used by the filters
//   glutenSwaps  – (optional) how to make a recipe gluten-free:
//                  { "ingredient in the list": "what to use instead" }.
//                  Recipes tagged "gluten-free" don't need any swaps.
//   ingredients  – main ingredients (salt, pepper and oil are assumed)
//   steps        – short instructions
const RECIPES = [
  {
    id: "egg-fried-rice", name: "Egg Fried Rice", minutes: 15,
    tags: ["vegetarian", "dairy-free"],
    glutenSwaps: { "soy sauce": "tamari (gluten-free soy sauce)" },
    ingredients: ["rice", "egg", "frozen peas", "green onion", "soy sauce"],
    steps: [
      "Heat oil in a large pan over medium-high heat.",
      "Scramble the eggs, then push them to the side.",
      "Add cold cooked rice and peas; stir-fry 3–4 minutes.",
      "Stir in soy sauce and sliced green onion. Serve hot."
    ]
  },
  {
    id: "quesadillas", name: "Cheesy Bean Quesadillas", minutes: 15,
    tags: ["vegetarian"],
    glutenSwaps: { "tortilla": "corn tortillas" },
    ingredients: ["tortilla", "cheese", "black beans", "salsa"],
    steps: [
      "Mash the beans lightly with a fork.",
      "Spread beans on half of each tortilla and top with cheese.",
      "Fold and cook in a dry pan 2–3 minutes per side until golden.",
      "Cut into wedges and serve with salsa."
    ]
  },
  {
    id: "pesto-pasta", name: "Pesto Pasta with Tomatoes", minutes: 20,
    tags: ["vegetarian"],
    glutenSwaps: { "pasta": "gluten-free pasta" },
    ingredients: ["pasta", "pesto", "tomato", "parmesan"],
    steps: [
      "Boil pasta in salted water until tender; save a splash of pasta water.",
      "Halve or chop the tomatoes.",
      "Toss the drained pasta with pesto and a little pasta water.",
      "Top with tomatoes and grated parmesan."
    ]
  },
  {
    id: "chicken-stir-fry", name: "Chicken Veggie Stir-Fry", minutes: 25,
    tags: ["dairy-free"],
    glutenSwaps: { "soy sauce": "tamari (gluten-free soy sauce)" },
    ingredients: ["chicken", "broccoli", "carrot", "soy sauce", "garlic", "rice"],
    steps: [
      "Start the rice cooking.",
      "Slice chicken into strips; brown in a hot oiled pan, then set aside.",
      "Stir-fry broccoli and sliced carrots 4 minutes, adding minced garlic at the end.",
      "Return the chicken, add soy sauce, and toss. Serve over rice."
    ]
  },
  {
    id: "tomato-soup-grilled-cheese", name: "Tomato Soup & Grilled Cheese", minutes: 25,
    tags: ["vegetarian"],
    glutenSwaps: { "bread": "gluten-free bread" },
    ingredients: ["canned tomatoes", "onion", "bread", "cheese", "butter"],
    steps: [
      "Soften chopped onion in a pot, add canned tomatoes and a cup of water.",
      "Simmer 10 minutes, then blend or mash until smooth; season.",
      "Butter the bread, fill with cheese, and toast in a pan until melted.",
      "Dunk and enjoy."
    ]
  },
  {
    id: "breakfast-tacos", name: "Breakfast Tacos", minutes: 15,
    tags: ["vegetarian"],
    glutenSwaps: { "tortilla": "corn tortillas" },
    ingredients: ["egg", "tortilla", "cheese", "potato", "salsa"],
    steps: [
      "Dice the potato small and pan-fry until crisp, about 8 minutes.",
      "Add beaten eggs and scramble together.",
      "Warm the tortillas and fill with the egg mixture and cheese.",
      "Top with salsa."
    ]
  },
  {
    id: "black-bean-chili", name: "Black Bean Chili", minutes: 40,
    tags: ["vegetarian", "dairy-free", "gluten-free"],
    ingredients: ["black beans", "canned tomatoes", "onion", "bell pepper", "garlic", "chili powder"],
    steps: [
      "Cook chopped onion and bell pepper in oil until soft.",
      "Add minced garlic and chili powder; stir 1 minute.",
      "Add beans (with their liquid) and tomatoes; simmer 25 minutes.",
      "Season to taste and serve with any toppings you have."
    ]
  },
  {
    id: "sheet-pan-sausage", name: "Sheet-Pan Sausage & Veggies", minutes: 35,
    tags: ["dairy-free"],
    glutenSwaps: { "sausage": "sausage labeled gluten-free" },
    ingredients: ["sausage", "potato", "bell pepper", "onion"],
    steps: [
      "Heat the oven to 425°F (220°C).",
      "Chop everything into bite-size pieces and toss with oil, salt and pepper.",
      "Spread on a sheet pan and roast 25 minutes, stirring halfway.",
      "Serve straight from the pan."
    ]
  },
  {
    id: "mac-and-cheese", name: "Stovetop Mac & Cheese", minutes: 20,
    tags: ["vegetarian"],
    glutenSwaps: { "pasta": "gluten-free pasta" },
    ingredients: ["pasta", "cheese", "milk", "butter"],
    steps: [
      "Boil pasta until just tender and drain.",
      "In the same pot, melt butter and add milk.",
      "Stir in shredded cheese over low heat until smooth.",
      "Add the pasta back and stir to coat."
    ]
  },
  {
    id: "chicken-alfredo", name: "Chicken Alfredo", minutes: 30,
    tags: [],
    glutenSwaps: { "pasta": "gluten-free pasta" },
    ingredients: ["pasta", "chicken", "cream", "parmesan", "garlic", "butter"],
    steps: [
      "Boil pasta. Meanwhile, season and cook the chicken in a pan; slice it.",
      "Melt butter in the pan, add garlic, then the cream; simmer 3 minutes.",
      "Stir in parmesan until smooth.",
      "Toss with pasta and top with the chicken."
    ]
  },
  {
    id: "veggie-omelet", name: "Veggie Omelet", minutes: 10,
    tags: ["vegetarian", "gluten-free"],
    ingredients: ["egg", "spinach", "cheese", "tomato"],
    steps: [
      "Beat the eggs with a pinch of salt.",
      "Wilt the spinach in an oiled pan, then pour in the eggs.",
      "When nearly set, add cheese and chopped tomato to one half.",
      "Fold and slide onto a plate."
    ]
  },
  {
    id: "teriyaki-salmon", name: "Teriyaki Salmon Bowls", minutes: 25,
    tags: ["dairy-free"],
    glutenSwaps: { "soy sauce": "tamari (gluten-free soy sauce)" },
    ingredients: ["salmon", "rice", "soy sauce", "honey", "cucumber"],
    steps: [
      "Start the rice cooking.",
      "Mix soy sauce and honey for a quick teriyaki glaze.",
      "Pan-sear the salmon 4 minutes per side, adding the glaze at the end.",
      "Serve over rice with sliced cucumber."
    ]
  },
  {
    id: "peanut-noodles", name: "Cold Peanut Noodles", minutes: 15,
    tags: ["vegetarian", "dairy-free"],
    glutenSwaps: { "noodles": "rice noodles", "soy sauce": "tamari (gluten-free soy sauce)" },
    ingredients: ["noodles", "peanut butter", "soy sauce", "cucumber", "carrot"],
    steps: [
      "Cook the noodles, then rinse under cold water.",
      "Whisk peanut butter, soy sauce and a little warm water into a sauce.",
      "Shred the carrot and slice the cucumber.",
      "Toss everything together."
    ]
  },
  {
    id: "beef-tacos", name: "Ground Beef Tacos", minutes: 20,
    tags: ["dairy-free"],
    glutenSwaps: { "tortilla": "corn tortillas" },
    ingredients: ["ground beef", "tortilla", "onion", "lettuce", "salsa", "chili powder"],
    steps: [
      "Brown the beef with chopped onion; drain the fat.",
      "Stir in chili powder and a splash of water; simmer 5 minutes.",
      "Warm the tortillas.",
      "Fill with beef, shredded lettuce and salsa."
    ]
  },
  {
    id: "chicken-noodle-soup", name: "Quick Chicken Noodle Soup", minutes: 40,
    tags: ["dairy-free"],
    glutenSwaps: { "noodles": "rice noodles", "chicken broth": "chicken broth labeled gluten-free" },
    ingredients: ["chicken", "noodles", "carrot", "celery", "onion", "chicken broth"],
    steps: [
      "Soften chopped onion, carrot and celery in a pot with oil.",
      "Add broth and the chicken; simmer 20 minutes.",
      "Remove and shred the chicken, then add the noodles and cook until tender.",
      "Return the chicken and season to taste."
    ]
  },
  {
    id: "loaded-baked-potato", name: "Loaded Baked Potatoes", minutes: 60,
    tags: ["vegetarian", "gluten-free"],
    ingredients: ["potato", "cheese", "sour cream", "green onion", "butter"],
    steps: [
      "Heat the oven to 400°F (200°C). Prick the potatoes and rub with oil and salt.",
      "Bake about 50 minutes until soft inside.",
      "Split open and add butter and cheese.",
      "Top with sour cream and green onion."
    ]
  },
  {
    id: "caprese-sandwich", name: "Caprese Sandwich", minutes: 10,
    tags: ["vegetarian"],
    glutenSwaps: { "bread": "gluten-free bread" },
    ingredients: ["bread", "mozzarella", "tomato", "basil"],
    steps: [
      "Toast the bread if you like.",
      "Layer sliced mozzarella, tomato and basil.",
      "Drizzle with oil and season with salt and pepper.",
      "Close and cut in half."
    ]
  },
  {
    id: "chickpea-curry", name: "Chickpea Coconut Curry", minutes: 30,
    tags: ["vegetarian", "dairy-free", "gluten-free"],
    ingredients: ["chickpeas", "coconut milk", "onion", "curry powder", "spinach", "rice"],
    steps: [
      "Start the rice cooking.",
      "Soften chopped onion in oil, then stir in curry powder for 1 minute.",
      "Add drained chickpeas and coconut milk; simmer 15 minutes.",
      "Stir in spinach until wilted. Serve over rice."
    ]
  },
  {
    id: "spaghetti-meat-sauce", name: "Spaghetti with Meat Sauce", minutes: 35,
    tags: ["dairy-free"],
    glutenSwaps: { "pasta": "gluten-free pasta" },
    ingredients: ["pasta", "ground beef", "canned tomatoes", "onion", "garlic"],
    steps: [
      "Brown the beef with chopped onion and garlic.",
      "Add the tomatoes and simmer 20 minutes.",
      "Meanwhile, boil the pasta.",
      "Serve the sauce over the pasta."
    ]
  },
  {
    id: "banana-pancakes", name: "Banana Pancakes", minutes: 20,
    tags: ["vegetarian"],
    glutenSwaps: { "flour": "gluten-free flour blend" },
    ingredients: ["flour", "egg", "milk", "banana", "baking powder"],
    steps: [
      "Whisk flour and baking powder, then add egg and milk.",
      "Fold in mashed banana.",
      "Cook spoonfuls in a buttered pan until bubbles form, then flip.",
      "Serve warm (yes, pancakes count as dinner)."
    ]
  }
];
