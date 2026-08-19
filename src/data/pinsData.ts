import { PinItem } from '../types';

export const BRAND_INFO = {
  name: 'Gastronomic Canvas',
  tagline: 'Artisanal Food Photography, Culinary Curation & Pinterest Automation',
  developerName: 'Gastronomic Canvas Engineering',
  email: 'gastronamiccanvas@gmail.com',
  pinterestHandle: 'gastronamiccanvas',
  pinterestUrl: 'https://pinterest.com/gastronamiccanvas',
  botName: 'Gastronomic Canvas Pinterest Bot v1.2',
  targetApi: 'Pinterest API v5',
  aiEngine: 'AI Vision Model',
  updatedDate: 'August 19, 2026',
};

export const INITIAL_PINS: PinItem[] = [
  {
    id: 'pin-1',
    title: 'Taco Spaghetti Recipe: Cheesy 1-Pot Taco Pasta Bake',
    description: 'Ultra-creamy, bubbling 1-pot taco spaghetti loaded with savory seasoned beef, crushed fire-roasted tomatoes, melted cheddar mozzarella blend, and fresh garden basil. An easy weeknight comfort dinner recipe.',
    category: 'pasta',
    imageUrl: '/src/assets/images/cheesy_baked_pasta_1787159817507.jpg',
    views: 1820,
    repins: 7,
    likes: 52,
    tags: ['#TacoSpaghetti', '#OnePotMeals', '#CheesyPasta', '#WeeknightDinner', '#ComfortFood', '#EasyRecipes'],
    boardName: 'Cheesy Pasta & Weeknight Casseroles',
    recipeIngredients: [
      '1 lb Lean ground beef or turkey',
      '1 packet Taco seasoning blend (artisan smoked)',
      '12 oz Spaghetti noodles',
      '2 cups Marinara with fire-roasted tomatoes',
      '1.5 cups Sharp Cheddar & Mozzarella cheese',
      'Fresh basil and oregano leaves for garnish'
    ],
    prepTime: '10 mins',
    cookTime: '20 mins',
    createdAt: 'August 18, 2026',
    aiVisionPromptGenerated: 'AI Vision prompt: "High-contrast culinary photo of golden-baked cheesy pasta casserole with fresh basil garnish. Generate SEO-optimized Pinterest food pin title, descriptive flavor notes, cooking times, and relevant recipe hashtags."'
  },
  {
    id: 'pin-2',
    title: 'Szechuan Spicy Chili Oil Garlic Noodles',
    description: 'Tender handmade ramen noodles tossed in sizzling garlic chili crisp oil, roasted Sichuan peppercorns, toasted sesame seeds, and scallions. Quick 15-minute street food style noodle bowl with intoxicating aroma.',
    category: 'noodles',
    imageUrl: '/src/assets/images/spicy_ramen_noodles_1787159790185.jpg',
    views: 411,
    repins: 1,
    likes: 12,
    tags: ['#SpicyNoodles', '#ChiliOilNoodles', '#RamenLover', '#AsianStreetFood', '#QuickDinner', '#SzechuanFlavor'],
    boardName: 'Artisan Noodles & Street Food Cravings',
    recipeIngredients: [
      '8 oz Fresh wheat ramen or hand-pulled noodles',
      '3 tbsp Dark chili crisp oil with crunchy garlic',
      '2 tbsp Low-sodium soy sauce & 1 tsp Chinkiang vinegar',
      '1 tbsp Toasted sesame oil',
      '2 Scallions thinly sliced & toasted white sesame seeds',
      'Pinch of ground Sichuan pepper'
    ],
    prepTime: '5 mins',
    cookTime: '8 mins',
    createdAt: 'August 17, 2026',
    aiVisionPromptGenerated: 'AI Vision prompt: "Steaming spicy noodles held with chopsticks in cinematic street food lighting. Produce engaging sensory caption describing texture, spice heat, and quick recipe instructions."'
  },
  {
    id: 'pin-3',
    title: 'Artisan Crispy Hash & Sunny Egg Skillet with Hot Drizzle',
    description: 'Golden skillet-crisped potato hash topped with a farm-fresh sunny-side egg, spicy artisan sriracha drizzle, freshly snipped chives, and flaky sea salt. The ultimate brunch comfort breakfast.',
    category: 'breakfast',
    imageUrl: '/src/assets/images/artisan_egg_skillet_1787159839931.jpg',
    views: 112,
    repins: 1,
    likes: 5,
    tags: ['#BreakfastSkillet', '#BrunchGoals', '#SunnySideUp', '#EggRecipes', '#PotatoHash', '#WeekendBrunch'],
    boardName: 'Artisan Brunch & Morning Fuel',
    recipeIngredients: [
      '2 Medium Russet potatoes, diced & par-boiled',
      '2 Large Organic pasture-raised eggs',
      '1 tbsp Sriracha or fermented chili hot sauce',
      '1 tbsp Cold-pressed avocado oil',
      'Fresh chives, cracked black pepper, and Maldon sea salt flakes'
    ],
    prepTime: '10 mins',
    cookTime: '15 mins',
    createdAt: 'August 16, 2026',
    aiVisionPromptGenerated: 'AI Vision prompt: "Rustic breakfast skillet with glistening runny egg yolk and hot sauce accent. Craft enticing breakfast board description highlighting texture and weekend brunch aesthetic."'
  },
  {
    id: 'pin-4',
    title: 'Velvety Beetroot & Goat Cheese Swirl with Edible Viola',
    description: 'Fine dining culinary art: smooth roasted beetroot reduction mousse with goat cheese crema swirl, crowned with fresh purple edible viola bloom, microgreens, and cold-pressed herb oil dots.',
    category: 'fine-dining',
    imageUrl: '/src/assets/images/logo_gourmet_dish_1787159775711.jpg',
    views: 940,
    repins: 14,
    likes: 88,
    tags: ['#CulinaryArt', '#FineDiningPlating', '#BeetrootMousse', '#EdibleFlowers', '#GastronomicCanvas', '#ChefSpecial'],
    boardName: 'Michelin-Style Plating & Culinary Art',
    recipeIngredients: [
      '3 Roasted organic red beets, puréed smooth',
      '4 oz Soft artisanal goat cheese or mascarpone',
      '1 tbsp Organic edible viola & pansy blossoms',
      'Assorted micro-arugula and purple radish sprouts',
      'Extra virgin olive oil infused with tarragon'
    ],
    prepTime: '25 mins',
    cookTime: '35 mins',
    createdAt: 'August 15, 2026',
    aiVisionPromptGenerated: 'AI Vision prompt: "Fine dining geometry swirl plating of beetroot mousse with floral centerpiece. Generate sophisticated gastronomic presentation notes and artistic plating guide."'
  }
];

export const BOT_PIPELINE_STEPS = [
  {
    step: 1,
    title: 'Local Food Photography Ingestion',
    tech: 'Local File System (No User Data / No External Storage)',
    description: 'The bot accesses original, high-resolution food photography created locally by the Gastronomic Canvas kitchen studio. No personal user data or third-party files are ever touched.',
    icon: 'Camera'
  },
  {
    step: 2,
    title: 'AI Vision Processing',
    tech: 'AI Vision Model (Sensory Food Analysis)',
    description: 'Image pixels are processed via the AI Vision API solely to detect culinary elements, textures, colors, ingredients, and dining aesthetic. It automatically drafts SEO-friendly recipe titles, flavor descriptions, and Pinterest search tags.',
    icon: 'Cpu'
  },
  {
    step: 3,
    title: 'Automated Pinterest API Publishing',
    tech: 'Official Pinterest API v5 (OAuth2.0 Token)',
    description: 'The formatted Pin payload (title, description, image binary/URL, tags, and designated target board ID) is securely submitted to the official Pinterest account @gastronamiccanvas using official developer endpoints.',
    icon: 'Share2'
  },
  {
    step: 4,
    title: 'Zero-Retention & Ephemeral Memory',
    tech: 'Stateless Execution',
    description: 'Once published, local session caches are purged. The application maintains zero external databases, tracking pixels, cookies, or user behavioral analytics.',
    icon: 'ShieldCheck'
  }
];

export const REVIEWER_VERIFICATION_DATA = {
  appStatus: 'Verified Developer Candidate',
  applicationType: 'Personal Creator Automation Tool (Food Curation & Pin Publisher)',
  registeredEntity: 'Gastronomic Canvas',
  ownerContact: 'gastronamiccanvas@gmail.com',
  pinterestAccount: '@gastronamiccanvas',
  requiredScopes: [
    { scope: 'pins:read', purpose: 'Verify published pins and retrieve pin analytics (views, saves) for personal performance tracking.' },
    { scope: 'pins:write', purpose: 'Create and publish food photography pins with recipe descriptions to own boards.' },
    { scope: 'boards:read', purpose: 'List existing culinary recipe boards to select the appropriate target category.' },
    { scope: 'boards:write', purpose: 'Create new thematic food recipe boards when new culinary categories are introduced.' },
    { scope: 'user_accounts:read', purpose: 'Confirm authenticated profile identity during scheduled automated runs.' }
  ],
  privacyCompliance: '100% Zero-Data-Collection (Compliant with Pinterest Developer Terms Section 3 & 4)'
};
