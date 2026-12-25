// The last batch (Meeting 007): foods the team missed in a blind test (format: research/everyday/build.mjs).
export const meta = { owner: 'Zainab Rauf', reviewer: 'zainab', date: '2026-12-25' };

const I = {
  milk: 171265, tea: 173227, sugar: 169655, yogurt: 171284, oil: 171411, ghee: 171314, almonds: 170567,
  beef80: 174036, beef90: 174030, goat: 175303, lambLeg: 174372, breast: 171077, thigh: 173627,
  onion: 170000, tomato: 170457, potato: 170026, peas: 170016, garlic: 169230, ginger: 169231, greenChilli: 170497, lemon: 167747,
  coriander: 170922, cumin: 170923, chilli: 170932, turmeric: 172231, pepper: 170931, salt: 173468,
  chickpeas: 173757, rice: 168878, banana: 173944, mango: 169910,
};
const li = (rows) => rows.map(([k, g, what]) => [I[k], g, what]);
const meatHalal = ['halal', 'Assumes halal meat (from a halal butcher in Spain).'];
const veg = ['pakistani', 'vegetarian'];
const vegan = ['pakistani', 'vegetarian', 'vegan'];
const meal = ['lunch', 'dinner'];
// Katori set at one density: medium 200 ml, small 155 ml, large 360 ml, tablespoon 15 ml.
const katori = (medium, small, large, tbsp, part = '') => [
  ['katori', `1 katori (medium, 200 ml)${part}`, medium, 'کٹوری'], ['katori-small', `1 small katori (155 ml)${part}`, small, 'چھوٹی کٹوری'],
  ['katori-large', `1 large katori (360 ml)${part}`, large, 'بڑی کٹوری'], ['tbsp', '1 tablespoon (chamach)', tbsp, 'بڑا چمچ'],
];
const glass = [['glass', '1 glass (250 ml)', 258, 'ایک گلاس'], ['mug', '1 large glass / mug (350 ml)', 361, 'بڑا گلاس']];

// Everyday chai: per 200 ml cup 100 ml whole milk (103 g) and 100 ml brewed tea, plus level teaspoons of sugar (4.2 g).
const chaiNames = ['chai', 'chaye', 'chae', 'chay', 'cha', 'chaai', 'tea', 'home chai', 'ghar ki chai', 'everyday chai', 'normal chai', 'aam chai', 'chai half milk', 'half milk tea', 'milk tea', 'tea with milk', 'doodh wali chai', 'té con leche', 'te con leche', 'te amb llet', 'چائے'];
const chai = (tsp, name, short, roman, aliases, cup, mug, compare) => ({
  id: `pk-chai-half-milk-${tsp}tsp`, name, short, ur: 'گھر کی چائے', roman, aliases: [...chaiNames, ...aliases], group: 'drink-tea-coffee',
  state: `as served: half whole milk, half brewed tea, ${tsp ? `${tsp} level tsp sugar (4.2 g each) per 200 ml cup` : 'no sugar'}`,
  recipe: {
    lines: li([['milk', 103, 'whole milk, 100 ml'], ['tea', 100, 'water with tea leaves, 100 ml'], ...(tsp ? [['sugar', 4.2 * tsp, `sugar, ${tsp} level tsp`]] : [])]),
    cookedG: Math.round((203 + 4.2 * tsp) * 10) / 10, addedFatG: 0,
    refs: [['Tea for Turmeric, Authentic Pakistani chai', 'https://www.teaforturmeric.com/authentic-pakistani-chai/'], ['Wikibooks Cookbook, Pakistani chai', 'https://en.wikibooks.org/wiki/Cookbook:Pakistani_Chai'], ['iSpyChef, Traditional Pakistani chai', 'https://ispychef.blogspot.com/2024/04/traditional-pakistani-chai-tea.html']],
    why: `The recipes boil 1 to 1½ cups of milk with ⅔ to 1¼ cups of water for two people; some water boils off, so half and half in the cup. ${compare}`,
  },
  servings: [['cup', '1 cup (200 ml)', cup, 'ایک کپ'], ['mug', '1 mug (250 ml)', mug, 'مگ']],
  tags: veg, slots: ['breakfast', 'evening', 'snacks'], halal: 'halal',
  note: 'Whole milk. With semi-skimmed milk a cup has about 13 kcal less.',
});

export default [
  chai(0, 'Chai, half milk half water (home), no sugar', 'Home chai, no sugar', 'ghar ki chai, bina cheeni', ['chai no sugar', 'chai bina cheeni', 'sugar free chai', 'pheeki chai', 'feeki chai', 'té con leche sin azúcar'], 203, 254,
    'Tea for Turmeric gives 75 kcal for its cup with ½ US cup of milk (122 g); ours has 103 g of milk and 63 kcal.'),
  chai(1, 'Chai, half milk half water (home), 1 tsp sugar', 'Home chai, 1 tsp sugar', 'ghar ki chai, 1 chamach cheeni', ['chai 1 tsp', 'chai 1 chamach', '1 chamach cheeni', 'chai with 1 sugar', 'chai with sugar'], 207, 259,
    'Tea for Turmeric gives 75 kcal without sugar for its cup with ½ US cup of milk (122 g); ours has 103 g of milk: 63 kcal without sugar, 81 with it.'),
  chai(2, 'Chai, half milk half water (home), 2 tsp sugar', 'Home chai, 2 tsp sugar', 'ghar ki chai, 2 chamach cheeni', ['chai 2 tsp', 'chai 2 chamach', '2 chamach cheeni', 'chai with 2 sugar', 'meethi chai'], 211, 264,
    'Tea for Turmeric gives 75 kcal without sugar for its cup with ½ US cup of milk (122 g); ours has 103 g of milk: 63 kcal without sugar, 97 with it.'),

  {
    id: 'pk-chicken-yakhni', name: 'Chicken broth, home-made (yakhni)', short: 'Chicken yakhni', ur: 'چکن یخنی', roman: 'chicken yakhni',
    aliases: ['yakhni', 'yakhani', 'yakni', 'yahni', 'chicken yakhni', 'murgh yakhni', 'murghi ki yakhni', 'desi murgh yakhni', 'yakhni soup', 'chicken broth', 'home-made chicken broth', 'chicken stock', 'bone broth', 'caldo de pollo casero', 'caldo casero', 'brou de pollastre casolà'],
    group: 'soup', state: 'strained broth, as drunk; no meat in the bowl',
    usda: 172884, analogue: 'a home-made chicken stock, simmered and strained like yakhni, with its own fat. No food table has yakhni itself. A published yakhni (Eat Drink Pure, 253 kcal a cup, https://www.eatdrinkpure.com/?p=7781) counts all the chicken, so it cannot be compared with the broth alone. Shop stock is much lower: 12 kcal per 100 g in the British table.',
    servings: [['mug', '1 mug or bowl (250 ml)', 250, 'مگ'], ...katori(200, 155, 360, 15)],
    servingNote: '1 g/ml.',
    tags: ['pakistani'], slots: ['lunch', 'dinner', 'snacks'], halal: ['halal', 'Assumes halal chicken. If you use a stock cube, check that the cube is halal too.'],
    note: 'Broth only. If you eat the chicken from it, add it as well: roasted chicken breast or thigh (no skin) is close, about 165 to 180 kcal per 100 g of meat. Broth with the fat taken off has about 27 kcal less a mug; thin broth, or broth from a cube or packet, has only about 30 kcal a mug.',
  },
  {
    id: 'pk-keema-matar', name: 'Beef mince with peas (keema matar)', short: 'Keema matar', ur: 'قیمہ مٹر', roman: 'keema matar',
    aliases: ['keema matar', 'qeema matar', 'kheema matar', 'qima matar', 'keema mattar', 'keema mutter', 'matar keema', 'matar qeema', 'keema peas', 'mince and peas', 'mince with peas', 'carne picada con guisantes', 'carn picada amb pèsols'],
    group: 'curry-meat', state: 'cooked, as served (dry, no potato)',
    recipe: {
      lines: li([['beef80', 250, 'beef mince, 20 % fat'], ['beef90', 250, 'beef mince, 10 % fat'], ['oil', 70, 'oil, 5 tbsp'], ['onion', 150, 'onion, 1 large'], ['tomato', 250, 'tomato, 2 medium'], ['peas', 145, 'peas, frozen, 1 cup'], ['yogurt', 15, 'yogurt, 1 tbsp'], ['garlic', 18, 'garlic, 6 cloves'], ['ginger', 10, 'ginger, 1 inch'], ['coriander', 4, 'coriander powder'], ['cumin', 3, 'cumin and garam masala'], ['chilli', 3, 'red chilli powder'], ['turmeric', 1.5, 'turmeric'], ['salt', 8, 'salt']]),
      cookedG: 840, addedFatG: 70,
      refs: [['Tea for Turmeric, Keema matar', 'https://www.teaforturmeric.com/keema-matar/'], ['I Knead to Eat, Keema matar', 'https://ikneadtoeat.com/keema-matar/'], ['Fatima Cooks, Keema curry', 'https://fatimacooks.net/keema-matar/']],
      why: 'Oil: 3 tbsp in the first recipe, ½ cup in the other two; 5 tbsp here, the same share as in our keema record. Weight as served from a water balance: onion browned, tomato cooked down, added water cooked off. For 454 g of mince and four people Tea for Turmeric gives 449 kcal each, ours 452; I Knead to Eat gives 427 kcal per 100 g of raw mince, ours 398. It has the same kcal as our plain keema (236) because that one has potato and peas in it too, with the same share of mince.',
    },
    servings: katori(170, 132, 306, 12.8), servingNote: 'katori at 0.85 g/ml, as our other keema.',
    tags: ['pakistani', 'meal-prep'], slots: meal, halal: meatHalal,
    note: 'Made with mince of about 15 % fat. With 5 % fat mince and 3 tbsp of oil: about 165 kcal per 100 g.',
  },
  {
    id: 'pk-mutton-korma-home', name: 'Mutton korma, goat or lamb (home-made)', short: 'Mutton korma', ur: 'مٹن قورمہ', roman: 'mutton qorma',
    aliases: ['mutton korma', 'mutton qorma', 'mutton kurma', 'mutton khorma', 'mutton quorma', 'bakray ka qorma', 'gosht korma', 'gosht qorma', 'goat korma', 'lamb korma', 'lamb qorma', 'korma gosht', 'korma de cordero', 'cordero korma', 'korma de xai'],
    group: 'curry-meat', state: 'cooked, as served with gravy, edible portion (bones removed)',
    recipe: {
      lines: li([['goat', 250, 'goat meat (a third of the meat of 1 kg with bone)'], ['lambLeg', 500, 'lamb leg with some fat (the other two thirds)'], ['oil', 90, 'oil, 6½ tbsp'], ['ghee', 30, 'ghee, 2 tbsp'], ['onion', 300, 'onion, fried golden and crushed'], ['yogurt', 300, 'yogurt'], ['almonds', 20, 'almonds'], ['garlic', 27, 'garlic'], ['ginger', 20, 'ginger'], ['coriander', 4, 'coriander powder'], ['cumin', 6, 'cumin, garam masala and whole spices'], ['chilli', 3, 'red chilli powder'], ['salt', 12, 'salt']]),
      cookedG: 1430, addedFatG: 120,
      refs: [["Swasthi's Recipes, Mutton korma", 'https://www.indianhealthyrecipes.com/mutton-korma/'], ['Whisk Affair, Mutton korma', 'https://www.whiskaffair.com/mutton-korma/'], ['Fatima Cooks, Mutton korma', 'https://fatimacooks.net/mutton-korma/'], ['Licious, Pakistani mutton korma', 'https://www.licious.in/blog/recipe/pakistani-mutton-korma-recipe'], ['Clearcals, Mutton korma', 'https://clearcals.com/recipes/mutton-korma']],
      why: 'For 1 kg of meat with bone (750 g without). Oil and ghee per kg of meat in the recipes: about 80, 102 to 136, 109 and 240 g; 120 g here, as in our chicken korma. A curry cut is leg and shoulder together: goat and sheep in the Indian table average 178 kcal and 10.7 g fat per 100 g raw, and this mix has 176 and 10.4. A sixth of the pot: Whisk Affair 606 kcal, ours 484; a quarter of a pot from 500 g of meat: Swasthi 550, ours 363. Both count the bone as meat and use lamb with 20 % fat or more. Clearcals has 145 kcal per 100 g, with less oil.',
    },
    servings: katori(169, 131, 303, 12.6, ', edible part'), servingNote: 'katori as our chicken korma, meat without bone.',
    tags: ['pakistani', 'meal-prep'], slots: meal, halal: meatHalal,
    note: 'With fatty lamb shoulder and the fat left on: about 240 to 250 kcal per 100 g. With lean goat only: about 170.',
  },
  {
    id: 'pk-chicken-boti', name: 'Grilled chicken cubes (chicken boti)', short: 'Chicken boti', ur: 'چکن بوٹی', roman: 'chicken boti',
    aliases: ['chicken boti', 'boti', 'chicken botti', 'chikan boti', 'murgh boti', 'tikka boti', 'chicken tikka boti', 'boti kabab', 'boti kebab', 'bbq boti', 'grilled boti', 'boneless tikka', 'chicken cubes', 'brocheta de pollo', 'pincho de pollo', 'dados de pollo', 'broqueta de pollastre'],
    group: 'grill-kebab', state: 'grilled, no cream, as served',
    recipe: {
      lines: li([['breast', 500, 'chicken breast'], ['thigh', 500, 'boneless chicken thigh'], ['yogurt', 80, 'yogurt'], ['oil', 35, 'oil, 2½ tbsp, marinade and brushing'], ['ginger', 15, 'ginger'], ['garlic', 15, 'garlic'], ['lemon', 30, 'lemon juice'], ['chilli', 4, 'red chilli powder'], ['coriander', 4, 'coriander powder'], ['cumin', 4, 'cumin and garam masala'], ['turmeric', 1, 'turmeric'], ['salt', 10, 'salt']]),
      cookedG: 880, addedFatG: 35,
      refs: [['Cup of Yum, Chicken tikka boti', 'https://cupofyum.com/recipes/easy-chicken-tikka-boti-recipe'], ['Cup of Yum, Chicken boti kabab', 'https://cupofyum.com/recipes/easy-chicken-boti-kabab-recipe-juicy-and-tender'], ['Olive magazine, Bundoo Khan-style chicken boti tikka', 'https://olivemagazine.com/recipes/family/bundoo-khan-style-chicken-boti-tikka']],
      why: 'Oil for 1 kg of raw chicken in the three pages: about 30, 45 and 80 g; 35 g here. Chicken weight after the grill from USDA protein, raw against roasted: 759 g from 1 kg; the marinade dries to about 120 g. For 113 g of raw chicken Cup of Yum gives 171 kcal (tikka boti), ours 187; for 125 g with more oil 261 (boti kabab), ours 206.',
    },
    servings: [['plate-6', '1 plate (6 boti)', 180, 'ایک پلیٹ'], ['piece', '1 boti', 30, 'ایک بوٹی']], servingNote: 'boti weight assumed (30 g cooked), as our malai boti.',
    tags: ['pakistani', 'meal-prep'], slots: meal, halal: meatHalal,
    note: 'Without chutney, raita or naan.',
  },
  {
    id: 'pk-chana-chawal', name: 'Chickpea curry with rice (chana chawal, home plate)', short: 'Chana chawal', ur: 'چنا چاول', roman: 'chana chawal',
    aliases: ['chana chawal', 'channa chawal', 'chanay chawal', 'chana rice', 'cholay chawal', 'chole chawal', 'choley chawal', 'chana masala with rice', 'chickpea curry with rice', 'chickpeas and rice', 'garbanzos con arroz', 'curry de garbanzos con arroz', 'cigrons amb arròs'],
    group: 'rice-dish', state: 'plain boiled rice with home chickpea curry, 2 : 1 by katori',
    recipe: {
      lines: li([['rice', 241, 'boiled rice (makes 268 g of our wetter plain basmati)'], ['chickpeas', 90.7, 'chickpeas, boiled'], ['oil', 11.1, 'oil'], ['tomato', 35, 'tomato'], ['onion', 20.3, 'onion'], ['potato', 12.9, 'potato'], ['garlic', 2.8, 'garlic'], ['ginger', 1.8, 'ginger'], ['greenChilli', 1.8, 'green chilli'], ['lemon', 0.9, 'lemon juice'], ['cumin', 0.8, 'cumin'], ['coriander', 0.7, 'coriander powder'], ['chilli', 0.3, 'red chilli powder'], ['turmeric', 0.2, 'turmeric'], ['salt', 1.7, 'salt']]),
      cookedG: 468, addedFatG: 11.1,
      refs: [['Tea for Turmeric, Chana masala (as quoted in our cholay recipe, R-pk-cholay-home)', 'https://www.teaforturmeric.com/chana-masala/'], ["Swasthi's Recipes, Chana masala", 'https://www.indianhealthyrecipes.com/chana-masala/'], ['Healthify, Chole chawal', 'https://www.healthifyme.com/web/nutrifacts/chole-chawal-9377affd34']],
      why: 'One home plate: 2 katori of our plain rice (268 g) and 1 katori of our home cholay (200 g), the same split as our daal chawal; the two records add up to 592 kcal, this plate has 599. Healthify gives 335 kcal for 300 g with equal katoris: 112 per 100 g, ours 128.',
    },
    servings: [['plate', '1 plate (home), assumed 2 katori rice + 1 katori cholay', 468, 'ایک پلیٹ'], ['half-plate', '½ plate, assumed', 234, 'آدھی پلیٹ'], ...katori(156, 121, 281, 11.7)],
    servingNote: 'katori at 0.78 g/ml, as our daal chawal.',
    tags: vegan, slots: meal, halal: 'halal',
  },
  {
    id: 'pk-bhunay-chanay', name: 'Roasted chickpeas (bhunay chanay)', short: 'Bhunay chanay', ur: 'بھنے ہوئے چنے', roman: 'bhunay chanay',
    aliases: ['bhunay chanay', 'bhune chane', 'bhuna chana', 'bhunay hue chanay', 'bhuna channa', 'bhunna chana', 'roasted chana', 'roasted gram', 'roasted chickpeas', 'crunchy chickpeas', 'garbanzos tostados', 'garbanzo tostado', 'cigrons torrats', 'leblebi', 'chana snack'],
    group: 'nuts-seeds', state: 'dry-roasted, salted, as sold',
    label: { code: '8414807515193', name: 'Consum Garbanzos tostados', read: '2026-12-25', per100: { kcal: 370, protein: 22, carbs: 51, fat: 5.6, fiber: 14, sugars: 3.3, satFat: 0.8, salt: 1.4 } },
    servings: [['handful', '1 handful', 30, 'ایک مٹھی'], ['two-handfuls', '2 handfuls', 60, 'دو مٹھی']],
    servingNote: '30 g is the label portion of a packed Indian roasted chana (Jabsons).',
    tags: [...vegan, 'packaged'], slots: ['snacks', 'evening'], halal: 'halal',
    note: 'A Spanish shop packet of whole roasted chickpeas; 50 analysed samples of the Turkish kind (leblebi) are close: about 19 to 24 g protein and 5.3 to 8 g fat. Chickpeas roasted at home with oil have more kcal.',
  },
  {
    id: 'pk-banana-shake', name: 'Banana milkshake, home-made (banana shake)', short: 'Banana shake', ur: 'بنانا شیک', roman: 'banana shake',
    aliases: ['banana shake', 'banana milkshake', 'banana milk shake', 'banana sheikh', 'kela shake', 'kele ka shake', 'kelay ka shake', 'kelay ka milkshake', 'banana with milk', 'milkshake', 'batido de plátano', 'batido de platano', 'batido de banana', 'batut de plàtan'],
    group: 'drink-milk', state: 'blended whole milk, banana and sugar, no ice cream',
    recipe: {
      lines: li([['milk', 488, 'whole milk, 2 cups'], ['banana', 236, 'banana, 2 medium'], ['sugar', 25, 'sugar, 2 tbsp']]),
      cookedG: 749, addedFatG: 0,
      refs: [['Fast Food Recipe List, Banana shake', 'https://fastfood4all.blogspot.com/2011/04/banana-shake-recipe.html'], ["Swasthi's Recipes, Banana milkshake", 'https://www.indianhealthyrecipes.com/banana-milkshake/'], ['Clearcals, Banana milkshake', 'https://clearcals.com/recipes/banana-milkshake']],
      why: 'The recipes use ½ to 1⅓ bananas for each cup of milk; 1 here. Clearcals gives 263 kcal for a 255 g glass with buffalo milk, ours 209 for 258 g with cow\'s milk; the 462 kcal of Swasthi include 24 cashews.',
    },
    servings: glass, servingNote: '1.03 g/ml, as our sweet lassi.',
    tags: veg, slots: ['breakfast', 'snacks', 'evening'], halal: 'halal',
    note: 'Without sugar: about 70 kcal per 100 g, 180 a glass. Cow\'s milk, no ice cream and no nuts.',
  },
  {
    id: 'pk-mango-lassi', name: 'Mango lassi, home-made (aam ki lassi)', short: 'Mango lassi', ur: 'مینگو لسی', roman: 'mango lassi',
    aliases: ['mango lassi', 'mango lasi', 'mango lassy', 'aam ki lassi', 'aam lassi', 'mango yogurt drink', 'lassi de mango', 'batido de mango', 'batido de mango y yogur', 'batut de mango'],
    group: 'drink-milk', state: 'blended mango, yogurt, milk, sugar and a little ice, as served',
    recipe: {
      lines: li([['mango', 250, 'ripe mango, in pieces'], ['yogurt', 250, 'whole-milk yogurt'], ['milk', 120, 'whole milk'], ['sugar', 37, 'sugar, 3 tbsp']]),
      cookedG: 707, addedFatG: 0,
      refs: [["Swasthi's Recipes, Mango lassi", 'https://www.indianhealthyrecipes.com/mango-lassi-recipe/'], ['Tea for Turmeric, Mango lassi', 'https://www.teaforturmeric.com/mango-lassi/'], ['Veg Recipes of India, Mango lassi', 'https://www.vegrecipesofindia.com/mango-lassi-recipe/']],
      why: 'Amounts between the three recipes, plus 50 g of melted ice. Per 100 g: Swasthi about 59 kcal, Tea for Turmeric about 62 (304 for 16 oz), Veg Recipes of India about 86 (259 for a third of about 900 g); ours 73.',
    },
    servings: glass, servingNote: '1.03 g/ml, as our sweet lassi.',
    tags: veg, slots: ['snacks', 'lunch', 'evening'], halal: 'halal',
    note: 'Restaurant and bottled mango lassi is often sweeter.',
  },
  {
    id: 'pk-namkeen-lassi', name: 'Salted yogurt drink (namkeen lassi)', short: 'Namkeen lassi', ur: 'نمکین لسی', roman: 'namkeen lassi',
    aliases: ['namkeen lassi', 'namkin lassi', 'lassi namkeen', 'salty lassi', 'salted lassi', 'salt lassi', 'plain lassi', 'lassi no sugar', 'dahi ki namkeen lassi', 'chaas', 'chaach', 'chach', 'zeera lassi', 'lassi salado', 'lassi salada', 'lassi salat'],
    group: 'drink-milk', state: 'blended whole-milk yogurt, water, salt and cumin, as served',
    recipe: {
      lines: li([['yogurt', 490, 'whole-milk yogurt, 2 cups'], ['salt', 4.5, 'salt, ¾ tsp'], ['cumin', 1, 'roasted cumin, ½ tsp']]),
      cookedG: 855, addedFatG: 0,
      refs: [['I Knead to Eat, Salted lassi', 'https://ikneadtoeat.com/?p=16042'], ["Swasthi's Recipes, Lassi", 'https://www.indianhealthyrecipes.com/lassi-recipe/'], ['Food Fusion, Lassi 4 ways', 'https://foodfusion.com/recipe/lassi-4-ways/'], ['Clearcals, Namkeen lassi', 'https://clearcals.com/recipes/namkeen-lassi/']],
      why: 'Water and melted ice 360 g for 2 cups of yogurt; the first recipe has 1½ cups of water and ½ cup of ice, the others from ¼ to 1 cup of water for each cup of yogurt. Half the pot: I Knead to Eat 149 kcal, ours 152. Clearcals, with less water: 48 kcal per 100 g, ours 35.',
    },
    servings: glass, servingNote: '1.03 g/ml, as our sweet lassi.',
    tags: veg, slots: ['lunch', 'dinner', 'snacks'], halal: 'halal',
    note: 'Very thin lassi (chaas), about 1 part yogurt to 3 parts water, has less than half the kcal.',
  },
  {
    id: 'pk-isabgol', name: 'Psyllium husk (isabgol)', short: 'Isabgol', ur: 'اسپغول کا چھلکا', roman: 'ispaghol',
    aliases: ['isabgol', 'ispaghol', 'ispaghula', 'ispagol', 'isapgol', 'isabgul', 'ispaghol ka chilka', 'ispaghol chilka', 'sat isabgol', 'psyllium', 'psyllium husk', 'psyllium husks', 'psylium', 'fibre husk', 'psilio', 'cáscara de psyllium', 'cáscara de psilio', 'plantago ovata', 'closca de psyllium'],
    group: 'condiment', state: 'dry whole husk, no sugar added',
    label: { code: '24025881', name: 'GutBio Psyllium Husk (Aldi)', read: '2026-12-25', per100: { kcal: 190, protein: 1, carbs: 2.2, fat: 0.2, fiber: 88, sugars: 0.1, satFat: 0.1, salt: 0.3 } },
    servings: [['tsp', '1 heaped teaspoon', 2.1, 'ایک چائے کا چمچ'], ['tbsp', '1 tablespoon', 5, 'بڑا چمچ']],
    servingNote: 'packets of whole husk give 5 g for 1 tablespoon (Organic India, Yerba Prima) and 4.2 g for 2 heaped teaspoons (Sprouts); a level teaspoon is about 1.7 g.',
    tags: [...vegan, 'packaged'], slots: ['breakfast', 'evening'], halal: ['halal', 'Plain husk of a plant seed. Flavoured or capsule products need a label check.'],
    note: 'A plant fibre that you stir into a full glass of water and drink at once. Almost all of it is fibre: 88 g per 100 g, with only 2 g of other carbs. The 190 kcal are from the table on the back of the packet, which counts fibre at 2 kcal per g as our other European labels do; the 511 kcal printed on its front does not fit these numbers. American packets count the fibre inside the carbs.',
  },
];
