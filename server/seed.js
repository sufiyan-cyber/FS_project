const mongoose = require('mongoose');
require('dotenv').config();
const Recipe = require('./models/Recipe');

const recipes = [
  // ── HAPPY ──────────────────────────────────────────────────────────────────
  {
    title: 'Rainbow Fruit Smoothie Bowl',
    description: 'A vibrant, Instagram-worthy smoothie bowl bursting with tropical flavours and topped with fresh fruit, granola, and coconut flakes.',
    prepTime: '10 min',
    moodTags: ['happy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
    ingredients: [
      '1 frozen banana','1/2 cup frozen mango chunks','1/2 cup frozen pineapple','1/4 cup coconut milk',
      '1 tbsp honey','1/4 cup granola','1/4 cup fresh strawberries, sliced','1/4 cup blueberries',
      '2 tbsp shredded coconut','1 tbsp chia seeds','1 kiwi, sliced','1 tbsp almond butter'
    ],
    steps: [
      'Add frozen banana, mango, and pineapple to a high-speed blender.',
      'Pour in coconut milk and blend until thick and smooth. Add more coconut milk 1 tbsp at a time if needed.',
      'Drizzle honey into the blender and pulse once to combine.',
      'Pour the thick smoothie base into a wide bowl.',
      'Arrange granola in a line across the top.',
      'Fan out kiwi slices on one side, then add strawberries and blueberries in sections.',
      'Sprinkle shredded coconut and chia seeds over the top.',
      'Finish with a drizzle of almond butter and serve immediately.'
    ]
  },
  {
    title: 'Lemon Ricotta Pancakes',
    description: 'Fluffy, cloud-like pancakes infused with lemon zest and creamy ricotta, served with a warm blueberry compote.',
    prepTime: '25 min',
    moodTags: ['happy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1550441882.jpg',
    ingredients: [
      '1 cup all-purpose flour','2 tsp baking powder','1/4 tsp salt','2 tbsp sugar',
      '3/4 cup whole-milk ricotta','2 large eggs, separated','3/4 cup milk',
      'Zest of 2 lemons','2 tbsp fresh lemon juice','2 tbsp melted butter',
      '1 cup blueberries','2 tbsp maple syrup','1 tsp vanilla extract','Butter for cooking'
    ],
    steps: [
      'Whisk flour, baking powder, salt, and sugar in a large bowl.',
      'In a separate bowl, mix ricotta, egg yolks, milk, lemon zest, lemon juice, and melted butter until smooth.',
      'Fold the wet mixture gently into the dry ingredients until just combined — lumps are fine.',
      'Beat egg whites with a hand mixer until stiff peaks form, then gently fold into the batter in two additions.',
      'For the compote: combine blueberries, maple syrup, and vanilla in a small saucepan over medium heat. Cook 5 min until berries burst. Set aside.',
      'Heat a non-stick skillet over medium-low heat and add a small pat of butter.',
      'Pour 1/4 cup batter per pancake. Cook until bubbles form on the surface (about 3 min), then flip and cook 2 min more.',
      'Stack pancakes and pour warm blueberry compote over the top. Serve immediately.'
    ]
  },
  {
    title: 'Honey Garlic Shrimp Tacos',
    description: 'Sweet-sticky honey garlic shrimp nestled in warm corn tortillas with a crunchy slaw and avocado crema.',
    prepTime: '20 min',
    moodTags: ['happy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1520082431.jpg',
    ingredients: [
      '500g large shrimp, peeled and deveined','3 tbsp honey','3 cloves garlic, minced',
      '2 tbsp soy sauce','1 tbsp lime juice','1 tsp sriracha','8 small corn tortillas',
      '2 cups shredded purple cabbage','1 carrot, julienned','2 tbsp rice vinegar',
      '1 tsp sesame oil','2 ripe avocados','1/4 cup sour cream','Salt, pepper, oil for cooking',
      'Fresh cilantro and lime wedges to serve'
    ],
    steps: [
      'Make the slaw: toss cabbage, carrot, rice vinegar, sesame oil, salt and pepper. Set aside to marinate.',
      'Make avocado crema: blend avocados, sour cream, lime juice, and a pinch of salt until silky smooth.',
      'Pat shrimp dry and season with salt and pepper.',
      'Whisk honey, garlic, soy sauce, lime juice, and sriracha in a bowl.',
      'Heat 1 tbsp oil in a large skillet over high heat. Add shrimp in a single layer.',
      'Cook 1-2 min per side until pink. Pour honey garlic sauce over shrimp and toss to coat. Cook 1 min more until sauce thickens and caramelises.',
      'Warm tortillas in a dry pan or directly over a gas flame.',
      'Assemble tacos: spread avocado crema, add slaw, top with shrimp and fresh cilantro. Squeeze lime over top and serve.'
    ]
  },
  {
    title: 'Strawberry Cheesecake Jars',
    description: 'No-bake individual cheesecake jars with a buttery graham cracker base and fresh strawberry topping — pure joy in a glass.',
    prepTime: '15 min + 2 hr chill',
    moodTags: ['happy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
    ingredients: [
      '200g cream cheese, softened','1/2 cup powdered sugar','1 tsp vanilla extract',
      '1 cup heavy whipping cream','1 cup graham crackers, crushed','4 tbsp melted butter',
      '1 tbsp sugar (for crust)','300g fresh strawberries','2 tbsp strawberry jam',
      '1 tbsp lemon juice','Pinch of salt'
    ],
    steps: [
      'Mix crushed graham crackers with melted butter and 1 tbsp sugar until it resembles wet sand.',
      'Press 2-3 tbsp of the crust mixture into the bottom of each jar. Refrigerate while making filling.',
      'Beat cream cheese, powdered sugar, vanilla, and salt with an electric mixer until completely smooth.',
      'In a separate bowl, whip heavy cream to stiff peaks.',
      'Gently fold whipped cream into the cream cheese mixture in thirds, keeping it light and airy.',
      'Spoon or pipe the cheesecake filling over the crust in each jar.',
      'For the topping: dice half the strawberries and mix with strawberry jam and lemon juice. Slice remaining strawberries.',
      'Spoon strawberry mixture over each jar and top with fresh sliced strawberries.',
      'Refrigerate for at least 2 hours before serving.'
    ]
  },

  // ── STRESSED ────────────────────────────────────────────────────────────────
  {
    title: 'Golden Turmeric Lentil Soup',
    description: 'A deeply comforting, anti-inflammatory soup with warming spices, creamy coconut milk, and hearty red lentils.',
    prepTime: '35 min',
    moodTags: ['stressed'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/wuxrtu1483564410.jpg',
    ingredients: [
      '1 cup red lentils, rinsed','1 can (400ml) coconut milk','1 can (400g) diced tomatoes',
      '1 large onion, diced','4 cloves garlic, minced','1 tbsp fresh ginger, grated',
      '2 tsp turmeric','1 tsp cumin','1 tsp coriander','1/2 tsp cayenne pepper',
      '3 cups vegetable broth','2 tbsp olive oil','Juice of 1 lemon',
      'Fresh cilantro to garnish','Salt and pepper to taste'
    ],
    steps: [
      'Heat olive oil in a large pot over medium heat. Add onion and cook until soft and translucent, about 7 minutes.',
      'Add garlic and ginger, cooking for 2 minutes until fragrant.',
      'Stir in turmeric, cumin, coriander, and cayenne. Toast the spices for 1 minute, stirring constantly.',
      'Add diced tomatoes and cook 3 minutes, scraping up any spices stuck to the bottom.',
      'Pour in rinsed lentils, coconut milk, and vegetable broth. Stir well to combine.',
      'Bring to a boil, then reduce heat and simmer uncovered for 20-25 minutes until lentils are completely soft.',
      'Use an immersion blender to partially blend the soup, leaving some texture.',
      'Stir in lemon juice and season generously with salt and pepper.',
      'Ladle into bowls and garnish with fresh cilantro and a drizzle of coconut milk.'
    ]
  },
  {
    title: 'Dark Chocolate Avocado Mousse',
    description: 'Rich, velvety chocolate mousse made with ripe avocado — a stress-busting treat packed with magnesium and healthy fats.',
    prepTime: '10 min + 30 min chill',
    moodTags: ['stressed'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/uuuspp1511297945.jpg',
    ingredients: [
      '2 ripe avocados','1/4 cup raw cacao powder','3 tbsp maple syrup',
      '1 tsp vanilla extract','Pinch of sea salt','2 tbsp almond milk',
      '1/4 tsp cinnamon','Fresh raspberries to serve','Dark chocolate shavings to garnish'
    ],
    steps: [
      'Halve avocados, remove the pits, and scoop the flesh into a food processor.',
      'Add cacao powder, maple syrup, vanilla extract, sea salt, cinnamon, and almond milk.',
      'Process on high for 2-3 minutes, stopping to scrape down the sides, until completely smooth and glossy.',
      'Taste and adjust sweetness or cocoa to your preference.',
      'Transfer to serving glasses or ramekins.',
      'Refrigerate for at least 30 minutes to firm up.',
      'Before serving, top with fresh raspberries and dark chocolate shavings.',
      'Keep refrigerated for up to 2 days.'
    ]
  },
  {
    title: 'Chamomile Honey Banana Oat Bake',
    description: 'A warm, soothing baked oatmeal infused with chamomile and honey — perfect for calming a busy mind.',
    prepTime: '40 min',
    moodTags: ['stressed'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1550442508.jpg',
    ingredients: [
      '2 cups rolled oats','2 ripe bananas, mashed','2 cups chamomile tea, brewed and cooled',
      '2 tbsp honey','1 tsp vanilla extract','1 tsp cinnamon','1/4 tsp nutmeg',
      '2 tbsp chia seeds','1/4 cup walnuts, roughly chopped','1/4 cup raisins',
      '1 tbsp coconut oil (for greasing)','Pinch of salt'
    ],
    steps: [
      'Preheat oven to 180°C (350°F). Grease a 9x9 inch baking dish with coconut oil.',
      'Brew chamomile tea and allow to cool to room temperature.',
      'In a large bowl, mash bananas until smooth.',
      'Add chamomile tea, honey, vanilla, cinnamon, and nutmeg to the mashed banana. Stir well.',
      'Fold in rolled oats, chia seeds, walnuts, raisins, and salt until everything is combined.',
      'Pour mixture into the prepared baking dish and spread evenly.',
      'Bake for 35-40 minutes until golden on top and set in the centre.',
      'Allow to cool for 5 minutes before slicing.',
      'Serve warm with a drizzle of honey and a cup of chamomile tea.'
    ]
  },
  {
    title: 'Creamy Mushroom Risotto',
    description: 'A deeply satisfying, slow-stirred risotto with earthy wild mushrooms, parmesan, and fresh thyme — pure edible therapy.',
    prepTime: '45 min',
    moodTags: ['stressed'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/sstssx1468272529.jpg',
    ingredients: [
      '300g arborio rice','500g mixed wild mushrooms (shiitake, cremini, oyster)','1 onion, finely diced',
      '4 cloves garlic, minced','1.2 litres warm vegetable broth','150ml dry white wine',
      '60g unsalted butter','60g parmesan cheese, finely grated','3 tbsp olive oil',
      '4 sprigs fresh thyme','Salt and black pepper','Fresh parsley, chopped, to serve'
    ],
    steps: [
      'Keep vegetable broth warm in a saucepan on low heat.',
      'Clean and slice mushrooms. Heat 1 tbsp olive oil in a wide pan over high heat and fry mushrooms until golden. Season and set aside.',
      'In the same pan, heat remaining olive oil and 1 tbsp butter over medium heat. Sauté onion for 8 minutes until soft.',
      'Add garlic and thyme leaves and cook 1 minute.',
      'Add arborio rice and toast, stirring constantly, for 2 minutes until edges are slightly translucent.',
      'Pour in white wine and stir until completely absorbed.',
      'Begin adding warm broth one ladle at a time, stirring frequently and waiting until each ladle is absorbed before adding the next. This process takes 18-22 minutes.',
      'When rice is al dente and creamy, stir in the remaining butter and parmesan.',
      'Fold in the sautéed mushrooms, season well, and serve immediately topped with fresh parsley.'
    ]
  },

  // ── LAZY ────────────────────────────────────────────────────────────────────
  {
    title: '5-Minute Microwave Mug Mac & Cheese',
    description: 'Creamy, cheesy mac in a single mug with zero washing up — the ultimate lazy-day comfort food.',
    prepTime: '5 min',
    moodTags: ['lazy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/ustsqw1468250014.jpg',
    ingredients: [
      '1/3 cup elbow macaroni (dry)','1/2 cup water','1/4 cup whole milk',
      '1/4 cup shredded cheddar cheese','1 tbsp cream cheese','Pinch of garlic powder',
      'Pinch of smoked paprika','Salt and pepper to taste','Optional: hot sauce to serve'
    ],
    steps: [
      'Add macaroni and water to a large microwave-safe mug. The mug should be at least 12oz capacity.',
      'Microwave on high for 2 minutes. Stir well.',
      'Microwave for another 1 minute. Stir again — the water should be mostly absorbed.',
      'Add milk and microwave for 30 seconds more.',
      'Stir in cheddar and cream cheese until completely melted and smooth.',
      'Season with garlic powder, smoked paprika, salt, and pepper.',
      'Let sit for 1 minute to thicken slightly before eating.',
      'Top with hot sauce if desired and enjoy directly from the mug.'
    ]
  },
  {
    title: 'One-Pan Garlic Butter Eggs & Toast',
    description: 'Silky basted eggs in herb-infused garlic butter with crusty toast soldiers — maximum flavour, minimum effort.',
    prepTime: '8 min',
    moodTags: ['lazy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1550441882.jpg',
    ingredients: [
      '2 large eggs','2 tbsp unsalted butter','2 cloves garlic, smashed',
      '2 sprigs fresh thyme (or 1/4 tsp dried)','2 slices sourdough bread',
      'Flaky sea salt','Freshly cracked black pepper','Red pepper flakes (optional)'
    ],
    steps: [
      'Toast the sourdough bread in a toaster until golden and cut into strips.',
      'Melt butter in a small non-stick skillet over medium-low heat.',
      'Add smashed garlic cloves and thyme sprigs. Let them sizzle and infuse the butter for 1 minute.',
      'Tilt the pan so the butter pools on one side. Crack the eggs into the butter pool.',
      'Using a spoon, continuously baste the hot butter over the egg whites (but not the yolks) until whites are just set — about 2-3 minutes.',
      'The yolks should remain runny and golden.',
      'Slide the eggs onto a plate, spoon the garlic-herb butter over the top.',
      'Season with flaky sea salt, cracked pepper, and red pepper flakes.',
      'Serve with toast strips for dipping.'
    ]
  },
  {
    title: 'Lazy Caprese Wrap',
    description: 'A no-cook Mediterranean wrap with fresh mozzarella, tomatoes, and basil drizzled with balsamic glaze.',
    prepTime: '5 min',
    moodTags: ['lazy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1520081748.jpg',
    ingredients: [
      '1 large flour tortilla or flatbread','100g fresh mozzarella, sliced',
      '2 medium tomatoes, sliced','Fresh basil leaves, a handful',
      '2 tbsp balsamic glaze','1 tbsp extra virgin olive oil',
      'Flaky sea salt','Freshly cracked black pepper','Handful of baby spinach (optional)'
    ],
    steps: [
      'Lay the tortilla flat on a plate or cutting board.',
      'If using spinach, scatter leaves over the tortilla leaving a 1-inch border.',
      'Layer mozzarella slices down the centre of the tortilla.',
      'Add tomato slices on top of the mozzarella.',
      'Tuck fresh basil leaves between the tomato and cheese.',
      'Drizzle with olive oil and balsamic glaze.',
      'Season generously with flaky sea salt and cracked pepper.',
      'Roll the tortilla tightly, slice diagonally, and serve immediately.'
    ]
  },
  {
    title: 'Peanut Butter Banana Nice Cream',
    description: 'Two-ingredient banana ice cream blended with peanut butter — creamy, healthy, and ready in minutes.',
    prepTime: '5 min + freeze time',
    moodTags: ['lazy'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/uuuspp1511297945.jpg',
    ingredients: [
      '3 ripe bananas, sliced and frozen overnight','2 tbsp peanut butter',
      '1 tsp vanilla extract','Pinch of sea salt',
      'Optional toppings: crushed peanuts, chocolate chips, honey drizzle'
    ],
    steps: [
      'Peel ripe bananas, slice into coins, and freeze on a baking sheet for at least 4 hours or overnight.',
      'Transfer frozen banana slices to a food processor.',
      'Process on high, stopping to scrape down sides every 30 seconds.',
      'The mixture will go through crumbly, then chunky, then suddenly become smooth and creamy — about 3-4 minutes total.',
      'Add peanut butter, vanilla, and salt. Process for 30 more seconds.',
      'Serve immediately as soft-serve or transfer to a freezer container and freeze 1 hour for firmer ice cream.',
      'Scoop into bowls and top with crushed peanuts, chocolate chips, or a drizzle of honey.'
    ]
  },

  // ── ENERGETIC ───────────────────────────────────────────────────────────────
  {
    title: 'Power-Packed Acai Protein Bowl',
    description: 'A thick, antioxidant-rich acai base loaded with superfoods, protein granola, and energising toppings.',
    prepTime: '10 min',
    moodTags: ['energetic'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1548772327.jpg',
    ingredients: [
      '200g frozen acai pulp (unsweetened)','1 frozen banana','1/2 cup frozen blueberries',
      '1/4 cup almond milk','1 scoop vanilla protein powder','1 tbsp almond butter',
      '1/4 cup protein granola','1 tbsp hemp seeds','1 tbsp cacao nibs',
      '1/4 cup fresh strawberries','1/4 cup fresh banana slices','1 tbsp honey','1 tbsp goji berries'
    ],
    steps: [
      'Remove acai from freezer 2 minutes before blending to slightly soften.',
      'Break frozen acai into chunks and add to blender with frozen banana and blueberries.',
      'Add almond milk and protein powder. Blend on high until thick and smooth.',
      'The consistency should be thicker than a smoothie — add liquid sparingly.',
      'Stir in almond butter and pulse once.',
      'Pour into a wide, chilled bowl.',
      'Working methodically, add protein granola, hemp seeds, and cacao nibs in sections.',
      'Fan out strawberry slices and banana coins across the top.',
      'Scatter goji berries and finish with a drizzle of honey. Serve immediately.'
    ]
  },
  {
    title: 'Spicy Tuna Poke Bowl',
    description: 'A restaurant-quality poke bowl with sesame-marinated tuna, edamame, avocado, and a punchy sriracha mayo.',
    prepTime: '20 min',
    moodTags: ['energetic'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/1520082431.jpg',
    ingredients: [
      '300g sushi-grade tuna, diced into 1cm cubes','2 tbsp soy sauce','1 tbsp sesame oil',
      '1 tsp rice vinegar','1 tsp honey','1 tsp sesame seeds','1 spring onion, thinly sliced',
      '2 cups cooked sushi rice (seasoned with rice vinegar, sugar, salt)','1 ripe avocado, sliced',
      '1/2 cup edamame, shelled and cooked','1 cucumber, thinly sliced',
      '1 cup shredded red cabbage','For sriracha mayo: 3 tbsp mayo + 1 tbsp sriracha + 1 tsp lime juice',
      'Nori strips, pickled ginger, and sesame seeds to garnish'
    ],
    steps: [
      'Make sriracha mayo: whisk together mayo, sriracha, and lime juice. Set aside.',
      'In a bowl, combine soy sauce, sesame oil, rice vinegar, and honey.',
      'Gently toss diced tuna in the marinade. Let marinate for 5-10 minutes in the refrigerator.',
      'Season sushi rice: while warm, fold in 2 tbsp rice vinegar, 1 tsp sugar, and 1 tsp salt.',
      'Divide seasoned rice between two wide bowls.',
      'Arrange avocado slices, edamame, cucumber, and red cabbage in sections around the bowl.',
      'Place marinated tuna in the centre.',
      'Drizzle sriracha mayo generously over everything.',
      'Garnish with spring onions, sesame seeds, nori strips, and pickled ginger.'
    ]
  },
  {
    title: 'Grilled Chicken & Quinoa Power Salad',
    description: 'A protein-packed performance salad with herb-marinated grilled chicken, quinoa, and a zesty lemon tahini dressing.',
    prepTime: '30 min',
    moodTags: ['energetic'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/sstssx1468272529.jpg',
    ingredients: [
      '2 chicken breasts','1 cup quinoa, rinsed','2 cups chicken broth','2 cups baby kale',
      '1 cup cherry tomatoes, halved','1 cup cucumber, diced','1/4 cup red onion, thinly sliced',
      '1/4 cup pumpkin seeds','1/4 cup feta cheese, crumbled',
      'Marinade: 3 tbsp olive oil, 2 cloves garlic minced, 1 tsp cumin, 1 tsp smoked paprika, juice of 1 lemon, salt & pepper',
      'Tahini dressing: 3 tbsp tahini, 2 tbsp lemon juice, 1 tbsp olive oil, 1 clove garlic, 2 tbsp water, salt'
    ],
    steps: [
      'Whisk all marinade ingredients together. Score chicken breasts and submerge in marinade for at least 15 minutes.',
      'Cook quinoa: combine with chicken broth in a saucepan. Bring to a boil, cover, and simmer 15 min. Fluff with a fork and let cool.',
      'Make tahini dressing: blend tahini, lemon juice, olive oil, garlic, water, and salt until silky. Add more water to thin as needed.',
      'Preheat a grill pan over high heat. Grill chicken 6-7 minutes per side until cooked through with nice char marks.',
      'Let chicken rest 5 minutes, then slice diagonally.',
      'Massage baby kale with a few drops of olive oil and a pinch of salt until slightly wilted.',
      'Build bowls: start with kale, add quinoa, then cherry tomatoes, cucumber, and red onion.',
      'Fan sliced chicken over the top. Scatter pumpkin seeds and feta.',
      'Drizzle generously with tahini dressing and serve immediately.'
    ]
  },
  {
    title: 'Mango Chilli Prawn Stir-Fry',
    description: 'A high-heat wok stir-fry with juicy prawns, sweet mango, and fiery chilli — fast, bold, and energising.',
    prepTime: '15 min',
    moodTags: ['energetic'],
    imageUrl: 'https://www.themealdb.com/images/media/meals/wuxrtu1483564410.jpg',
    ingredients: [
      '400g large prawns, peeled and deveined','1 ripe mango, diced into chunks',
      '1 red bell pepper, sliced','1 yellow bell pepper, sliced','3 cloves garlic, minced',
      '1 tbsp fresh ginger, grated','2 red chillies, sliced (seeds removed for less heat)',
      '3 tbsp oyster sauce','1 tbsp soy sauce','1 tbsp fish sauce','1 tsp sesame oil',
      '1 tsp cornstarch + 2 tbsp water (slurry)','2 tbsp vegetable oil',
      'Spring onions and sesame seeds to garnish','Steamed jasmine rice to serve'
    ],
    steps: [
      'Pat prawns completely dry with paper towels — this is key for a good sear.',
      'Mix oyster sauce, soy sauce, fish sauce, and sesame oil in a small bowl. Set aside.',
      'Mix cornstarch with water to create a slurry. Set aside.',
      'Heat wok or large pan over the highest heat possible until smoking.',
      'Add oil, then prawns in a single layer. Sear without moving for 1 minute until pink and slightly charred on one side. Flip and cook 30 seconds more. Remove and set aside.',
      'Add garlic, ginger, and chilli to the same wok. Stir-fry 30 seconds.',
      'Add bell peppers and toss vigorously for 2 minutes over high heat.',
      'Return prawns to wok. Pour in the sauce and toss everything together.',
      'Add cornstarch slurry and cook 30 seconds until sauce thickens and glosses.',
      'Add mango chunks and gently toss for 30 seconds.',
      'Serve immediately over jasmine rice, garnished with spring onions and sesame seeds.'
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Recipe.deleteMany({});
    console.log('🗑️  Cleared existing recipes');

    const created = await Recipe.insertMany(recipes);
    console.log(`🌱 Seeded ${created.length} recipes successfully!`);

    const summary = { happy: 0, stressed: 0, lazy: 0, energetic: 0 };
    created.forEach(r => r.moodTags.forEach(tag => summary[tag]++));
    console.log('📊 Summary:', summary);

    await mongoose.disconnect();
    console.log('👋 Disconnected. Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
