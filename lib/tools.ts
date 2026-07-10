/**
 * Tools registry — the single source of truth for every tool on the site.
 *
 * Each entry holds the SEO metadata and editorial content for one tool.
 * The interactive React component for a tool is wired separately in
 * `components/tools/registry.tsx`, keyed by the same `slug`. Keeping data and
 * UI apart lets us statically generate all 30 pages from one dynamic route.
 */

export type CategoryId = "cooking" | "nutrition" | "kitchen";

export interface Category {
  id: CategoryId;
  name: string;
  slug: string;
  icon: string;
  tagline: string;
  description: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Section {
  heading: string;
  body: string[];
}

export interface Tool {
  slug: string;
  name: string;
  /** Optional SEO title override; falls back to `${name} — Free Online Calculator`. */
  title?: string;
  description: string;
  category: CategoryId;
  icon: string;
  keywords: string[];
  /** Short lead paragraph shown above the interactive tool. */
  intro: string;
  faqs: Faq[];
  sections: Section[];
  related?: string[];
  /** Marks the most useful tools for the homepage spotlight. */
  featured?: boolean;
  ogImage?: string;
}

export const categories: Category[] = [
  {
    id: "cooking",
    name: "Cooking & Baking",
    slug: "cooking",
    icon: "🍳",
    tagline: "Recipe & baking helpers",
    description:
      "Scale recipes, convert measurements and nail oven temperatures with precise, kitchen-tested cooking and baking calculators.",
  },
  {
    id: "nutrition",
    name: "Nutrition & Health",
    slug: "nutrition",
    icon: "🥗",
    tagline: "Calories, macros & body metrics",
    description:
      "Evidence-based nutrition calculators for calories, macronutrients, hydration and body composition to support healthier eating.",
  },
  {
    id: "kitchen",
    name: "Kitchen Utilities",
    slug: "kitchen",
    icon: "🔧",
    tagline: "Everyday kitchen math",
    description:
      "Practical kitchen utilities for bakers and home cooks — hydration ratios, unit pricing, yeast swaps and food-safety guidance.",
  },
];

export const tools: Tool[] = [
  // ──────────────────────────── COOKING & BAKING ────────────────────────────
  {
    slug: "recipe-nutrition-calculator",
    name: "Recipe Nutrition Calculator",
    description:
      "Calculate calories and macros for a whole recipe and per serving. Add ingredients, set servings and get an instant nutrition breakdown.",
    category: "cooking",
    icon: "🧮",
    featured: true,
    keywords: ["recipe nutrition calculator", "calories per serving", "recipe macro calculator", "food nutrition"],
    intro:
      "Add the ingredients in your dish, tell us how many servings it makes, and instantly see the calories, protein, carbs and fat for the whole recipe and for a single portion.",
    faqs: [
      { q: "How accurate is the recipe nutrition calculator?", a: "Results are estimates based on the values you enter per ingredient. Accuracy depends on using correct gram weights; weighing ingredients gives the most reliable numbers." },
      { q: "Does cooking change the nutrition values?", a: "Macronutrient totals stay roughly the same, but water loss during cooking changes the weight, so per-100g values can shift. Enter raw weights for consistency." },
      { q: "Can I calculate calories per serving?", a: "Yes. Set the number of servings and the tool divides the recipe total by that number to show per-serving calories and macros." },
    ],
    sections: [
      {
        heading: "Why calculate recipe nutrition?",
        body: [
          "Packaged foods come with nutrition labels, but home-cooked meals do not. If you are tracking calories, building a meal plan or managing a health condition, knowing the nutrition of your own recipes is essential.",
          "This calculator turns any list of ingredients into a clear breakdown of calories and the three macronutrients — protein, carbohydrates and fat — both for the full recipe and per serving.",
        ],
      },
      {
        heading: "How to get the most accurate results",
        body: [
          "Weigh ingredients in grams whenever possible instead of using cups, which vary by how tightly an ingredient is packed.",
          "Use raw, uncooked weights consistently, and remember that oils, sauces and dressings often carry far more calories than their small volume suggests.",
        ],
      },
    ],
  },
  {
    slug: "cooking-measurement-converter",
    name: "Cooking Measurement Converter",
    description:
      "Convert between cups, tablespoons, teaspoons, milliliters, grams and ounces for common cooking ingredients in seconds.",
    category: "cooking",
    icon: "📏",
    featured: true,
    keywords: ["cooking conversion", "cups to grams", "ml to cups", "tablespoon to ml", "measurement converter"],
    intro:
      "Switch effortlessly between metric and imperial cooking units. Convert cups, tablespoons, teaspoons, milliliters, fluid ounces and grams for water-like and common ingredients.",
    faqs: [
      { q: "How many grams are in a cup?", a: "It depends on the ingredient. One US cup of water is about 240 g, flour is roughly 120 g, and granulated sugar is around 200 g, because each has a different density." },
      { q: "Is a US cup the same as a metric cup?", a: "No. A US cup is 236.6 ml while a metric cup is 250 ml. This converter uses the US cup by default for recipe compatibility." },
      { q: "How many tablespoons are in a cup?", a: "There are 16 US tablespoons in one US cup, and 3 teaspoons in one tablespoon." },
    ],
    sections: [
      {
        heading: "Volume vs. weight in the kitchen",
        body: [
          "Liquids are easy to convert because volume and weight track closely. Dry ingredients are trickier: a cup of flour and a cup of sugar weigh very different amounts.",
          "For baking, weight (grams) is more reliable than volume (cups). When precision matters, switch your recipe to grams using this tool.",
        ],
      },
      {
        heading: "Common conversions to remember",
        body: [
          "1 tablespoon = 3 teaspoons = 15 ml. 1 fluid ounce = 2 tablespoons = ~30 ml. 1 cup = 16 tablespoons = 240 ml.",
          "When in doubt, convert everything to a single system — fully metric or fully imperial — before you start cooking.",
        ],
      },
    ],
  },
  {
    slug: "recipe-scaler",
    name: "Recipe Scaler",
    description:
      "Scale any recipe up or down by servings. Enter ingredient amounts and a target serving count to get perfectly adjusted quantities.",
    category: "cooking",
    icon: "⚖️",
    featured: true,
    keywords: ["recipe scaler", "halve a recipe", "double a recipe", "recipe converter", "adjust servings"],
    intro:
      "Cooking for a different crowd? Enter your recipe's original serving count and the amount you want, then add ingredients to instantly rescale every quantity.",
    faqs: [
      { q: "Can I double or halve a recipe with this tool?", a: "Yes. Set the target servings to double or half the original and every ingredient is recalculated proportionally." },
      { q: "Does scaling affect cooking time?", a: "Cooking time does not scale linearly. A larger batch may need more time, but temperature usually stays the same. Check doneness rather than relying on time alone." },
      { q: "Should I scale spices the same as other ingredients?", a: "Scale most ingredients proportionally, but taste as you go with salt, spices and leavening agents — they sometimes need slightly less than a straight multiply." },
    ],
    sections: [
      {
        heading: "The right way to resize a recipe",
        body: [
          "Scaling a recipe is simple multiplication, but a few ingredients behave differently. Salt, baking soda, baking powder and strong spices are best adjusted by taste rather than exact ratio.",
          "Pan size also matters: doubling a cake recipe may require a larger or second pan to keep the same depth and bake time.",
        ],
      },
    ],
  },
  {
    slug: "oven-temperature-converter",
    name: "Oven Temperature Converter",
    description:
      "Convert oven temperatures between Fahrenheit, Celsius, fan/convection and gas mark instantly with this free baking tool.",
    category: "cooking",
    icon: "🌡️",
    keywords: ["oven temperature converter", "fahrenheit to celsius oven", "gas mark converter", "fan oven conversion"],
    intro:
      "Recipe in the wrong units? Convert any oven temperature between Fahrenheit, Celsius, fan (convection) and UK gas mark so your baking comes out perfectly.",
    faqs: [
      { q: "How do I convert a conventional oven temp to fan?", a: "Reduce the conventional Celsius temperature by about 20°C (or 25–30°F) for a fan/convection oven, since moving air heats food faster." },
      { q: "What is gas mark 4 in Celsius?", a: "Gas mark 4 is about 180°C (350°F), a common moderate baking temperature." },
      { q: "Why does my fan oven cook faster?", a: "A fan circulates hot air around the food, transferring heat more efficiently, so it cooks faster and more evenly than a static oven." },
    ],
    sections: [
      {
        heading: "Fahrenheit, Celsius and gas mark explained",
        body: [
          "US recipes use Fahrenheit, most of the world uses Celsius, and many UK recipes use gas mark — a numbered scale where higher numbers mean hotter ovens.",
          "This tool converts between all four scales, including the fan/convection adjustment, so you never have to guess.",
        ],
      },
    ],
  },
  {
    slug: "baking-pan-converter",
    name: "Baking Pan Size Converter",
    description:
      "Swap baking pans without ruining your recipe. Compare pan areas and volumes to adjust batter amounts and bake times.",
    category: "cooking",
    icon: "🍰",
    keywords: ["baking pan converter", "pan size conversion", "cake pan substitution", "pan area calculator"],
    intro:
      "Only have a different pan than the recipe calls for? Compare the area of your original and replacement pans to see how to adjust your batter quantity and baking time.",
    faqs: [
      { q: "Can I use a 9-inch pan instead of an 8-inch pan?", a: "Yes, but a 9-inch round has about 27% more area, so the batter will be shallower and bake faster. Reduce bake time and check doneness early." },
      { q: "How do I convert a round pan to a square pan?", a: "Compare their areas. A 9-inch round (≈64 in²) is close to an 8-inch square (64 in²), so they are roughly interchangeable." },
      { q: "Does pan material affect baking?", a: "Yes. Dark metal pans absorb more heat and bake faster, while glass and ceramic retain heat. Lower the temperature by ~15°C for dark or glass pans." },
    ],
    sections: [
      {
        heading: "Why pan size matters",
        body: [
          "Batter depth controls how fast and evenly a cake bakes. Use a pan that is too small and it overflows; too large and the result is thin and dry.",
          "By comparing surface area, you can keep the same batter depth and adjust bake time accordingly when substituting pans.",
        ],
      },
    ],
  },
  {
    slug: "air-fryer-converter",
    name: "Air Fryer Conversion Calculator",
    description:
      "Convert conventional oven recipes to air fryer settings. Get adjusted temperature and cooking time for crispy results.",
    category: "cooking",
    icon: "♨️",
    featured: true,
    keywords: ["air fryer conversion", "oven to air fryer", "air fryer time calculator", "air fryer temperature"],
    intro:
      "Turn any oven recipe into air-fryer settings. Enter the oven temperature and time, and we lower the temperature and shorten the cook time for that signature crisp.",
    faqs: [
      { q: "How do I convert oven temperature to an air fryer?", a: "A common rule is to reduce the oven temperature by about 25°F (15°C) and cut the cooking time by roughly 20%, then check for doneness." },
      { q: "Why does an air fryer cook faster?", a: "An air fryer is a compact convection oven. Powerful fans circulate hot air rapidly around the food, cooking and crisping it faster than a standard oven." },
      { q: "Do I need to preheat an air fryer?", a: "Most models benefit from a 2–3 minute preheat for crispier results, though many recipes work fine without it." },
    ],
    sections: [
      {
        heading: "Getting air-fryer conversions right",
        body: [
          "Air fryers run hotter and faster than the dial suggests because of intense air circulation. Lowering the temperature prevents the outside from burning before the inside cooks.",
          "Shake or flip food halfway through, and avoid overcrowding the basket so air can reach every surface.",
        ],
      },
    ],
  },
  {
    slug: "butter-converter",
    name: "Butter Converter",
    description:
      "Convert butter between sticks, cups, tablespoons, grams and ounces. Perfect for following recipes from any country.",
    category: "cooking",
    icon: "🧈",
    keywords: ["butter converter", "sticks of butter to grams", "butter cups to grams", "tablespoons of butter"],
    intro:
      "US recipes measure butter in sticks, while the rest of the world uses grams. Convert butter between sticks, cups, tablespoons, grams and ounces instantly.",
    faqs: [
      { q: "How many grams is one stick of butter?", a: "One US stick of butter is 113 grams, equal to 1/2 cup, 8 tablespoons or 4 ounces." },
      { q: "How many tablespoons are in a stick of butter?", a: "There are 8 tablespoons in one US stick of butter." },
      { q: "How much is a cup of butter in grams?", a: "One cup of butter weighs about 227 grams, or two US sticks." },
    ],
    sections: [
      {
        heading: "Butter measurements around the world",
        body: [
          "American recipes rely on the stick — a pre-portioned 113 g block marked with tablespoon lines on the wrapper. European recipes almost always use grams.",
          "Because butter has a consistent density, converting between weight and volume is reliable, unlike flour or sugar.",
        ],
      },
    ],
  },
  {
    slug: "ingredient-substitutions",
    name: "Ingredient Substitution Finder",
    description:
      "Out of an ingredient? Find tested substitutes with correct ratios for baking and cooking, from buttermilk to eggs and more.",
    category: "cooking",
    icon: "🔄",
    keywords: ["ingredient substitutions", "baking substitutes", "buttermilk substitute", "egg substitute", "cooking swaps"],
    intro:
      "Missing an ingredient mid-recipe? Search common ingredients to find reliable substitutes with the exact ratios you need so your dish still works.",
    faqs: [
      { q: "What can I use instead of buttermilk?", a: "Mix 1 cup of milk with 1 tablespoon of lemon juice or white vinegar, let it sit 5 minutes, and use it as a 1:1 buttermilk replacement." },
      { q: "What is a good egg substitute for baking?", a: "For one egg, try 1/4 cup unsweetened applesauce, 1 mashed banana, or 1 tablespoon ground flaxseed mixed with 3 tablespoons water." },
      { q: "Can I replace baking powder with baking soda?", a: "Yes, but they are not equal. Use 1/4 teaspoon baking soda plus 1/2 teaspoon cream of tartar to replace 1 teaspoon of baking powder." },
    ],
    sections: [
      {
        heading: "Smart swaps that actually work",
        body: [
          "Not every substitution behaves identically. Acids like buttermilk affect leavening, fats change texture, and sweeteners alter moisture, so ratios matter.",
          "Use this finder to get the right replacement and amount instead of guessing, which can throw off a delicate bake.",
        ],
      },
    ],
  },
  {
    slug: "meat-cooking-time-calculator",
    name: "Meat Cooking Time Calculator",
    description:
      "Calculate roasting time by weight for beef, chicken, turkey, pork and lamb at your chosen doneness, plus safe internal temperatures.",
    category: "cooking",
    icon: "🍖",
    keywords: ["meat cooking time", "roast calculator", "turkey cooking time", "roasting time by weight"],
    intro:
      "Enter the type of meat, its weight and your preferred doneness to get an estimated roasting time and the safe internal temperature to check for.",
    faqs: [
      { q: "How long do I cook a turkey per kg?", a: "A common guideline is about 40 minutes per kg at 180°C, but always confirm with a meat thermometer reading of 74°C in the thickest part." },
      { q: "What is the safe internal temperature for chicken?", a: "Poultry should reach 74°C (165°F) in the thickest part to be safe to eat." },
      { q: "Should I rest meat after cooking?", a: "Yes. Resting lets juices redistribute. Rest large roasts 15–20 minutes; the internal temperature also rises a few degrees during this time." },
    ],
    sections: [
      {
        heading: "Why a thermometer beats the clock",
        body: [
          "Cooking time is only an estimate — oven calibration, meat shape and starting temperature all change the result. A probe thermometer is the only reliable way to confirm doneness and safety.",
          "Use the calculated time to plan your meal, then verify the internal temperature before serving.",
        ],
      },
    ],
  },
  {
    slug: "coffee-ratio-calculator",
    name: "Coffee-to-Water Ratio Calculator",
    description:
      "Brew better coffee. Calculate the exact grams of coffee and water for your preferred strength and brew method.",
    category: "cooking",
    icon: "☕",
    featured: true,
    keywords: ["coffee ratio calculator", "coffee to water ratio", "golden ratio coffee", "pour over calculator"],
    intro:
      "Dial in the perfect cup. Choose your brew ratio and the amount of coffee or water you have, and get the precise measurement for the other.",
    faqs: [
      { q: "What is the golden ratio for coffee?", a: "The widely used golden ratio is 1 gram of coffee to 16–18 grams of water (1:16 to 1:18), adjusted to taste and brew method." },
      { q: "How much coffee for one cup?", a: "For a single ~240 ml cup at a 1:16 ratio, use about 15 grams of coffee to 240 grams of water." },
      { q: "Does grind size affect the ratio?", a: "The ratio stays the same, but grind size controls extraction. Finer grinds extract faster; coarser grinds extract slower." },
    ],
    sections: [
      {
        heading: "Brewing by weight, not scoops",
        body: [
          "Scoops are inconsistent because coffee beans vary in size and density. Weighing both coffee and water in grams gives a repeatable, balanced cup every time.",
          "Start at 1:16, then adjust: more water for a milder cup, less for a stronger one.",
        ],
      },
    ],
  },
  {
    slug: "rice-water-calculator",
    name: "Rice-to-Water Ratio Calculator",
    description:
      "Get perfectly cooked rice every time. Calculate the right water amount for white, brown, basmati and jasmine rice.",
    category: "cooking",
    icon: "🍚",
    keywords: ["rice water ratio", "rice to water calculator", "how much water for rice", "brown rice ratio"],
    intro:
      "Never end up with mushy or crunchy rice again. Pick your rice type and quantity to get the exact amount of water and a cooking guideline.",
    faqs: [
      { q: "What is the water ratio for white rice?", a: "A typical ratio for white rice is 1 part rice to 1.5–2 parts water, depending on the variety and desired texture." },
      { q: "How much water for brown rice?", a: "Brown rice needs more water and time — about 1 part rice to 2.25–2.5 parts water, simmered for 40–45 minutes." },
      { q: "Should I rinse rice before cooking?", a: "Rinsing removes surface starch and helps prevent clumping, which is especially helpful for basmati and jasmine rice." },
    ],
    sections: [
      {
        heading: "The science of fluffy rice",
        body: [
          "Different rice varieties absorb different amounts of water. Long-grain rice like basmati needs less water than short-grain or brown rice.",
          "Use the right ratio, keep the lid on while simmering, and let the rice rest off the heat for 5–10 minutes before fluffing.",
        ],
      },
    ],
  },
  {
    slug: "pizza-dough-calculator",
    name: "Pizza Dough Calculator",
    description:
      "Calculate flour, water, salt and yeast for any number of pizzas using baker's percentages and your chosen dough-ball weight.",
    category: "cooking",
    icon: "🍕",
    featured: true,
    keywords: ["pizza dough calculator", "pizza dough recipe", "bakers percentage pizza", "neapolitan dough"],
    intro:
      "Make pizzeria-quality dough at home. Set how many pizzas you want and the dough-ball weight, and get exact flour, water, salt and yeast using baker's percentages.",
    faqs: [
      { q: "What hydration should pizza dough be?", a: "Neapolitan-style dough is usually 60–65% hydration, while New York style runs slightly lower. Higher hydration gives an airier, blistered crust but is stickier to handle." },
      { q: "How much does one pizza dough ball weigh?", a: "A typical 12-inch pizza uses a 250–280 g dough ball; larger or thicker pizzas use more." },
      { q: "How much yeast do I need?", a: "For a slow room-temperature rise, as little as 0.2–0.5% instant yeast (baker's percentage) is enough. More yeast speeds fermentation but reduces flavor." },
    ],
    sections: [
      {
        heading: "Baker's percentages made simple",
        body: [
          "Baker's percentage expresses every ingredient relative to the flour weight (always 100%). It makes scaling a recipe to any batch size trivial and consistent.",
          "This calculator handles the math so you can focus on technique — just set your dough-ball size and quantity.",
        ],
      },
    ],
  },

  // ──────────────────────────── NUTRITION & HEALTH ──────────────────────────
  {
    slug: "calorie-calculator",
    name: "Calorie Calculator (TDEE)",
    description:
      "Estimate your daily calorie needs (TDEE) from age, weight, height and activity using the Mifflin-St Jeor equation.",
    category: "nutrition",
    icon: "🔥",
    featured: true,
    keywords: ["calorie calculator", "tdee calculator", "daily calorie needs", "maintenance calories", "bmr"],
    intro:
      "Find out how many calories you burn per day. Enter your details and activity level to estimate your maintenance calories (TDEE) plus targets for losing or gaining weight.",
    faqs: [
      { q: "What is TDEE?", a: "TDEE (Total Daily Energy Expenditure) is the total number of calories you burn in a full day after combining resting metabolism, digestion, daily movement and exercise." },
      { q: "How many calories should I eat to lose weight?", a: "A moderate deficit of roughly 300–500 calories below maintenance is a common starting point, but the right target depends on your size, training load, and how aggressively you want to lose weight. Fast deficits are harder to sustain and may not be appropriate without professional guidance." },
      { q: "Why is my calculator result different from my watch or app?", a: "Different tools use different formulas, activity multipliers and assumptions about body composition. Treat this result as a starting estimate, then compare it with your real weight trend over 2–3 weeks and adjust intake if needed." },
    ],
    sections: [
      {
        heading: "Understanding your calorie needs",
        body: [
          "Your body burns calories just to stay alive (BMR) and additional calories through daily movement and exercise. Together these form your TDEE.",
          "Eating at your TDEE maintains weight, below it loses weight, and above it gains weight. This is the foundation of any nutrition plan.",
        ],
      },
      {
        heading: "Activity level matters",
        body: [
          "Activity multipliers range from sedentary (little exercise) to very active (hard daily training). Choosing the honest level is key to an accurate estimate.",
          "These figures are estimates — track your weight over 2–3 weeks and adjust intake based on real results.",
        ],
      },
    ],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    description:
      "Calculate your Body Mass Index (BMI) and see your weight category using metric or imperial units.",
    category: "nutrition",
    icon: "⚖️",
    featured: true,
    keywords: ["bmi calculator", "body mass index", "bmi chart", "healthy weight calculator"],
    intro:
      "Check your Body Mass Index in seconds. Enter your height and weight to see your BMI value and which weight category it falls into.",
    faqs: [
      { q: "What is a healthy BMI?", a: "A BMI between 18.5 and 24.9 is generally considered healthy for most adults. Below 18.5 is underweight and 25 or above is overweight." },
      { q: "Is BMI accurate for athletes?", a: "BMI does not distinguish muscle from fat, so very muscular people may register as overweight despite low body fat. Use it as a general screening tool, not a diagnosis." },
      { q: "How is BMI calculated?", a: "BMI = weight (kg) ÷ height (m)². This tool handles the conversion automatically for both metric and imperial units." },
    ],
    sections: [
      {
        heading: "What BMI tells you — and what it doesn't",
        body: [
          "BMI is a quick, population-level screening tool that relates weight to height. It is useful for spotting potential weight-related health risks.",
          "It does not measure body composition, fat distribution or fitness. Pair it with waist measurement and body-fat estimates for a fuller picture.",
        ],
      },
    ],
  },
  {
    slug: "macro-calculator",
    name: "Macro Calculator",
    description:
      "Calculate your daily protein, carbs and fat targets based on your calorie goal and chosen macronutrient split.",
    category: "nutrition",
    icon: "🥑",
    featured: true,
    keywords: ["macro calculator", "macronutrient calculator", "iifym", "protein carbs fat calculator"],
    intro:
      "Turn a calorie goal into grams of protein, carbs and fat. Choose a preset split or set your own to match your diet and training goals.",
    faqs: [
      { q: "What is a good macro split?", a: "A balanced starting point is roughly 30% protein, 40% carbs and 30% fat, but the ideal split depends on your goals, activity and preferences." },
      { q: "How many calories are in each macro?", a: "Protein and carbohydrates provide 4 calories per gram, while fat provides 9 calories per gram. Alcohol provides 7." },
      { q: "How much protein should I eat?", a: "For active people, 1.6–2.2 g of protein per kg of body weight per day supports muscle maintenance and growth." },
    ],
    sections: [
      {
        heading: "Why macros, not just calories",
        body: [
          "Two diets with the same calories can produce very different results. Adequate protein preserves muscle, while balancing carbs and fat supports energy and satiety.",
          "This calculator splits your calorie target into gram targets so you can plan meals that hit both energy and macronutrient goals.",
        ],
      },
    ],
  },
  {
    slug: "water-intake-calculator",
    name: "Daily Water Intake Calculator",
    description:
      "Estimate how much water you should drink each day based on your body weight, activity level and climate.",
    category: "nutrition",
    icon: "💧",
    keywords: ["water intake calculator", "how much water should i drink", "daily hydration", "water calculator"],
    intro:
      "Find your personalized daily hydration target. Enter your weight and activity level to estimate how much water to drink each day.",
    faqs: [
      { q: "How much water should I drink a day?", a: "A common estimate is about 30–35 ml per kg of body weight, increased for exercise and hot weather. Individual needs vary." },
      { q: "Do other drinks count toward hydration?", a: "Yes. Tea, milk, juice and water-rich foods all contribute, though plain water is the best everyday choice." },
      { q: "Can I drink too much water?", a: "Rarely, but excessive intake in a short time can dilute blood sodium (hyponatremia). Spread intake through the day and drink to thirst." },
    ],
    sections: [
      {
        heading: "Staying properly hydrated",
        body: [
          "Water supports digestion, temperature regulation, joint health and nearly every bodily process. Even mild dehydration can affect concentration and energy.",
          "Use this estimate as a baseline, then adjust upward on hot days or during intense exercise, using thirst and urine color as guides.",
        ],
      },
    ],
  },
  {
    slug: "body-fat-calculator",
    name: "Body Fat Percentage Calculator",
    description:
      "Estimate your body fat percentage using the U.S. Navy method from simple tape measurements.",
    category: "nutrition",
    icon: "📊",
    keywords: ["body fat calculator", "body fat percentage", "navy method body fat", "lean body mass"],
    intro:
      "Estimate your body fat percentage with the U.S. Navy circumference method. Enter a few tape measurements to get your body fat and lean mass estimate.",
    faqs: [
      { q: "What is a healthy body fat percentage?", a: "For men, roughly 10–20% is considered healthy; for women, 18–28%. Athletes are often lower. Essential fat is higher in women for hormonal health." },
      { q: "How accurate is the Navy method?", a: "It is reasonably accurate for tracking trends and is far more practical than lab methods, though it is an estimate, not a precise measurement." },
      { q: "How do I measure correctly?", a: "Use a flexible tape, measure relaxed without compressing the skin, and take each measurement at the same point and time of day for consistency." },
    ],
    sections: [
      {
        heading: "Body fat vs. the scale",
        body: [
          "Scale weight alone hides whether changes come from fat or muscle. Tracking body fat percentage gives a clearer view of body composition.",
          "The Navy method uses circumference measurements and your height to estimate body fat — quick, free and repeatable at home.",
        ],
      },
    ],
  },
  {
    slug: "ideal-weight-calculator",
    name: "Ideal Weight Calculator",
    description:
      "Estimate your ideal body weight range using established formulas (Devine, Robinson, Miller) based on height and sex.",
    category: "nutrition",
    icon: "🎯",
    keywords: ["ideal weight calculator", "ideal body weight", "healthy weight range", "devine formula"],
    intro:
      "See an estimated healthy weight range for your height and sex using several established medical formulas, plus a BMI-based range for comparison.",
    faqs: [
      { q: "Is there one correct ideal weight?", a: "No. Ideal weight is a range, and formulas give slightly different numbers. Body composition, frame size and health markers matter more than a single figure." },
      { q: "Which formula is best?", a: "The Devine, Robinson and Miller formulas are all widely used. This tool shows several so you can see a realistic range rather than one number." },
      { q: "Does frame size affect ideal weight?", a: "Yes. People with larger frames or more muscle can be healthy at higher weights than the formulas suggest." },
    ],
    sections: [
      {
        heading: "Reading your results",
        body: [
          "Ideal-weight formulas were originally developed for medication dosing and give a useful reference range based on height and sex.",
          "Treat the output as a guide, not a target. A registered dietitian or doctor can account for your individual health and goals.",
        ],
      },
    ],
  },
  {
    slug: "protein-intake-calculator",
    name: "Protein Intake Calculator",
    description:
      "Calculate your daily protein target in grams based on body weight, activity level and goal.",
    category: "nutrition",
    icon: "🍗",
    keywords: ["protein calculator", "daily protein intake", "how much protein", "protein per kg"],
    intro:
      "Find how much protein you need each day. Enter your weight, activity level and goal to get a personalized protein target in grams.",
    faqs: [
      { q: "How much protein do I need per day?", a: "Sedentary adults need about 0.8 g per kg, while active people and those building muscle benefit from 1.6–2.2 g per kg of body weight." },
      { q: "Can I eat too much protein?", a: "For healthy people, high protein intakes are generally safe. Those with kidney disease should follow medical advice on protein limits." },
      { q: "What are good protein sources?", a: "Lean meat, poultry, fish, eggs, dairy, legumes, tofu and tempeh are all excellent sources across diets." },
    ],
    sections: [
      {
        heading: "Why protein matters",
        body: [
          "Protein builds and repairs muscle, supports immune function, and keeps you fuller for longer, which helps with appetite control.",
          "Spreading intake across meals — roughly 20–40 g per meal — is more effective for muscle maintenance than eating it all at once.",
        ],
      },
    ],
  },
  {
    slug: "calories-burned-calculator",
    name: "Calories Burned Calculator",
    description:
      "Estimate calories burned during exercise based on activity, duration and body weight using MET values.",
    category: "nutrition",
    icon: "🏃",
    keywords: ["calories burned calculator", "exercise calories", "met calculator", "calories burned walking"],
    intro:
      "See how many calories an activity burns. Choose an exercise, enter your weight and duration, and get a calorie estimate based on research-backed MET values.",
    faqs: [
      { q: "What is a MET value?", a: "MET (Metabolic Equivalent of Task) measures an activity's energy cost relative to resting. A 4-MET activity burns four times the calories of sitting still." },
      { q: "How are calories burned calculated?", a: "Calories ≈ MET × body weight (kg) × duration (hours). Heavier people and longer or harder activities burn more." },
      { q: "Are wearable calorie counts accurate?", a: "Fitness trackers and these formulas are estimates. They are useful for comparison and trends but can be off by 20% or more for any individual." },
    ],
    sections: [
      {
        heading: "Using calorie-burn estimates wisely",
        body: [
          "Knowing roughly how many calories an activity burns helps you balance energy intake and output, but don't 'eat back' every estimated calorie — the numbers are approximate.",
          "Consistency in activity matters more than chasing a precise burn for any single session.",
        ],
      },
    ],
  },
  {
    slug: "meal-calorie-splitter",
    name: "Meal Calorie Splitter",
    description:
      "Divide your daily calorie target across meals and snacks with custom percentages for breakfast, lunch, dinner and more.",
    category: "nutrition",
    icon: "🍽️",
    keywords: ["meal calorie splitter", "calories per meal", "meal planning calculator", "calorie distribution"],
    intro:
      "Plan your day's eating. Enter your daily calorie goal and choose how to split it across breakfast, lunch, dinner and snacks.",
    faqs: [
      { q: "How should I split calories across meals?", a: "There is no single best split. A common approach is 25% breakfast, 35% lunch, 30% dinner and 10% snacks, but adjust to your schedule and hunger." },
      { q: "Does meal timing affect weight loss?", a: "Total daily calories matter most. Meal timing can help with hunger, energy and training, but it is secondary to overall intake." },
      { q: "Is skipping breakfast bad?", a: "Not necessarily. What matters is whether your overall eating pattern keeps you nourished and within your calorie goal." },
    ],
    sections: [
      {
        heading: "Building a meal plan that fits your day",
        body: [
          "Distributing calories thoughtfully helps you stay full, fuel workouts and avoid late-night overeating. This tool turns your daily target into per-meal numbers.",
          "Adjust the percentages to match your lifestyle — larger lunches for active days, lighter dinners if you sleep better that way.",
        ],
      },
    ],
  },
  {
    slug: "sugar-intake-calculator",
    name: "Sugar Intake Calculator",
    description:
      "Check your added-sugar limit and convert grams of sugar into teaspoons against WHO and AHA recommendations.",
    category: "nutrition",
    icon: "🍬",
    keywords: ["sugar intake calculator", "added sugar limit", "grams of sugar to teaspoons", "daily sugar"],
    intro:
      "See your recommended daily added-sugar limit and convert sugar grams into teaspoons so you can compare against food labels at a glance.",
    faqs: [
      { q: "How much added sugar is too much?", a: "The WHO suggests keeping added sugar under 10% of daily calories, ideally below 5%. The AHA recommends about 25 g (6 tsp) for women and 36 g (9 tsp) for men." },
      { q: "How many grams of sugar are in a teaspoon?", a: "One teaspoon of granulated sugar is about 4 grams, so a 40 g sugary drink contains roughly 10 teaspoons." },
      { q: "Is natural sugar in fruit a problem?", a: "Whole fruit comes with fiber, water and nutrients, so it is treated differently from added sugar. Recommendations target added and free sugars." },
    ],
    sections: [
      {
        heading: "Spotting hidden sugars",
        body: [
          "Added sugar hides in sauces, breads, cereals and drinks under many names — syrup, dextrose, maltose and more. Converting grams to teaspoons makes the amount tangible.",
          "Reading labels and cooking from scratch are the most effective ways to cut excess sugar.",
        ],
      },
    ],
  },
  {
    slug: "glycemic-load-calculator",
    name: "Glycemic Load Calculator",
    description:
      "Calculate the glycemic load of a food from its glycemic index and carbohydrate content per serving.",
    category: "nutrition",
    icon: "📈",
    keywords: ["glycemic load calculator", "glycemic index", "blood sugar food", "gl calculator"],
    intro:
      "Estimate a food's impact on blood sugar. Enter the glycemic index and carbs per serving to get the glycemic load and what it means.",
    faqs: [
      { q: "What is the difference between GI and GL?", a: "Glycemic index (GI) ranks how fast a carb raises blood sugar; glycemic load (GL) also accounts for portion size, giving a more practical picture." },
      { q: "What is a low glycemic load?", a: "A GL of 10 or less per serving is low, 11–19 is medium, and 20 or more is high." },
      { q: "How is glycemic load calculated?", a: "GL = (GI × grams of carbohydrate per serving) ÷ 100." },
    ],
    sections: [
      {
        heading: "Why glycemic load is more useful than GI",
        body: [
          "A food can have a high GI but a low glycemic load if a typical portion contains few carbs — watermelon is the classic example.",
          "Choosing lower-GL foods and balanced meals helps keep energy and blood sugar steadier, which is especially relevant for people managing diabetes.",
        ],
      },
    ],
  },
  {
    slug: "carb-calculator",
    name: "Carb Calculator",
    description:
      "Calculate your daily carbohydrate target in grams from your calorie goal and chosen carb percentage, including low-carb and keto ranges.",
    category: "nutrition",
    icon: "🍞",
    keywords: ["carb calculator", "daily carbs", "keto carb calculator", "low carb calculator", "net carbs"],
    intro:
      "Find your daily carbohydrate target. Enter your calorie goal and pick a carb level — from keto to high-carb — to get your grams per day.",
    faqs: [
      { q: "How many carbs should I eat per day?", a: "It depends on goals. Standard diets put carbs at 45–65% of calories; low-carb is often 50–150 g, and keto is typically under 50 g per day." },
      { q: "What are net carbs?", a: "Net carbs are total carbohydrates minus fiber (and sometimes sugar alcohols), reflecting the carbs that most affect blood sugar." },
      { q: "Are carbs bad for you?", a: "No. Quality matters more than quantity — whole grains, fruits, vegetables and legumes are nutritious carb sources, unlike refined sugars." },
    ],
    sections: [
      {
        heading: "Choosing the right carb level",
        body: [
          "Carbohydrate needs vary with activity and goals. Endurance athletes thrive on more carbs, while some people prefer lower-carb approaches for appetite control.",
          "This calculator converts your chosen percentage into a concrete daily gram target so you can plan meals with confidence.",
        ],
      },
    ],
  },

  // ──────────────────────────── KITCHEN UTILITIES ───────────────────────────
  {
    slug: "bread-hydration-calculator",
    name: "Bread Hydration Calculator",
    description:
      "Calculate dough hydration and ingredient weights using baker's percentages for bread, sourdough and pizza.",
    category: "kitchen",
    icon: "🍞",
    keywords: ["bread hydration calculator", "bakers percentage", "dough hydration", "sourdough calculator"],
    intro:
      "Master your dough. Enter flour weight and target hydration to get exact water, salt and starter amounts using baker's percentages.",
    faqs: [
      { q: "What does dough hydration mean?", a: "Hydration is the weight of water as a percentage of flour weight. A 70% hydration dough uses 700 g of water per 1000 g of flour." },
      { q: "What hydration should sourdough be?", a: "Most sourdoughs sit between 65% and 80% hydration. Higher hydration yields an open, airy crumb but is harder to shape." },
      { q: "How much salt should bread have?", a: "Typical bread salt is around 2% of the flour weight, balancing flavor and fermentation control." },
    ],
    sections: [
      {
        heading: "Baker's percentages for better bread",
        body: [
          "Baker's percentage expresses each ingredient relative to flour (100%). It lets you scale and compare recipes precisely, the language professional bakers use.",
          "Dialing in hydration is the single biggest lever on crumb texture, so a calculator removes the guesswork.",
        ],
      },
    ],
  },
  {
    slug: "yeast-converter",
    name: "Yeast Converter",
    description:
      "Convert between fresh, active dry and instant yeast so you can use whatever you have on hand.",
    category: "kitchen",
    icon: "🫧",
    keywords: ["yeast converter", "fresh yeast to dry", "active dry to instant yeast", "yeast conversion"],
    intro:
      "Recipe calls for a yeast you don't have? Convert instantly between fresh, active dry and instant yeast with the correct ratios.",
    faqs: [
      { q: "How do I convert active dry to instant yeast?", a: "Use about 25% less instant yeast than active dry. Instant yeast can also be mixed straight into flour without proofing." },
      { q: "How much dry yeast equals fresh yeast?", a: "Roughly 1 g of instant yeast or 1.25 g of active dry yeast replaces about 3 g of fresh yeast." },
      { q: "Can I substitute one yeast for another?", a: "Yes, with the right ratio. The main differences are potency and whether the yeast needs to be dissolved before use." },
    ],
    sections: [
      {
        heading: "Knowing your yeast",
        body: [
          "Fresh (cake) yeast, active dry yeast and instant (rapid-rise) yeast differ in moisture and concentration, so they are not 1:1 swaps.",
          "This converter applies the standard ratios so your dough rises as intended regardless of which type you keep in the kitchen.",
        ],
      },
    ],
  },
  {
    slug: "egg-size-converter",
    name: "Egg Size Converter",
    description:
      "Convert between egg sizes — small, medium, large, extra-large and jumbo — to match what your recipe needs.",
    category: "kitchen",
    icon: "🥚",
    keywords: ["egg size converter", "large egg substitute", "egg size conversion", "how many medium eggs"],
    intro:
      "Recipes usually assume large eggs. Convert between egg sizes so your bakes have the right amount of egg even if your carton is different.",
    faqs: [
      { q: "What size egg do recipes use?", a: "Most recipes, especially baking, assume large eggs (about 50 g of egg without shell) unless stated otherwise." },
      { q: "Can I use medium eggs instead of large?", a: "Yes for small quantities, but for 3 or more eggs the difference adds up. Use this converter to match the total egg volume." },
      { q: "How much does a large egg weigh?", a: "A large egg is about 50 g of edible egg (yolk plus white), or roughly 57 g including the shell." },
    ],
    sections: [
      {
        heading: "Why egg size affects baking",
        body: [
          "Eggs add moisture, structure and binding. In delicate recipes like sponge cakes, using the wrong total egg volume can change texture and rise.",
          "Converting by weight keeps your liquid and protein balance consistent no matter what size eggs you have.",
        ],
      },
    ],
  },
  {
    slug: "grocery-unit-price-calculator",
    name: "Grocery Unit Price Calculator",
    description:
      "Compare products by price per unit (per kg, liter or item) to find the best value at the store.",
    category: "kitchen",
    icon: "🛒",
    keywords: ["unit price calculator", "price per kg", "cost comparison", "grocery value calculator"],
    intro:
      "Bigger isn't always cheaper. Enter the price and size of two products to see the unit price and which one is the better deal.",
    faqs: [
      { q: "What is unit price?", a: "Unit price is the cost per standard unit — per kilogram, liter or item — which lets you compare packages of different sizes fairly." },
      { q: "Is buying in bulk always cheaper?", a: "Often, but not always. Larger packs sometimes cost more per unit, and bulk only saves money if you actually use it before it spoils." },
      { q: "How do I compare different units?", a: "Convert both products to the same base unit first. This calculator does that automatically so you can compare directly." },
    ],
    sections: [
      {
        heading: "Shop smarter with unit pricing",
        body: [
          "Stores display sizes and prices designed to make comparison hard. Unit price cuts through the packaging to reveal true value.",
          "Use it for staples you buy regularly — the small savings compound over a year of groceries.",
        ],
      },
    ],
  },
  {
    slug: "cooking-time-converter",
    name: "Cooking Time Converter",
    description:
      "Adjust cooking time when you change oven temperature, with a quick reference for common heat and time trade-offs.",
    category: "kitchen",
    icon: "⏱️",
    keywords: ["cooking time converter", "temperature time conversion", "adjust baking time", "oven time calculator"],
    intro:
      "Need to bake at a different temperature than the recipe says? Estimate the adjusted cooking time when you raise or lower the oven heat.",
    faqs: [
      { q: "Can I cook at a lower temperature for longer?", a: "Often yes. Lowering the temperature and extending the time works for many dishes, though it can change browning and texture." },
      { q: "How do I adjust time for a temperature change?", a: "Cooking time scales roughly inversely with temperature for many foods. This tool gives an estimate, but always check doneness, especially for baking and meat." },
      { q: "Why doesn't time convert exactly?", a: "Heat transfer depends on the food's size, moisture and your oven. Conversions are starting points, not guarantees — use a thermometer or visual cues." },
    ],
    sections: [
      {
        heading: "Time and temperature trade-offs",
        body: [
          "When you can't match a recipe's temperature — maybe another dish needs the oven hotter — adjusting the time can save the day.",
          "Delicate bakes are least forgiving of temperature changes; roasts and casseroles are more flexible. Always verify doneness rather than trusting time alone.",
        ],
      },
    ],
  },
  {
    slug: "food-storage-guide",
    name: "Food Storage & Shelf-Life Guide",
    description:
      "Look up how long common foods last in the pantry, fridge and freezer, with safe-storage tips to reduce waste.",
    category: "kitchen",
    icon: "🧊",
    keywords: ["food storage guide", "shelf life", "how long does food last", "fridge storage times", "food safety"],
    intro:
      "Is it still good? Search common foods to see how long they keep in the pantry, refrigerator and freezer, plus tips to store them safely.",
    faqs: [
      { q: "How long does cooked food last in the fridge?", a: "Most cooked leftovers keep 3–4 days in the refrigerator at or below 4°C. Freeze them for longer storage." },
      { q: "Does 'best before' mean the food is unsafe after that date?", a: "No. 'Best before' is about quality, not safety. 'Use by' dates are the safety-critical ones — don't eat high-risk foods past them." },
      { q: "How can I tell if food has gone bad?", a: "Trust your senses for many foods — off smells, slime or mold are warning signs — but some pathogens are invisible, so follow storage times for risky foods." },
    ],
    sections: [
      {
        heading: "Storing food safely and cutting waste",
        body: [
          "Proper storage keeps food safe and saves money. Temperature is the biggest factor: the fridge should be at or below 4°C and the freezer at -18°C.",
          "Cool leftovers quickly, store them in airtight containers, and label with dates so nothing lingers past its safe window.",
        ],
      },
    ],
  },
];

// ─────────────────────────────── Helpers ─────────────────────────────────────

export function getTool(slug: string): Tool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getCategory(id: CategoryId): Category {
  return categories.find((c) => c.id === id)!;
}

export function toolsByCategory(id: CategoryId): Tool[] {
  return tools.filter((t) => t.category === id);
}

export function featuredTools(): Tool[] {
  return tools.filter((t) => t.featured);
}

/** Pick related tools — same category first, then fill from others. */
export function relatedTools(tool: Tool, count = 4): Tool[] {
  const sameCat = tools.filter((t) => t.category === tool.category && t.slug !== tool.slug);
  const others = tools.filter((t) => t.category !== tool.category);
  return [...sameCat, ...others].slice(0, count);
}

export function seoTitle(tool: Tool): string {
  return tool.title ?? `${tool.name} Calculator & Converter | ${tool.name} Tool`;
}
