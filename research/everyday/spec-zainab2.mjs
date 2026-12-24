// Second wave: Pakistani dishes, breads and sweets (format: research/everyday/build.mjs; list: team/briefs/s4-wave2.md).
export const meta = { owner: 'Zainab Rauf', reviewer: 'zainab', date: '2026-12-24' };

// Household measures (docs/NUTRITION.md §5.1): grams = ml x density.
const K = (d) => [
  ['katori', '1 katori (medium, 200 ml)', Math.round(200 * d), 'کٹوری'],
  ['katori-small', '1 small katori (155 ml)', Math.round(155 * d), 'چھوٹی کٹوری'],
  ['katori-large', '1 large katori (360 ml)', Math.round(360 * d), 'بڑی کٹوری'],
  ['tbsp', '1 tablespoon (chamach)', Math.round(15 * d * 10) / 10, 'بڑا چمچ'],
];
const piece = (label, g, ur) => [['piece', label, g, ur]];
const glass = [['glass', '1 glass (250 ml)', 250, 'ایک گلاس'], ['glass-large', '1 large glass (350 ml)', 350, 'بڑا گلاس']];
const GRAVY = 'katori of curry taken as 1 g/ml.';
const HALAL_MEAT = ['halal', 'Assumes halal meat (from a halal butcher in Spain).'];
const CHEESE = ['check', 'Cheese can be made with animal rennet (cuajo) of unstated origin, and restaurants in Spain rarely say. A cheese marked "cuajo microbiano" avoids the question.'];
const SOY = 'Uses soy sauce: a brewed one can contain a trace of alcohol from fermentation; one with a halal seal is fine.';
const PK = ['pakistani'];
const VEG = ['pakistani', 'vegetarian'];
const VGN = ['pakistani', 'vegetarian', 'vegan'];
const MAIN = ['lunch', 'dinner'];
const SNACK = ['evening', 'snacks'];

// USDA ids used in the recipes.
const F = {
  oil: 171411, ghee: 171314, butter: 173430, onion: 170000, springOnion: 170005, tomato: 170457, potato: 170026,
  spinach: 168462, peas: 170419, carrot: 170393, cauliflower: 169986, capsicum: 170427, garlic: 169230,
  ginger: 169231, coriander: 169997, lemon: 167747, sugar: 169655, maida: 169761, atta: 168893, suji: 168933,
  cornmeal: 169750, besan: 174288, rice: 169756, bread: 174924, urad: 174259, chanaDry: 173756, yeast: 175043,
  thigh: 173627, breast: 171077, mince: 171796, beef: 171206, lamb: 172481, egg: 171287, yogurt: 171284,
  milk: 171265, cream: 170859, condensed: 171275, paneer: 172224, mozzarella: 170845, cornstarch: 169698,
  almonds: 170567, banana: 173944, apple: 171689, mango: 169910, pomegranate: 169134, corn: 169216,
  soy: 174278, vinegar: 172237, ketchup: 168556, mayo: 171009, sesame: 170150, salt: 173468, cumin: 170923,
  corianderSeed: 170922, turmeric: 172231, chilliPowder: 170932, pepper: 170931,
};
// Paneer is unsalted (22 mg sodium per 100 g on the pk-paneer label); the USDA stand-in is a salted cheese.
const PANEER = { sodium: 22 };
const L = (rows) => rows.map(([k, g, what, fix]) => [F[k], g, what, ...(fix ? [fix] : [])]);
const spices = (salt, chilli = 4) => [
  ['salt', salt, 'salt'], ['chilliPowder', chilli, 'red chilli powder'], ['turmeric', 2, 'turmeric'],
  ['corianderSeed', 4, 'coriander powder'], ['cumin', 3, 'cumin and garam masala'],
];
const rc = (lines, cookedG, addedFatG, refs, why) => ({ lines: L(lines), cookedG, addedFatG, refs, why });

// Published recipes, opened 2026-12-24.
const ff = (title, slug) => [`Food Fusion, ${title}`, `https://www.foodfusion.com/recipe/${slug}/`];
const sw = (title, slug) => [`Swasthi's Recipes, ${title}`, `https://www.indianhealthyrecipes.com/${slug}/`];
const tft = (title, slug) => [`Tea for Turmeric, ${title}`, `https://www.teaforturmeric.com/${slug}/`];
const vr = (title, slug) => [`Veg Recipes of India, ${title}`, `https://www.vegrecipesofindia.com/${slug}/`];
const fc = (title, slug) => [`Fatima Cooks, ${title}`, `https://fatimacooks.net/${slug}/`];
const ik = (title, slug) => [`I Knead to Eat, ${title}`, `https://ikneadtoeat.com/${slug}/`];

const dish = (o) => ({ state: 'cooked, as served', servings: K(1), servingNote: GRAVY, slots: MAIN, ...o });
const meat = (o) => dish({ group: 'curry-meat', state: 'cooked, as served with gravy, edible portion (bones removed)', tags: PK, halal: HALAL_MEAT, ...o });
const sabzi = (o) => dish({ group: 'curry-veg', servings: K(0.7), servingNote: 'katori of dry sabzi taken as 0.7 g/ml, as the bhindi record.', tags: VGN, ...o });
const bread = (o) => ({ group: 'bread', tags: VEG, slots: ['breakfast', 'lunch', 'dinner'], ...o });
const sweet = (o) => ({ group: 'sweet-dessert', state: 'as served', tags: VEG, slots: ['evening', 'snacks', 'dinner'], ...o });

export default [
  // ---- Rice and meat ----
  meat({
    id: 'pk-beef-biryani', name: 'Beef biryani', ur: 'بیف بریانی', roman: 'beef biryani', group: 'rice-dish',
    aliases: ['beef biryani', 'bade ka biryani', 'gosht biryani', 'mutton biryani', 'bakray ki biryani', 'biryani de ternera', 'arroz biryani con ternera'],
    state: 'cooked, as served (boneless meat and rice)', servings: K(0.78), servingNote: 'katori of biryani about 0.78 g/ml, as the chicken biryani record; a full plate is about 2 large katoris.',
    recipe: rc([['rice', 500, 'basmati rice, dry'], ['beef', 550, 'boneless beef'], ['onion', 200, 'onion'], ['tomato', 200, 'tomato'], ['yogurt', 130, 'dahi'], ['ginger', 30, 'ginger garlic'], ['oil', 110, 'oil, half a cup'], ...spices(18, 8)], 2100, 110,
      [ff('Beef biryani', 'beef-biryani'), ik('Easy Pakistani beef biryani', 'easy-pakistani-beef-biryani-recipe')], 'Oil half a cup for 500 g rice (Food Fusion three quarters of a cup, I Knead to Eat 5 tbsp plus ghee). Mutton biryani made the same way is within the same range, so it shares this entry.'),
  }),
  meat({
    id: 'pk-daal-gosht', name: 'Daal gosht (beef and chana daal)', short: 'Daal gosht', ur: 'دال گوشت', roman: 'daal gosht',
    aliases: ['daal gosht', 'dal gosht', 'chana daal gosht', 'gosht daal', 'lentils with beef', 'ternera con lentejas amarillas'],
    recipe: rc([['beef', 500, 'boneless beef'], ['chanaDry', 220, 'chana daal, dry'], ['onion', 250, 'onion'], ['tomato', 200, 'tomato'], ['ginger', 30, 'ginger garlic'], ['oil', 110, 'oil, half a cup'], ...spices(14, 6)], 1800, 110,
      [fc('Dal gosht', 'dal-gosht-meat-lentils'), ['The Recipes PK, Chanay ki dal gosht', 'https://therecipespk.com/chanay-ki-dal-gosht']], 'Half a cup of oil in both references.'),
  }),
  meat({
    id: 'pk-palak-gosht', name: 'Palak gosht (mutton and spinach)', short: 'Palak gosht', ur: 'پالک گوشت', roman: 'palak gosht',
    aliases: ['palak gosht', 'saag gosht', 'mutton spinach curry', 'cordero con espinacas'],
    recipe: rc([['lamb', 500, 'mutton, boneless weight'], ['spinach', 500, 'spinach'], ['onion', 200, 'onion'], ['tomato', 200, 'tomato'], ['yogurt', 40, 'dahi'], ['ginger', 30, 'ginger garlic'], ['oil', 75, 'oil, 5 tbsp'], ...spices(10, 6)], 1100, 75,
      [ff('Palak gosht', 'palak-gosht'), ['Sanjeev Kapoor, Palak gosht', 'https://www.sanjeevkapoor.com/Recipe/Palak-Gosht.html']], 'Oil is between Sanjeev Kapoor (3 tbsp) and Food Fusion (half a cup).'),
  }),
  meat({
    id: 'pk-chicken-tikka-masala', name: 'Chicken tikka masala', ur: 'چکن تکہ مصالحہ', roman: 'chicken tikka masala', short: 'Tikka masala',
    aliases: ['chicken tikka masala', 'tikka masala', 'pollo tikka masala', 'murgh tikka masala'],
    recipe: rc([['thigh', 700, 'boneless chicken'], ['yogurt', 100, 'dahi'], ['oil', 55, 'oil, 4 tbsp'], ['onion', 170, 'onion'], ['tomato', 400, 'tomato'], ['cream', 90, 'cream, 6 tbsp'], ['ginger', 30, 'ginger garlic'], ...spices(10, 6)], 1200, 55,
      [ff('Chicken tikka masala', 'chicken-tikka-masala'), sw('Chicken tikka masala', 'chicken-tikka-masala')], 'Cream is between a splash (Food Fusion) and 11 tbsp (Swasthi); restaurant plates use more.'),
  }),
  meat({
    id: 'pk-chicken-manchurian', name: 'Chicken manchurian', short: 'Manchurian', ur: 'چکن منچورین', roman: 'chicken manchurian',
    halal: ['check', `Assumes halal meat. ${SOY}`],
    aliases: ['chicken manchurian', 'manchurian', 'murgh manchurian', 'pollo manchurian'],
    recipe: rc([['breast', 500, 'boneless chicken'], ['egg', 50, 'egg'], ['cornstarch', 45, 'cornflour'], ['oil', 80, 'oil: absorbed in frying plus 3 tbsp'], ['ketchup', 120, 'tomato ketchup'], ['soy', 30, 'soy sauce'], ['vinegar', 30, 'vinegar'], ['sugar', 6, 'sugar'], ['capsicum', 60, 'capsicum'], ['carrot', 40, 'carrot'], ['onion', 50, 'onion'], ['garlic', 25, 'garlic'], ['salt', 6, 'salt']], 900, 80,
      [ff('Chicken manchurian', 'chicken-manchurian'), tft('Chicken manchurian', 'chicken-manchurian')], 'Oil uptake of the fried chicken assumed at 40 g.'),
  }),
  meat({
    id: 'pk-chicken-corn-soup', name: 'Chicken corn soup', ur: 'چکن کارن سوپ', roman: 'chicken corn soup', group: 'soup',
    halal: ['check', `Assumes halal meat. ${SOY}`],
    aliases: ['chicken corn soup', 'corn soup', 'sweet corn soup', 'sopa de pollo y maíz'],
    state: 'cooked, as served', servings: [['bowl', '1 bowl (250 ml)', 250, 'ایک پیالہ'], ...K(1)], servingNote: 'soup taken as 1 g/ml; the bowl is the 250 ml of the packet soups.',
    recipe: rc([['breast', 300, 'chicken'], ['corn', 250, 'sweet corn'], ['cornstarch', 35, 'cornflour'], ['egg', 100, '2 eggs'], ['soy', 25, 'soy sauce'], ['salt', 10, 'salt'], ['pepper', 3, 'pepper']], 1800, 0,
      [ff('Chicken corn soup', 'chicken-corn-soup'), ['The Spice Mess, Chicken corn soup', 'https://thespicemess.com/chicken-corn-soup/']], 'No oil; the water boils down to about 1.8 litres.'),
  }),
  {
    id: 'pk-egg-fried-rice', name: 'Egg fried rice (desi Chinese)', short: 'Egg fried rice', ur: 'انڈا فرائیڈ رائس', roman: 'egg fried rice', halal: ['check', SOY],
    aliases: ['egg fried rice', 'anda fried rice', 'ande wale chawal', 'arroz frito con huevo'],
    group: 'rice-dish', state: 'cooked, as served', servings: K(0.78), servingNote: 'katori of fried rice about 0.78 g/ml, as the chicken biryani record.',
    tags: [...VEG, 'contains-egg'], slots: MAIN,
    recipe: rc([['rice', 300, 'rice, dry'], ['egg', 150, '3 eggs'], ['oil', 50, 'oil'], ['carrot', 70, 'carrot'], ['capsicum', 70, 'capsicum'], ['springOnion', 50, 'spring onion'], ['soy', 25, 'soy sauce'], ['vinegar', 10, 'vinegar'], ['salt', 6, 'salt']], 1200, 50,
      [sw('Egg fried rice', 'egg-fried-rice'), ['Cookpad, Egg fried rice', 'https://cookpad.com/eng/recipes/14799017']], 'Oil 50 g for 300 g rice (Swasthi 2 tbsp for 190 g, the Cookpad recipe half a cup for 500 g).'),
  },

  // ---- Sabzi and legumes ----
  sabzi({
    id: 'pk-mix-sabzi', name: 'Mixed sabzi (mixed vegetables)', short: 'Mixed sabzi', ur: 'مکس سبزی', roman: 'mix sabzi',
    aliases: ['mix sabzi', 'mixed sabzi', 'mix sabji', 'mixed vegetable curry', 'menestra de verduras al curry'],
    recipe: rc([['potato', 300, 'potato'], ['cauliflower', 250, 'cauliflower'], ['carrot', 150, 'carrot'], ['peas', 100, 'peas'], ['capsicum', 60, 'capsicum'], ['onion', 150, 'onion'], ['tomato', 200, 'tomato'], ['oil', 60, 'oil, 4 tbsp'], ...spices(9)], 1000, 60,
      [fc('Mixed sabzi', 'mixed-sabzi-recipe-mix-vegetable-curry'), ik('Pakistani mixed sabzi', 'pakistani-mixed-sabzi-recipe')], 'Oil between the two (2 tbsp and half a cup).'),
  }),
  dish({
    id: 'pk-kala-chana', name: 'Kala chana salan (black chickpea curry)', short: 'Kala chana', ur: 'کالے چنے کا سالن', roman: 'kalay chanay ka salan',
    aliases: ['kala chana', 'kalay chanay', 'kaale chane', 'kala channa', 'black chickpea curry', 'garbanzos negros'],
    group: 'daal-legume', tags: VGN,
    recipe: rc([['chanaDry', 250, 'black chickpeas, dry (USDA chickpeas stand in)'], ['onion', 170, 'onion'], ['tomato', 250, 'tomato'], ['ginger', 15, 'ginger garlic'], ['oil', 55, 'oil, 4 tbsp'], ...spices(10, 6)], 1100, 55,
      [ff('Kalay chanay ka salan', 'kalay-chanay-ka-salan'), sw('Kala chana curry', 'kala-chana')], 'Soupy salan; oil between Swasthi (3 tbsp) and Food Fusion (about 7 tbsp).'),
  }),
  sabzi({
    id: 'pk-aloo-bhujia', name: 'Aloo ki bhujia (potato)', short: 'Aloo bhujia', ur: 'آلو کی بھجیا', roman: 'aloo ki bhujia',
    aliases: ['aloo ki bhujia', 'aloo bhujia', 'alu bhujia', 'potato bhujia', 'patatas especiadas'],
    recipe: rc([['potato', 600, 'potato'], ['tomato', 200, 'tomato'], ['oil', 60, 'oil, 4 tbsp'], ...spices(8)], 650, 60,
      [fc('Aloo ki bhujia', 'aloo-ki-bhujia-with-tomatoes'), ['The Spice Mess, Aloo ki bhujia', 'https://thespicemess.com/aloo-ki-bhujia/']], 'Home potato bhujia, not the fried sev snack of the same name; oil 4 tbsp for 600 g potato.'),
  }),
  dish({
    id: 'pk-matar-paneer', name: 'Matar paneer', ur: 'مٹر پنیر', roman: 'matar paneer',
    aliases: ['matar paneer', 'mutter paneer', 'matar panir', 'peas and paneer curry', 'guisantes con queso paneer'],
    group: 'curry-veg', tags: VEG,
    recipe: rc([['paneer', 250, 'paneer (USDA queso blanco stands in)', PANEER], ['peas', 160, 'peas'], ['tomato', 340, 'tomato'], ['onion', 120, 'onion'], ['oil', 45, 'oil or ghee, 3 tbsp'], ['cream', 40, 'cream'], ['ginger', 10, 'ginger garlic'], ...spices(7)], 1100, 45,
      [sw('Matar paneer', 'matar-paneer-mutter-masala'), tft('Matar paneer', 'matar-paneer')], 'Fat 3 tbsp: between the two references.'),
  }),

  // ---- Snacks and street food ----
  {
    id: 'pk-keema-samosa', name: 'Samosa, keema (beef mince)', short: 'Keema samosa', ur: 'قیمہ سموسہ', roman: 'qeema samosa',
    aliases: ['keema samosa', 'qeema samosa', 'kheema samosa', 'meat samosa', 'beef samosa', 'samosa de carne'],
    group: 'snack-fried', state: 'deep-fried, as served', tags: PK, slots: SNACK, halal: HALAL_MEAT,
    servings: piece('1 samosa (thin pastry, small)', 35, 'ایک سموسہ'), servingNote: 'recipe of 16 samosas.',
    recipe: rc([['mince', 250, 'beef mince'], ['onion', 200, 'onion'], ['maida', 146, 'samosa patti and sealing paste, as flour'], ['oil', 80, 'oil: 1.5 tbsp in the filling and about 4 g absorbed per samosa'], ['salt', 6, 'salt'], ['chilliPowder', 5, 'spices']], 560, 80,
      [ff('Qeema samosa', 'qeema-samosa'), ['Whisk Affair, Mutton keema samosa', 'https://www.whiskaffair.com/mutton-keema-samosa-recipe/']], 'Thin patti samosa; frying oil uptake assumed.'),
  },
  {
    id: 'pk-chicken-samosa', name: 'Samosa, chicken', short: 'Chicken samosa', ur: 'چکن سموسہ', roman: 'chicken samosa',
    aliases: ['chicken samosa', 'chiken samosa', 'murgh samosa', 'samosa de pollo'],
    group: 'snack-fried', state: 'deep-fried, as served', tags: PK, slots: SNACK, halal: HALAL_MEAT,
    servings: piece('1 samosa (thin pastry)', 40, 'ایک سموسہ'), servingNote: 'recipe of 13 samosas.',
    recipe: rc([['breast', 330, 'chicken (250 g once boiled)'], ['onion', 110, 'onion'], ['springOnion', 40, 'spring onion and coriander'], ['maida', 140, 'samosa sheets and sealing paste, as flour'], ['oil', 80, 'oil: 2 tbsp in the filling and about 4 g absorbed per samosa'], ['salt', 6, 'salt'], ['chilliPowder', 5, 'spices']], 520, 80,
      [ff('Chicken samosa', 'chicken-samosa'), ['Whisk Affair, Chicken cheese samosa', 'https://www.whiskaffair.com/chicken-cheese-samosa/']], 'Thin sheet samosa without cheese; frying oil uptake assumed.'),
  },
  {
    id: 'pk-anda-shami-burger', name: 'Anda shami burger', ur: 'انڈا شامی برگر', roman: 'anda shami burger',
    aliases: ['anda shami burger', 'shami burger', 'anda burger', 'ande wala shami burger', 'hamburguesa de shami con huevo'],
    group: 'fastfood', state: 'as served: bun, shami patty, fried egg, sauces', tags: [...PK, 'contains-egg'], slots: ['lunch', 'dinner', 'evening'],
    halal: ['check', 'Assumes halal meat. Soft buns in Spain usually list E-471 or E-472e, which can be made from animal fat; read the label.'],
    servings: piece('1 burger', 215, 'ایک برگر'), servingNote: 'one bun, one shami, one egg.',
    recipe: rc([['bread', 60, 'soft bun'], ['mince', 25, 'beef in the shami'], ['chanaDry', 10, 'chana daal in the shami'], ['egg', 55, '1 egg, fried'], ['oil', 8, 'frying oil'], ['mayo', 8, 'mayonnaise'], ['ketchup', 8, 'ketchup'], ['onion', 20, 'onion and salad'], ['yogurt', 10, 'chutney'], ['salt', 2, 'salt']], 215, 8,
      [ff('Shami tikki bun kabab', 'shami-tikki-bun-kabab-with-chatkhara-chutney'), ['SBS Food, Bun kabab', 'https://www.sbs.com.au/food/recipe/bun-kabab/zz6vvnlow']], 'One whole egg and a spoon of mayonnaise, as sold at burger stalls; this is heavier than the daal bun kebab.'),
  },
  {
    id: 'pk-aloo-tikki', name: 'Aloo tikki', ur: 'آلو ٹکی', roman: 'aloo tikki',
    aliases: ['aloo tikki', 'alu tikki', 'aloo ki tikki', 'potato cutlet', 'potato patty', 'tortita de patata'],
    group: 'snack-fried', state: 'shallow-fried, as served', tags: [...VEG, 'contains-egg'], slots: SNACK,
    servings: piece('1 tikki', 90, 'ایک ٹکی'), servingNote: 'recipe of 6 tikkis.',
    recipe: rc([['potato', 550, 'boiled potato'], ['onion', 40, 'onion'], ['cornstarch', 15, 'cornflour'], ['egg', 50, 'egg to coat'], ['oil', 45, 'oil absorbed'], ['salt', 6, 'salt'], ['chilliPowder', 3, 'spices']], 550, 45,
      [sw('Aloo tikki', 'aloo-tikki-recipe'), fc('Pakistani aloo tikki', 'pakistani-aloo-tikki-kabab')], 'Pakistani style with an egg coating; oil uptake about 3 tbsp.'),
  },
  {
    id: 'pk-masala-dosa', name: 'Masala dosa', ur: 'مصالحہ ڈوسا', roman: 'masala dosa',
    aliases: ['masala dosa', 'dosa', 'dosai', 'dosa with potato filling', 'crepe india de patata'],
    group: 'fastfood', state: 'griddled, with potato filling', tags: VEG, slots: ['breakfast', 'lunch', 'dinner'],
    servings: [['piece', '1 masala dosa (home size)', 110, 'ایک ڈوسا'], ['piece-large', '1 restaurant dosa', 200, 'بڑا ڈوسا']], servingNote: 'recipe of 10 dosas; restaurant size assumed.',
    recipe: rc([['rice', 200, 'rice, soaked (dry weight)'], ['urad', 50, 'urad daal, dry'], ['chanaDry', 18, 'chana daal, dry'], ['potato', 500, 'potato filling'], ['onion', 100, 'onion'], ['oil', 30, 'oil in the filling'], ['butter', 40, 'butter on the griddle'], ['salt', 8, 'salt']], 1100, 62,
      [sw('Masala dosa', 'masala-dosa-recipe'), sw('Potato masala', 'potato-masala-aloo-masala')], 'About 4 g butter per dosa; restaurants often use more. USDA survey "dosa with filling" (2709129) is filled with pakora, so it was not used.'),
  },

  // ---- Breads ----
  bread({
    id: 'pk-garlic-naan', name: 'Garlic naan', ur: 'گارلک نان', roman: 'garlic naan', state: 'baked, brushed with butter',
    aliases: ['garlic naan', 'lehsan naan', 'garlic nan', 'butter garlic naan', 'naan de ajo'],
    servings: piece('1 naan', 100, 'ایک نان'), servingNote: 'piece weight close to the plain naan record (98 g).',
    recipe: rc([['maida', 250, 'maida'], ['yogurt', 100, 'dahi'], ['milk', 80, 'milk'], ['oil', 20, 'oil'], ['sugar', 8, 'sugar'], ['yeast', 3, 'yeast'], ['salt', 5, 'salt'], ['butter', 35, 'butter on top'], ['garlic', 15, 'garlic'], ['coriander', 8, 'coriander']], 480, 55,
      [sw('Naan and garlic naan', 'naan'), vr('Garlic naan', 'garlic-naan-recipe')], 'About 7 g butter per naan, as both references; restaurants can use more.'),
  }),
  bread({
    id: 'pk-cheese-naan', name: 'Cheese naan', ur: 'چیز نان', roman: 'cheese naan', state: 'baked, stuffed with cheese', halal: CHEESE,
    aliases: ['cheese naan', 'cheese nan', 'cheesy naan', 'naan de queso'],
    servings: piece('1 cheese naan', 125, 'ایک چیز نان'), servingNote: 'recipe of 6 naans.',
    recipe: rc([['maida', 300, 'maida'], ['atta', 80, 'atta'], ['yogurt', 100, 'dahi'], ['oil', 20, 'oil'], ['sugar', 8, 'sugar'], ['salt', 6, 'salt'], ['mozzarella', 150, 'cheese'], ['butter', 25, 'butter on top']], 740, 45,
      [ff('Cheese naan', 'cheese-naan'), vr('Cheese naan', 'cheese-naan-recipe')], '25 g cheese per naan (the references use 12 to 25 g or more); restaurant ones can be much cheesier.'),
  }),
  bread({
    id: 'pk-keema-naan', name: 'Keema naan', ur: 'قیمہ نان', roman: 'qeema naan', state: 'baked, stuffed with beef mince', tags: [...PK, 'contains-egg'], halal: HALAL_MEAT,
    aliases: ['keema naan', 'qeema naan', 'qeema wala naan', 'kheema naan', 'naan de carne'],
    servings: piece('1 keema naan', 135, 'ایک قیمہ نان'), servingNote: 'recipe of 6 naans.',
    recipe: rc([['maida', 280, 'maida'], ['mince', 300, 'beef mince'], ['onion', 100, 'onion'], ['yogurt', 60, 'dahi'], ['milk', 60, 'milk'], ['egg', 50, 'egg in the dough'], ['oil', 30, 'oil'], ['butter', 25, 'butter on top'], ['salt', 8, 'salt'], ['chilliPowder', 5, 'spices']], 800, 55,
      [ff('Homemade qeema naan', 'qeema-naan'), sw('Keema naan', 'keema-naan')], 'Filling and butter as in the two references.'),
  }),
  bread({
    id: 'pk-missi-roti', name: 'Missi roti', ur: 'مسی روٹی', roman: 'missi roti', state: 'griddled, with a little ghee',
    aliases: ['missi roti', 'missi', 'besani roti', 'chickpea flour roti'],
    servings: piece('1 missi roti', 65, 'ایک مسی روٹی'), servingNote: 'recipe of 6 rotis.',
    recipe: rc([['atta', 180, 'atta'], ['besan', 80, 'besan'], ['onion', 40, 'onion'], ['oil', 12, 'oil in the dough'], ['ghee', 15, 'ghee on top'], ['salt', 4, 'salt']], 400, 27,
      [vr('Missi roti', 'missi-roti-recipe'), ['Cook with Manali, Missi roti', 'https://www.cookwithmanali.com/missi-roti/']], 'Two parts atta to one part besan, with about half a teaspoon of ghee per roti.'),
  }),
  bread({
    id: 'pk-makai-roti', name: 'Makai ki roti (maize)', short: 'Makai roti', ur: 'مکئی کی روٹی', roman: 'makai ki roti', state: 'griddled, with ghee',
    aliases: ['makai roti', 'makai ki roti', 'makki ki roti', 'makki roti', 'maize roti', 'corn roti', 'torta de maíz'],
    servings: piece('1 makai roti', 100, 'ایک مکئی کی روٹی'), servingNote: 'recipe of 4 rotis.',
    recipe: rc([['cornmeal', 240, 'maize flour'], ['ghee', 30, 'ghee'], ['salt', 4, 'salt']], 400, 30,
      [vr('Makki ki roti', 'makki-di-roti-punjabi-makki-di-roti'), ['Spice Up The Curry, Makki ki roti', 'https://www.spiceupthecurry.com/makki-ki-roti-recipe/']], 'About half a tablespoon of ghee per roti; village style often adds more.'),
  }),

  // ---- Sweets and drinks ----
  sweet({
    id: 'pk-rasgulla', name: 'Rasgulla', ur: 'رس گلا', roman: 'ras gulla', aliases: ['rasgulla', 'rasgullay', 'ras gulla', 'rosogolla'],
    state: 'as sold in a tin, with the syrup inside it',
    servings: piece('1 rasgulla', 50, 'ایک رس گلا'), servingNote: 'one piece is 50 g on the Royal and Bikaji labels (OFF 8903363002327, 8906005502063).',
    label: { code: '8904063210029', name: 'Haldiram’s Rasgulla', read: '2026-12-24', per100: { kcal: 242, protein: 6, carbs: 50, fat: 2, fiber: 0.3, sugars: 44, satFat: 1 } },
    note: 'Six other tins have 242 to 313 kcal. Made of milk solids (chhena), sugar and a little flour.',
  }),
  sweet({
    id: 'pk-kalakand', name: 'Kalakand', ur: 'قلاقند', roman: 'kalakand', aliases: ['kalakand', 'qalaqand', 'kalaqand', 'milk cake'],
    servings: piece('1 piece', 31, 'ایک ٹکڑا'), servingNote: '500 g makes 16 pieces (Veg Recipes of India).',
    recipe: rc([['condensed', 400, 'condensed milk, 1 tin'], ['paneer', 250, 'paneer (USDA queso blanco stands in)', PANEER], ['almonds', 15, 'nuts']], 500, 0,
      [vr('Kalakand', 'kalakand-recipe'), sw('Kalakand with condensed milk', 'easy-kalakand-in-10-mins-with-condensed-milk')], 'The quick condensed-milk method that most homes use.'),
  }),
  sweet({
    id: 'pk-fruit-custard', name: 'Fruit custard', ur: 'فروٹ کسٹرڈ', roman: 'fruit custard',
    aliases: ['fruit custard', 'custard', 'fruit custerd', 'natillas con fruta'],
    servings: K(1), servingNote: 'katori of custard with fruit taken as 1 g/ml.',
    recipe: rc([['milk', 750, 'whole milk'], ['cornstarch', 27, 'custard powder (cornflour)'], ['sugar', 60, 'sugar'], ['apple', 150, 'apple'], ['banana', 150, 'banana'], ['mango', 100, 'mango'], ['pomegranate', 80, 'pomegranate']], 1250, 0,
      [sw('Fruit custard', 'fruit-custard-recipe'), ff('Fruit custard', 'fruit-custard')], 'Sugar as Swasthi (Food Fusion sweetens with stevia).'),
  }),
  {
    id: 'pk-sugarcane-juice', name: 'Sugarcane juice (ganne ka ras)', short: 'Ganne ka ras', ur: 'گنے کا رس', roman: 'ganne ka ras',
    aliases: ['ganne ka ras', 'ganne ka juice', 'sugarcane juice', 'ganna juice', 'zumo de caña', 'guarapo'],
    group: 'drink-other', state: 'fresh pressed, nothing added', tags: VGN, slots: ['snacks', 'evening'],
    servings: glass, servingNote: 'glass taken as 1 g/ml.',
    ifct: 'I002', note: 'The Indian food table, six regions. Bottled juices on Open Food Facts have 43 to 83 kcal per 100 ml.',
  },
  {
    id: 'pk-badam-milk', name: 'Badam milk (almond milk drink)', short: 'Badam milk', ur: 'بادام والا دودھ', roman: 'badam wala doodh',
    aliases: ['badam milk', 'badam doodh', 'badam wala doodh', 'leche con almendras'],
    group: 'drink-milk', state: 'as served, hot or cold', tags: VEG, slots: ['breakfast', 'evening', 'snacks'],
    servings: glass, servingNote: 'glass taken as 1 g/ml.',
    recipe: rc([['milk', 515, 'whole milk'], ['almonds', 30, 'almonds'], ['sugar', 30, 'sugar']], 560, 0,
      [sw('Badam milk', 'badam-milk'), vr('Badam milk', 'badam-milk-recipe')], 'Sugar between the two (2 tsp and 4 tbsp for half a litre).'),
  },
  {
    id: 'pk-sattu-drink', name: 'Sattu drink (salted)', short: 'Sattu drink', ur: 'ستو کا شربت', roman: 'sattu ka sharbat',
    aliases: ['sattu', 'satu', 'sattu drink', 'sattu sharbat', 'sattu ka sharbat'],
    group: 'drink-other', state: 'as served, salted with lemon', tags: VGN, slots: ['breakfast', 'snacks'],
    servings: glass, servingNote: 'glass taken as 1 g/ml.',
    recipe: rc([['besan', 35, 'sattu (roasted gram flour; USDA besan stands in)'], ['lemon', 10, 'lemon juice'], ['onion', 20, 'onion'], ['salt', 2, 'salt']], 510, 0,
      [['Whisk Affair, Sattu drink', 'https://www.whiskaffair.com/sattu-drink-recipe/'], vr('Sattu sharbat', 'sattu-drink-recipe-sattu-sharbat')], 'The salted version; a sweet one with sugar or gur has much more energy. In Punjab "sattu" is often made from barley instead.'),
  },

  // ---- Flours ----
  {
    id: 'pk-besan', name: 'Besan (gram flour)', ur: 'بیسن', roman: 'besan',
    aliases: ['besan', 'baisan', 'gram flour', 'chickpea flour', 'harina de garbanzo'],
    group: 'dry-staple', state: 'flour, as sold', usda: 174288, tags: VGN, slots: MAIN,
    servings: [['tbsp', '1 tablespoon', 8, 'بڑا چمچ'], ['cup', '1 cup', 92, 'ایک کپ']], servingNote: 'USDA SR 174288: 1 cup = 92 g.',
  },
  {
    id: 'pk-suji', name: 'Suji (semolina), dry', short: 'Suji, dry', ur: 'سوجی', roman: 'suji',
    aliases: ['suji', 'sooji', 'rava', 'semolina', 'sémola de trigo', 'semola'],
    group: 'dry-staple', state: 'raw, dry', usda: 168933, tags: VGN, slots: ['breakfast'],
    servings: [['tbsp', '1 tablespoon', 10, 'بڑا چمچ'], ['cup', '1 cup', 167, 'ایک کپ']], servingNote: 'USDA SR 168933: 1 cup = 167 g.',
  },
];
