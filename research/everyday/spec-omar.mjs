// Fourth wave: foods the word audit still missed after version 6 (format: research/everyday/build.mjs).
export const meta = { owner: 'Omar Farooq', reviewer: 'omar', date: '2026-12-25' };

const R = '2026-12-25';
const f = (id, name, aliases, group, state, src, servings, halal, slots, extra = {}) => {
  const { tags = [], ...rest } = extra;
  return { id, name, aliases, group, state, ...src, servings, halal, slots, tags, ...rest };
};
const L = (code, name, per100) => ({ label: { code, name, read: R, per100 } });
const n = (kcal, protein, carbs, fat, fiber, sugars, satFat, salt) => ({ kcal, protein, carbs, fat, fiber, sugars, satFat, salt });
const rc = (lines, cookedG, addedFatG, refs, why) => ({ recipe: { lines, cookedG, addedFatG, refs, why } });

// USDA ids used in the recipes.
const I = {
  milk: 171265, sugar: 169655, almonds: 170567, pistachios: 170184, atta: 168893, cornstarch: 169698, ghee: 171314,
  thigh: 173627, coconutMilk: 170173, aubergine: 169228, beans: 169961, fishSauce: 174531, oil: 171411, onion: 170000, garlic: 169230,
  phyllo: 172791, feta: 173420, butter: 173430, sourCream: 2705614, egg: 171287, beef: 174030, bulgur: 170688, pine: 2346392,
  pita: 174915, romaine: 169247, tomato: 170457, cucumber: 168409, pepper: 170427, radish: 169276, scallion: 170005, parsley: 170416,
  mint: 173475, lemon: 167747, oliveOil: 171413, salt: 173468,
};
const li = (rows) => rows.map(([k, g, what, fix]) => (fix ? [I[k], g, what, fix] : [I[k], g, what]));
// Household measures (docs/NUTRITION.md 5.1): grams = ml x density.
const K = (d) => [
  ['katori', '1 katori (medium, 200 ml)', Math.round(200 * d), 'کٹوری'],
  ['katori-small', '1 small katori (155 ml)', Math.round(155 * d), 'چھوٹی کٹوری'],
  ['katori-large', '1 large katori (360 ml)', Math.round(360 * d), 'بڑی کٹوری'],
  ['tbsp', '1 tablespoon (chamach)', Math.round(15 * d * 10) / 10, 'بڑا چمچ'],
];

const CHEESE = ['check', 'Cheese can be made with animal rennet (cuajo) of unstated origin; ask, or look for cuajo microbiano.'];
const JELLY = ['check', 'Read the ingredients, not the name. "Gelatina" in the list is often from pigs, and the origin is rarely printed. "Carragenano" is a seaweed gum. The Hacendado strawberry pot has carragenano, but its red colour is carmine (carmín, E-120), which comes from an insect.'];
const sweet = ['snacks', 'evening'];
const meal = ['lunch', 'dinner'];
const veg = ['vegetarian'];
const vegan = ['vegetarian', 'vegan'];
const veggieEgg = ['vegetarian', 'contains-egg'];

export default [
  // ---------- Sweets ----------
  f('intl-jelly', 'Jelly dessert (gelatina)', ['jelly', 'jello', 'jell-o', 'gelatina', 'gelatina de fresa', 'gelatina de sabores', 'gelatine', 'gelatin', 'postre gelificado', 'gelatina de maduixa'], 'sweet-dessert', 'as sold, with sugar',
    L('8402001012587', 'Hacendado Postre gelificado sabor a fresa', n(64, 0, 15.8, 0, 0, 15.7, 0, 0.21)),
    [['pot', '1 pot (100 g)', 100], ['bowl', '1 large bowl', 200]], JELLY, sweet, { tags: ['international', 'packaged'], short: 'Jelly', note: 'Dia, Reina and Consum pots have 76 to 78 kcal; Hacendado jelly from a packet has 56.' }),
  f('intl-jelly-zero', 'Jelly dessert, sugar free (gelatina 0 %)', ['gelatina 0%', 'gelatina cero', 'gelatina sin azúcar', 'gelatina light', 'gelatina zero', 'sugar free jelly', 'diet jelly', 'zero jelly'], 'sweet-dessert', 'as sold, with sweeteners',
    L('7622201735036', 'Royal Gelatina 0% sabor tropical', n(10, 1.7, 0.7, 0, 0, 0, 0, 0.11)),
    [['pot', '1 pot (90 g)', 90], ['two', '2 pots', 180]], ['check', 'The Royal pot is set with gelatine of unstated origin, often from pigs. Some pots list carragenano, a seaweed gum, instead (seen on Hacendado and Carrefour ones). Red ones may have carmine (E-120), from an insect.'], sweet, { tags: ['international', 'packaged'], short: 'Jelly, sugar free', note: 'Sugar-free pots with seaweed gum have 1 to 9 kcal per 100 g.' }),
  // ---------- Dishes ----------
  f('intl-thai-curry-chicken', 'Thai chicken curry (coconut milk), no rice', ['thai curry', 'thai green curry', 'green curry', 'thai red curry', 'red curry', 'thai chicken curry', 'curry tailandés', 'curry thai', 'curry verde', 'curry rojo', 'curri tailandès'], 'curry-meat', 'cooked, as served, without rice',
    rc(li([['thigh', 420, 'boneless chicken thigh'], ['coconutMilk', 400, 'coconut milk, 1 tin', { fiber: 0 }], ['aubergine', 210, 'aubergine'], ['beans', 80, 'green beans'], ['onion', 40, 'curry paste, onion part'], ['garlic', 20, 'curry paste, garlic part'], ['fishSauce', 18, 'fish sauce, 1 tbsp'], ['sugar', 14, 'palm sugar, 1 tbsp'], ['oil', 14, 'oil, 1 tbsp'], ['salt', 3, 'curry paste, salt part']]), 1250, 14,
      [['Hot Thai Kitchen, Authentic Thai green curry chicken', 'https://hot-thai-kitchen.com/green-curry-new-2/'], ['RecipeTin Eats, Thai green curry', 'https://www.recipetineats.com/thai-green-curry/'], ['BBC Good Food, Thai green chicken curry', 'https://www.bbcgoodfood.com/recipes/thai-green-chicken-curry']],
      'Full-fat coconut milk, one tin for four people as in RecipeTin Eats (BBC Good Food makes it serve six, 275 kcal each); 200 g stock added and mostly boiled off. Red and green curry differ mainly in the chillies. Curry paste sold in Spain has 3 to 8 g salt per 100 g; the big Thai brands have 14 to 15 g, so theirs is saltier than this.'),
    [['portion', '1 portion (¼ of the pot)', 312], ['small', '1 small portion', 200], ...K(1)], ['check', 'Halal when you cook it with halal chicken. Restaurant chicken in Spain is rarely halal. It has fish sauce, and the curry paste often has shrimp (see your seafood setting).'], meal, { tags: ['international'], short: 'Thai chicken curry', servingNote: 'katori of curry taken as 1 g/ml.' }),
  f('intl-pasta-alfredo', 'Pasta Alfredo (cream and cheese sauce)', ['alfredo', 'pasta alfredo', 'fettuccine alfredo', 'fettuccini alfredo', 'alfredo pasta', 'white sauce pasta', 'creamy pasta', 'pasta con nata', 'pasta a la crema', 'pasta amb nata'], 'pasta-dish', 'as served',
    { usda: 2708855, grade: 'B', why: 'USDA survey average for pasta with cream sauce in a restaurant. The home recipe of RecipeTin Eats (butter, cream, parmesan) works out at about 224 kcal per 100 g.' },
    [['plate', '1 plate, assumed', 300], ['small', '1 small plate, assumed', 200]], ['check', 'Restaurants often add bacon or ham (panceta, jamón), which is pork; ask. The cheese can be made with animal rennet (cuajo) of unstated origin.'], meal, { tags: ['international', ...veg], short: 'Pasta Alfredo', note: 'A light white sauce made at home, with milk or cooking cream, has about 154 kcal per 100 g in the same survey.' }),
  f('med-borek', 'Börek with cheese', ['borek', 'börek', 'burek', 'cheese borek', 'su böregi', 'su boregi', 'turkish cheese pie', 'pastel turco de queso'], 'fastfood', 'baked',
    rc(li([['phyllo', 250, 'phyllo dough, 12 sheets'], ['feta', 300, 'feta'], ['sourCream', 200, 'sour cream'], ['egg', 167, '3 eggs and 1 yolk'], ['milk', 124, 'milk, 120 ml'], ['butter', 100, 'butter']]), 1000, 100,
      [['Nomad Paradise, Börek', 'https://nomadparadise.com/borek-recipe'], ["The Mediterranean Dish, Turkish börek", 'https://www.themediterraneandish.com/turkish-borek-spinach-and-cheese-pie/'], ['Give Recipe, Turkish börek with spinach and cheese', 'https://www.giverecipe.com/turkish-borek-cheese-herbs']],
      'The amounts of the first recipe, plain cheese; about an eighth of the weight bakes off (assumed). With spinach it is lighter.'),
    [['slice', '1 slice (⅛ of a tray)', 125], ['small', '1 small slice', 80]], CHEESE, ['breakfast', ...meal], { tags: ['mediterranean', ...veggieEgg], short: 'Börek' }),
  f('med-kibbeh', 'Kibbeh, fried (bulgur and beef)', ['kibbeh', 'kibbe', 'kibbi', 'kubbeh', 'kibe', 'quibbe', 'quibe', 'fried kibbeh'], 'snack-fried', 'fried',
    rc(li([['beef', 1000, 'lean minced beef, shell and filling'], ['bulgur', 300, 'fine bulgur, dry'], ['onion', 260, 'onions'], ['oil', 80, 'oil: 20 g for the filling, 60 g taken up in frying'], ['pine', 40, 'pine nuts'], ['salt', 14, 'salt']]), 1430, 80,
      [['The Mediterranean Dish, Kibbeh', 'https://www.themediterraneandish.com/kibbeh-recipe/'], ['Feel Good Foodie, Kibbeh balls', 'https://feelgoodfoodie.net/recipe/kibbeh/'], ['SBS Food, Stuffed lamb and bulgur balls (kibbeh)', 'https://www.sbs.com.au/food/recipe/stuffed-lamb-and-bulgur-balls-kibbeh/cwqjvb9vt'], ['Saveur, Kibbeh', 'https://www.saveur.com/article/Recipes/Fried-Stuffed--Ground-Bulgur-Meat-Balls/']],
      'Frying oil taken up is assumed at 4 g per 100 g. The Brazilian food table (TACO) gives 254 kcal, 14.9 g protein and 15.8 g fat for fried kibbeh.'),
    [['piece', '1 piece', 55], ['large', '1 large piece', 85], ['three', '3 pieces', 165]], ['check', 'Halal when the meat is from a halal butcher. Lebanese restaurants in Spain do not always use halal meat; ask.'], ['snacks', ...meal], { tags: ['mediterranean'], short: 'Kibbeh', servingNote: '55 g a piece is assumed; the SBS and Saveur recipes make pieces of 80 to 90 g.' }),
  f('med-fattoush', 'Fattoush (salad with fried pita)', ['fattoush', 'fatoush', 'fattouche', 'ensalada fattoush', 'lebanese salad', 'ensalada libanesa'], 'vegetable', 'dressed, as served',
    rc(li([['romaine', 400, 'romaine lettuce'], ['cucumber', 280, 'cucumber'], ['tomato', 250, 'tomatoes'], ['pita', 100, 'pita, fried or baked crisp'], ['oliveOil', 95, 'olive oil, bread and dressing'], ['scallion', 50, 'spring onions'], ['pepper', 40, 'green pepper'], ['lemon', 38, 'lemon juice'], ['parsley', 35, 'parsley'], ['radish', 22, 'radishes'], ['mint', 10, 'mint'], ['salt', 4, 'salt']]), 1295, 95,
      [['The Mediterranean Dish, Fattoush salad', 'https://www.themediterraneandish.com/fattoush-salad/'], ['Feel Good Foodie, Lebanese fattoush salad', 'https://feelgoodfoodie.net/recipe/lebanese-fattoush-salad/'], ['RecipeTin Eats, Lebanese fattoush', 'https://www.recipetineats.com/lebanese-fattoush-salad/']],
      'For 6 people, 219 kcal a bowl with all the oil counted; the RecipeTin Eats amounts, for 5 to 6 people, give about 218. More than half of the energy is the olive oil.'),
    [['bowl', '1 bowl (⅙ of the recipe)', 215], ['side', '1 side salad', 120]], 'halal', meal, { tags: ['mediterranean', ...vegan], short: 'Fattoush' }),
];
