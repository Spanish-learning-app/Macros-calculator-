// More Pakistani food: Zainab's list (format: research/everyday/build.mjs).
export const meta = { owner: 'Zainab', reviewer: 'zainab', date: '2026-12-23' };

// Household measures (docs/NUTRITION.md §5.1): grams = ml x density.
const K = (d) => [
  ['katori', '1 katori (medium, 200 ml)', Math.round(200 * d), 'کٹوری'],
  ['katori-small', '1 small katori (155 ml)', Math.round(155 * d), 'چھوٹی کٹوری'],
  ['katori-large', '1 large katori (360 ml)', Math.round(360 * d), 'بڑی کٹوری'],
  ['tbsp', '1 tablespoon (chamach)', Math.round(15 * d * 10) / 10, 'بڑا چمچ'],
];
const GRAVY = 'katori of curry taken as 1 g/ml.';
const DRY = 'katori of dry sabzi taken as 0.7 g/ml, as the bhindi record.';
const HALAL_MEAT = ['halal', 'Assumes halal meat (from a halal butcher in Spain).'];
const PK = ['pakistani'];
const VEG = ['pakistani', 'vegetarian'];
const VGN = ['pakistani', 'vegetarian', 'vegan'];
const MAIN = ['lunch', 'dinner'];

// USDA ids used in the recipes.
const F = {
  oil: 171411, ghee: 171314, butter: 173430, onion: 170000, tomato: 170457, potato: 170026,
  eggplant: 169228, cabbage: 169975, lauki: 169232, karela: 168393, turai: 168414, turnip: 170465,
  taro: 169308, spinach: 168462, pumpkin: 168448, peas: 170419, garlic: 169230, ginger: 169231,
  chilli: 170497, coriander: 169997, carrot: 170393, sugar: 169655, brownSugar: 168833,
  lemon: 167747, maida: 169761, atta: 168893, suji: 168933, rice: 169756, bread: 174924,
  thigh: 173627, breast: 171077, chickenRoast: 171450, legSkin: 172378, mince: 171796, beef: 171206,
  lambShank: 172481, lambLiver: 172531, gelatin: 169599, yogurt: 171284, milk: 171265,
  cream: 170859, milkPowder: 173454, cheese: 170899, egg: 171287, besan: 174288,
  chickpea: 173757, chickpeaDry: 173756, rajma: 173744, lobia: 173758, moong: 174256,
  urad: 174259, yeast: 175043, bakingPowder: 172804, salt: 173468, sweetPotato: 168484,
  raisins: 168165, almonds: 170567, cashew: 170162, mayo: 171009, tamarind: 167763,
  iceCream: 167575, quesoBlanco: 172224, cornstarch: 169698, cumin: 170923, corianderSeed: 170922, turmeric: 172231,
  chilliPowder: 170932, pepper: 170931, noodles: 169742,
};
const L = (rows) => rows.map(([k, g, what, fix]) => [F[k], g, what, ...(fix ? [fix] : [])]);
const spices = (salt, chilli = 4) => [
  ['salt', salt, 'salt'], ['chilliPowder', chilli, 'red chilli powder'], ['turmeric', 2, 'turmeric'],
  ['corianderSeed', 4, 'coriander powder'], ['cumin', 3, 'cumin and garam masala'],
];

// Published recipes, opened 2026-12-23.
const ff = (title, slug) => [`Food Fusion, ${title}`, `https://www.foodfusion.com/recipe/${slug}/`];
const sw = (title, slug) => [`Swasthi's Recipes, ${title}`, `https://www.indianhealthyrecipes.com/${slug}/`];
const cp = (title, id) => [`Cookpad, ${title}`, `https://cookpad.com/eng/recipes/${id}`];
const td = (title, slug) => [`Tarla Dalal, ${title}`, `https://www.tarladalal.com/${slug}`];

// Shorthands.
const veg = (o) => ({
  group: 'curry-veg', state: 'cooked, as served', servings: K(0.7), servingNote: DRY, tags: VGN, slots: MAIN, ...o,
});
const gravy = (o) => ({
  group: 'curry-meat', state: 'cooked, as served with gravy, edible portion (bones removed)', servings: K(1),
  servingNote: GRAVY, tags: PK, slots: MAIN, halal: HALAL_MEAT, ...o,
});
const rc = (lines, cookedG, addedFatG, refs, why) => ({ lines: L(lines), cookedG, addedFatG, refs, why });

export default [
  // ---- Sabzi ----
  veg({
    id: 'pk-palak-paneer', name: 'Palak paneer', ur: 'پالک پنیر', roman: 'palak paneer', aliases: ['saag paneer', 'palak panir', 'spinach paneer'],
    state: 'cooked, as served with gravy', servings: K(1), servingNote: GRAVY, tags: VEG,
    recipe: rc([['spinach', 500, 'spinach'], ['quesoBlanco', 250, 'paneer (USDA queso blanco stands in: also a fresh cheese set with acid, almost the same as a paneer label)', { sodium: 22 }], ['onion', 120, 'onion'], ['tomato', 150, 'tomato'], ['ghee', 45, 'ghee or oil, 3 tbsp'], ['cream', 75, 'cream, 5 tbsp'], ['ginger', 12, 'ginger garlic'], ...spices(6)], 1000, 45,
      [sw('Palak paneer', 'palak-paneer-recipe-easy-paneer-recipes-step-by-step-pics'), ['RecipeTin Eats, Palak paneer', 'https://www.recipetineats.com/palak-paneer-indian-spinach-curry-with-cheese/']], 'Ghee and cream as Swasthi, scaled to 250 g paneer (RecipeTin Eats uses more of both). Weight as served is assumed. The USDA survey dish was not used: it is made with cottage cheese, not paneer.'),
  }),
  veg({
    id: 'pk-band-gobi', name: 'Band gobi (cabbage) sabzi', short: 'Band gobi sabzi', ur: 'بند گوبھی کی سبزی', roman: 'band gobi ki sabzi',
    aliases: ['band gobi', 'bund gobhi', 'band gobhi', 'patta gobi', 'cabbage sabzi', 'cabbage curry'],
    recipe: rc([['cabbage', 500, 'cabbage'], ['onion', 60, 'onion'], ['tomato', 100, 'tomato'], ['peas', 60, 'peas'], ['ginger', 6, 'ginger'], ['oil', 42, 'oil, 3 tbsp'], ...spices(7)], 520, 42,
      [sw('Cabbage curry', 'cabbage-curry-recipe'), ff('Bund gobhi qeema (cabbage and masala step)', 'bund-gobhi-qeema')], 'Oil 3 tbsp for 500 g cabbage (Swasthi 2 tbsp for a smaller head, Food Fusion 3 to 4 tbsp).'),
  }),
  veg({
    id: 'pk-baingan-bharta', name: 'Baingan ka bharta', ur: 'بینگن کا بھرتہ', roman: 'baingan ka bharta',
    aliases: ['baingan', 'bengan', 'baigan', 'bharta', 'baingan bharta', 'eggplant bharta', 'aubergine curry'],
    recipe: rc([['eggplant', 500, 'aubergine'], ['onion', 150, 'onion'], ['tomato', 150, 'tomato'], ['garlic', 12, 'garlic'], ['chilli', 8, 'green chilli'], ['oil', 70, 'oil'], ...spices(8)], 550, 70,
      [ff('BBQ baingan ka bharta', 'bbq-baingan-brinjal-ka-bharta-recipe'), sw('Baingan bharta', 'baingan-bharta')], 'Oil is between the two references (half a cup and 2.5 tbsp per 500 g).'),
  }),
  veg({
    id: 'pk-kaddu', name: 'Kaddu (pumpkin) sabzi', short: 'Kaddu sabzi', ur: 'کدو کی سبزی', roman: 'kaddu ki sabzi',
    aliases: ['kaddu', 'kadu', 'petha sabzi', 'pumpkin sabzi', 'pumpkin curry'],
    recipe: rc([['pumpkin', 500, 'pumpkin'], ['onion', 150, 'onion'], ['tomato', 130, 'tomato'], ['ginger', 6, 'ginger'], ['oil', 35, 'oil, 2.5 tbsp'], ...spices(6)], 520, 35,
      [sw('Kaddu ki sabzi', 'pumpkin-curry-gummadikaya-kura-kaddu-ki-subji'), ['Ranveer Brar, Kaddu ki sabzi', 'https://ranveerbrar.com/recipes/kaddu-ki-sabzi/']], 'About 2.5 tbsp oil for 500 g pumpkin.'),
  }),
  {
    id: 'pk-mooli', name: 'Mooli (white radish), raw', short: 'Mooli, raw', ur: 'مولی', roman: 'mooli', aliases: ['mooli', 'muli', 'mooly', 'daikon', 'white radish'],
    group: 'vegetable', state: 'raw, peeled', usda: 168451, servings: [['cup', '1 cup, sliced', 116, 'ایک کپ'], ['piece', '1 whole mooli (about 18 cm)', 338, 'ایک مولی']],
    servingNote: 'USDA SR 168451 portions.', tags: VGN, slots: ['lunch', 'snacks'],
  },
  veg({
    id: 'pk-lauki', name: 'Lauki (bottle gourd) sabzi', short: 'Lauki sabzi', ur: 'لوکی کی سبزی', roman: 'lauki ki sabzi',
    aliases: ['lauki', 'loki', 'louki', 'ghiya', 'bottle gourd', 'doodhi'],
    recipe: rc([['lauki', 500, 'bottle gourd'], ['onion', 150, 'onion'], ['tomato', 200, 'tomato'], ['yogurt', 60, 'dahi'], ['oil', 45, 'oil'], ...spices(8)], 600, 45,
      [ff('Lauki ki sabzi', 'lauki-ki-sabzi'), sw('Lauki sabzi', 'lauki-sabzi')], 'Oil 45 g for 500 g lauki (Swasthi 2 tbsp, Food Fusion a quarter cup plus frying oil).'),
  }),
  veg({
    id: 'pk-karela', name: 'Karela pyaz (bitter gourd)', short: 'Karela pyaz', ur: 'کریلے پیاز', roman: 'karelay pyaz',
    aliases: ['karela', 'karelay', 'karele', 'karela sabzi', 'bitter gourd', 'bitter melon'],
    recipe: rc([['karela', 1000, 'bitter gourd'], ['onion', 500, 'onion'], ['tomato', 250, 'tomato'], ['chilli', 15, 'green chilli'], ['oil', 150, 'oil: half a cup plus about 40 g absorbed while frying'], ...spices(15, 6)], 1000, 150,
      [ff('Karelay pyaz', 'karelay-pyaz'), ff('Qeema karaley (karela frying step)', 'qeema-karaley')], 'Karela is fried then cooked with onions: oily dish.'),
  }),
  veg({
    id: 'pk-tinda', name: 'Tinday ki sabzi (round gourd)', short: 'Tinda sabzi', ur: 'ٹنڈے کی سبزی', roman: 'tinday ki sabzi',
    aliases: ['tinda', 'tinday', 'tinde', 'round gourd', 'apple gourd'], tags: VEG, servings: K(1), servingNote: GRAVY,
    recipe: rc([['lauki', 1000, 'tinda (USDA has no tinda: bottle gourd stands in)'], ['onion', 150, 'onion'], ['tomato', 300, 'tomato'], ['yogurt', 240, 'dahi, 1 cup'], ['cream', 30, 'cream, 2 tbsp'], ['oil', 72, 'oil, a third of a cup'], ...spices(10, 8)], 1200, 72,
      [ff('Malai tinday ki sabzi', 'malai-tinday-ki-sabzi'), td('Tinda ki sabzi', 'masala-tinda-tinda-ki-sabzi-3873r')], 'Food Fusion version with yogurt and cream; drier home versions use less.'),
    note: 'Tinda and bottle gourd are both watery gourds: the gourd gives about an eighth of the energy here, so the stand-in changes little.',
  }),
  veg({
    id: 'pk-turai', name: 'Turai (ridge gourd) sabzi', short: 'Turai sabzi', ur: 'توری کی سبزی', roman: 'turai ki sabzi',
    aliases: ['turai', 'tori', 'torai', 'turi', 'ridge gourd', 'sponge gourd'],
    recipe: rc([['turai', 1000, 'ridge gourd'], ['onion', 150, 'onion'], ['tomato', 200, 'tomato'], ['ginger', 10, 'ginger garlic'], ['oil', 60, 'oil'], ...spices(10, 6)], 800, 60,
      [ff('Aloo turai bhujia (turai step)', 'aloo-turai-bhujia-and-arvi-bhujia'), ff('Turai chana daal', 'turai-chana-dal')], 'Oil 60 g per kg of vegetable (Food Fusion: 6 to 8 tbsp for 1 kg turai plus 3 potatoes).'),
  }),
  veg({
    id: 'pk-aloo-methi', name: 'Aloo methi', ur: 'آلو میتھی', roman: 'aloo methi',
    aliases: ['methi', 'methi aloo', 'alu methi', 'fenugreek potato', 'methi ki sabzi'],
    recipe: rc([['potato', 700, 'potato'], ['spinach', 200, 'fresh methi leaves (USDA has none: raw spinach stands in)'], ['onion', 150, 'onion'], ['tomato', 90, 'tomato'], ['ginger', 15, 'ginger garlic'], ['oil', 63, 'oil, 4 to 5 tbsp'], ...spices(8)], 900, 63,
      [ff('Aloo methi ki sabzi', 'aloo-methi-ki-sabzi'), sw('Aloo methi', 'aloo-methi')], 'Oil as in Food Fusion (4 to 5 tbsp).'),
    note: 'The leaves give about 4 % of the energy, so using spinach for methi changes little.',
  }),
  veg({
    id: 'pk-shalgam', name: 'Shalgam (turnip) sabzi', short: 'Shalgam sabzi', ur: 'شلجم کی سبزی', roman: 'shaljam ki sabzi',
    aliases: ['shalgam', 'shaljam', 'shalgum', 'gongloo', 'turnip curry', 'shaljam ka bharta'],
    recipe: rc([['turnip', 1000, 'turnip'], ['onion', 220, 'onion'], ['tomato', 250, 'tomato'], ['peas', 70, 'peas'], ['ginger', 15, 'ginger garlic'], ['oil', 55, 'oil, a quarter cup'], ...spices(10)], 1100, 55,
      [ff('Shaljam ka bharta', 'shaljam-ka-bharta'), td('Shalgam ki sabzi', 'shalgam-ki-sabzi-22802r')], 'Oil a quarter cup per kg of turnip.'),
  }),
  veg({
    id: 'pk-arbi', name: 'Arbi (taro) masala', short: 'Arbi masala', ur: 'اروی مصالحہ', roman: 'arvi masala',
    aliases: ['arbi', 'arvi', 'arwi', 'taro root', 'colocasia', 'arvi ki sabzi'],
    recipe: rc([['taro', 700, 'taro, boiled then fried'], ['onion', 200, 'onion'], ['tomato', 200, 'tomato'], ['ginger', 8, 'ginger garlic'], ['oil', 49, 'oil, 3 to 4 tbsp'], ...spices(9)], 900, 49,
      [ff('Arvi bhujia', 'aloo-turai-bhujia-and-arvi-bhujia'), ff('Achari arvi masala', 'achari-arvi-masala')], 'Oil 3 to 4 tbsp per 700 g taro in both.'),
  }),
  veg({
    id: 'pk-aloo-matar', name: 'Aloo matar (potato and peas)', short: 'Aloo matar', ur: 'آلو مٹر', roman: 'aloo matar',
    aliases: ['aloo matar', 'aloo mutter', 'alu matar', 'matar aloo', 'potato pea curry'], servings: K(1), servingNote: GRAVY,
    recipe: rc([['potato', 300, 'potato'], ['peas', 90, 'peas'], ['onion', 150, 'onion'], ['tomato', 200, 'tomato'], ['ginger', 10, 'ginger garlic'], ['oil', 35, 'oil, 2.5 tbsp'], ...spices(7)], 800, 35,
      [sw('Aloo matar', 'aloo-matar'), cp('Aaloo matar sabzi', 11624276)], 'Water-based shorba; 2 to 3 tbsp oil.'),
  }),

  // ---- Daal and legumes ----
  {
    id: 'pk-daal-makhani', name: 'Daal makhani', ur: 'دال مکھنی', roman: 'daal makhani', aliases: ['daal makhni', 'dal makhani', 'makhani daal', 'black lentil curry'],
    group: 'daal-legume', state: 'cooked, as served', servings: K(1), servingNote: GRAVY, tags: VEG, slots: MAIN,
    recipe: rc([['urad', 200, 'whole urad daal, dry'], ['rajma', 50, 'kidney beans, dry'], ['butter', 42, 'butter'], ['ghee', 20, 'ghee'], ['cream', 60, 'cream'], ['onion', 70, 'onion'], ['tomato', 220, 'tomato'], ['ginger', 18, 'ginger garlic'], ...spices(9)], 1200, 62,
      [sw('Dal makhani', 'dal-makhani-recipe'), ff('Dal makhani', 'dal-makhani-recipe')], 'Butter 3 tbsp in both; restaurant plates use more cream and butter.'),
  },
  {
    id: 'pk-rajma', name: 'Rajma (kidney bean curry)', short: 'Rajma', ur: 'راجمہ', roman: 'rajma', aliases: ['rajma', 'rajmah', 'lal lobia', 'kidney bean curry'],
    group: 'daal-legume', state: 'cooked, as served', servings: K(1), servingNote: GRAVY, tags: VEG, slots: MAIN,
    recipe: rc([['rajma', 200, 'kidney beans, dry'], ['ghee', 32, 'ghee, 2.5 tbsp'], ['onion', 130, 'onion'], ['tomato', 300, 'tomato'], ['ginger', 10, 'ginger garlic'], ...spices(8)], 850, 32,
      [sw('Rajma masala', 'rajma-recipe'), ff('Lal lobia masala', 'lal-lobia-masala')], 'Ghee 2 to 3 tbsp per 200 g dry beans.'),
  },
  {
    id: 'pk-lobia', name: 'Lobia (black-eyed bean curry)', short: 'Lobia', ur: 'لوبیا', roman: 'lobia', aliases: ['lobia', 'lobiya', 'safed lobia', 'black eyed peas curry', 'chawli'],
    group: 'daal-legume', state: 'cooked, as served', servings: K(1), servingNote: GRAVY, tags: VEG, slots: MAIN,
    recipe: rc([['lobia', 270, 'black-eyed beans, dry'], ['oil', 50, 'oil'], ['butter', 30, 'butter'], ['onion', 200, 'onion'], ['tomato', 350, 'tomato'], ['ginger', 15, 'ginger garlic'], ...spices(10)], 1200, 80,
      [ff('White lobia masala', 'white-lobia-masala'), sw('Black eyed peas curry', 'black-eyed-peas-curry')], 'Oil and butter as in Food Fusion.'),
  },

  // ---- Rice ----
  {
    id: 'pk-khichdi', name: 'Khichdi (moong daal and rice)', short: 'Khichdi', ur: 'کھچڑی', roman: 'khichdi', aliases: ['khichdi', 'khichri', 'khichari', 'khichadi'],
    group: 'rice-dish', state: 'cooked, soft, as served', servings: K(1), servingNote: 'soft khichdi taken as 1 g/ml.', tags: VEG, slots: MAIN,
    recipe: rc([['rice', 190, 'rice, dry'], ['moong', 120, 'moong daal, dry'], ['ghee', 45, 'ghee or oil, 3 tbsp'], ['onion', 50, 'onion'], ['salt', 9, 'salt'], ['cumin', 3, 'cumin and whole spices']], 1100, 45,
      [['The Spice Mess, Moong daal khichdi', 'https://thespicemess.com/moong-dal-khichdi/'], ff('Spicy fried khichdi', 'spicy-fried-khichdi-recipe')], 'Plain tarka khichdi with 3 tbsp ghee.'),
  },
  {
    id: 'pk-matar-pulao', name: 'Matar pulao (peas rice)', short: 'Matar pulao', ur: 'مٹر پلاؤ', roman: 'matar pulao', aliases: ['matar pulao', 'matar chawal', 'peas pulao', 'mutter pulao'],
    group: 'rice-dish', state: 'cooked, as served', servings: K(0.78), servingNote: 'katori of pulao about 0.78 g/ml, as the chicken biryani record.', tags: VEG, slots: MAIN,
    recipe: rc([['rice', 275, 'rice, dry'], ['peas', 160, 'peas'], ['onion', 100, 'onion'], ['ghee', 30, 'ghee, 2 tbsp'], ['salt', 8, 'salt'], ['cumin', 3, 'whole spices']], 1000, 30,
      [sw('Peas pulao', 'peas-pulao'), ff('Matar aloo pulao (rice method)', 'matar-aloo-pulao')], 'Ghee 2 tbsp per 275 g dry rice.'),
  },

  // ---- Meat ----
  gravy({
    id: 'pk-kaleji', name: 'Kaleji masala (lamb liver)', short: 'Kaleji', ur: 'کلیجی', roman: 'kaleji', aliases: ['kaleji', 'kalegi', 'kaleji fry', 'liver', 'liver curry', 'tawa kaleji'],
    state: 'cooked, as served', servings: K(0.85), servingNote: 'thick liver masala about 0.85 g/ml.',
    recipe: rc([['lambLiver', 600, 'lamb (or mutton) liver'], ['onion', 200, 'onion'], ['tomato', 300, 'tomato'], ['ghee', 35, 'ghee or oil'], ['butter', 20, 'butter'], ['ginger', 30, 'ginger garlic'], ...spices(9, 6)], 800, 55,
      [ff('Dhaba style tawa kaleji', 'dhaba-style-tawa-kaleji'), ff('Peshawari tawa kaleji', 'peshawari-tawa-kaleji')], 'Fat 55 g per 600 g liver, as the two references.'),
  }),
  gravy({
    id: 'pk-butter-chicken', name: 'Butter chicken', ur: 'بٹر چکن', roman: 'butter chicken', aliases: ['butter chicken', 'murgh makhani', 'makhani chicken', 'chicken makhani'],
    tags: PK,
    recipe: rc([['thigh', 750, 'boneless chicken'], ['yogurt', 120, 'yogurt'], ['ghee', 30, 'ghee'], ['oil', 20, 'oil'], ['tomato', 300, 'tomato puree'], ['cream', 220, 'cream'], ['onion', 100, 'onion'], ['sugar', 12, 'sugar'], ['ginger', 20, 'ginger garlic'], ...spices(9)], 1300, 50,
      [['RecipeTin Eats, Butter chicken', 'https://www.recipetineats.com/butter-chicken/'], ['Cafe Delites, Butter chicken', 'https://cafedelites.com/butter-chicken/']], 'Cream and fat are between the two references.'),
  }),
  gravy({
    id: 'pk-white-karahi', name: 'White karahi (chicken)', short: 'White karahi', ur: 'وائٹ کڑاہی', roman: 'white karahi', aliases: ['white karahi', 'white chicken karahi', 'safed karahi', 'chicken white karahi'],
    recipe: rc([['thigh', 700, 'chicken'], ['yogurt', 150, 'dahi'], ['cream', 100, 'cream'], ['oil', 55, 'oil, 4 tbsp'], ['chilli', 30, 'green chilli'], ['ginger', 25, 'ginger garlic'], ['salt', 8, 'salt'], ['pepper', 4, 'black pepper'], ['cumin', 3, 'cumin']], 750, 55,
      [ff('Chicken white karahi', 'chicken-white-karahi-recipe'), ff('Makhmali white karahi', 'makhmali-white-karahi')], 'Cream 100 g and oil 4 tbsp: between a tetra-pack-cream version and a full cup.'),
  }),
  gravy({
    id: 'pk-chicken-handi', name: 'Chicken handi (boneless)', short: 'Chicken handi', ur: 'چکن ہانڈی', roman: 'chicken handi', aliases: ['chicken handi', 'handi', 'boneless handi', 'malai handi'],
    recipe: rc([['breast', 700, 'boneless chicken'], ['yogurt', 150, 'dahi'], ['cream', 100, 'cream'], ['oil', 50, 'oil'], ['butter', 30, 'butter'], ['tomato', 200, 'tomato'], ['onion', 100, 'onion'], ['cashew', 20, 'cashews'], ['ginger', 25, 'ginger garlic'], ...spices(9)], 1000, 80,
      [ff('Chicken moti handi', 'chicken-moti-handi'), ff('Boneless Afghani chicken handi', 'boneless-afghani-chicken-handi')], 'Restaurant-style handi with cream and butter; fat is the lower end of the two.'),
  }),
  gravy({
    id: 'pk-paya', name: 'Paye (trotters curry)', ur: 'پائے', roman: 'paye', aliases: ['paya', 'paye', 'pai', 'trotters', 'siri paye'],
    state: 'cooked, as served with shorba, bones removed', servings: K(1),
    recipe: rc([['lambShank', 250, 'mutton shank (bong)'], ['gelatin', 60, 'trotter skin and tendon collagen (USDA has no trotters: dry gelatine is the stand-in)'], ['oil', 80, 'oil'], ['onion', 150, 'onion'], ['yogurt', 100, 'dahi'], ['ginger', 25, 'ginger garlic'], ...spices(12, 8)], 1500, 80,
      [ff('Authentic mutton paya', 'authentic-mutton-paya'), ff('Lahori bong paye', 'lahori-bong-paye')], 'Trotters have no table entry, so this is a rough estimate; oil is between a quarter cup and a cup.'),
    note: 'About half of the protein here is collagen from the trotters, which is a weaker protein than meat for building muscle. Fat from the trotters themselves is not counted.',
  }),

  // ---- Grill and BBQ ----
  {
    id: 'pk-reshmi-kebab', name: 'Reshmi kebab (chicken)', short: 'Reshmi kebab', ur: 'ریشمی کباب', roman: 'reshmi kabab', aliases: ['reshmi kebab', 'reshmi kabab', 'malai kabab', 'chicken reshmi kabab'],
    group: 'grill-kebab', state: 'grilled or pan-fried, as served', tags: PK, slots: MAIN, halal: ['check', 'Assumes halal meat. It has a little cheese, which can be made with rennet (cuajo) of unstated origin; a cheese that says "cuajo microbiano" avoids the question.'],
    servings: [['piece', '1 kebab', 37, 'ایک کباب'], ['plate-4', '1 plate (4 kebab)', 148, 'ایک پلیٹ']], servingNote: 'Food Fusion shapes 55 g of raw mix per kebab, about 37 g cooked; shop kebabs can be bigger.',
    recipe: rc([['breast', 250, 'chicken breast'], ['thigh', 250, 'chicken thigh'], ['cream', 60, 'cream'], ['cheese', 35, 'cheese'], ['butter', 28, 'butter'], ['oil', 20, 'oil'], ['onion', 100, 'onion'], ...spices(8)], 520, 48,
      [ff('Reshmi kabab', 'reshmi-kabab'), ff('Chicken reshmi kabab', 'chicken-reshmi-kabab-with-storage')], 'Cheese and cream as in both references, at the lower amount.'),
  },
  {
    id: 'pk-malai-boti', name: 'Malai boti', ur: 'ملائی بوٹی', roman: 'malai boti', aliases: ['malai boti', 'malai tikka', 'chicken malai boti'],
    group: 'grill-kebab', state: 'grilled, as served', tags: PK, slots: MAIN, halal: HALAL_MEAT,
    servings: [['plate-6', '1 plate (6 boti)', 180, 'ایک پلیٹ'], ['piece', '1 boti', 30, 'ایک بوٹی']], servingNote: 'boti weight assumed (30 g cooked).',
    recipe: rc([['thigh', 500, 'boneless thigh'], ['breast', 500, 'boneless breast'], ['cream', 120, 'cream'], ['ghee', 21, 'ghee'], ['cornstarch', 16, 'cornflour'], ['ginger', 25, 'ginger garlic'], ['lemon', 45, 'lemon juice'], ['salt', 9, 'salt'], ['pepper', 5, 'pepper']], 780, 21,
      [ff('BBQ restaurant style malai boti', 'bbq-restaurant-style-malai-boti'), ff('Air-fried malai boti', 'malai-boti-air-fried')], 'Cream marinade and ghee basting as in the restaurant version.'),
  },
  {
    id: 'pk-bihari-kebab', name: 'Bihari kebab (beef)', short: 'Bihari kebab', ur: 'بہاری کباب', roman: 'bihari kabab', aliases: ['bihari kebab', 'bihari kabab', 'bihari boti', 'behari kabab'],
    group: 'grill-kebab', state: 'grilled or pan-cooked, as served', tags: PK, slots: MAIN, halal: HALAL_MEAT,
    servings: [['plate', '1 plate, assumed 150 g', 150, 'ایک پلیٹ']], servingNote: 'plate weight assumed (150 g).',
    recipe: rc([['beef', 1000, 'beef strips'], ['oil', 95, 'oil that stays on the meat'], ['yogurt', 180, 'dahi'], ['onion', 100, 'fried onion'], ['ginger', 30, 'ginger garlic'], ...spices(14, 10)], 800, 95,
      [ff('Bihari kabab without grill', 'bihari-kabab-without-grill'), ['Gulf News, Bihari kababs', 'https://gulfnews.com/food/smoky-spicy-bihari-kababs-bring-memories-of-street-side-eateries-weddings-and-home-for-pakistanis-1.1655367475751']], 'Oil is halfway between the two references: Gulf News 4 tbsp (54 g) and Food Fusion about half a cup plus 2 tbsp in the pan (137 g; the rest of its oil is drained off the onions).'),
  },
  {
    id: 'pk-broast', name: 'Chicken broast', ur: 'چکن بروسٹ', roman: 'chicken broast', aliases: ['broast', 'brost', 'chicken broast', 'broasted chicken'],
    group: 'grill-kebab', state: 'deep-fried with coating, edible portion (bone removed)', tags: [...PK, 'fried'], slots: MAIN, halal: HALAL_MEAT,
    servings: [['piece', '1 piece (meat eaten, no bone)', 100, 'ایک پیس'], ['plate-4', '1 plate (4 pieces)', 400, 'ایک پلیٹ']], servingNote: 'edible weight per piece assumed (100 g).',
    recipe: rc([['chickenRoast', 750, 'chicken with skin, cooked weight'], ['maida', 120, 'flour coating'], ['cornstarch', 30, 'cornflour'], ['egg', 50, 'egg'], ['oil', 60, 'oil absorbed in frying'], ['salt', 10, 'salt'], ['chilliPowder', 5, 'spices']], 950, 60,
      [ff('Chicken broast', 'chicken-broast-recipe-not-kfc-tasty'), ff('Crispy broast', 'special-crispy-broast')], 'Chicken taken as roasted meat and skin (stands for the frying loss); oil uptake assumed 60 g.'),
  },
  {
    id: 'pk-sajji', name: 'Chicken sajji', ur: 'سجی', roman: 'sajji', aliases: ['sajji', 'saji', 'chicken sajji', 'balochi sajji'],
    group: 'grill-kebab', state: 'roasted, meat and skin, bone removed', tags: PK, slots: MAIN, halal: HALAL_MEAT,
    servings: [['piece', '1 quarter sajji (meat and skin)', 160, 'چوتھائی سجی']], servingNote: 'a quarter of the recipe; USDA SR 171450: half a roast chicken without bone = 299 g.',
    recipe: rc([['chickenRoast', 600, 'one roast chicken with skin, no bone'], ['butter', 40, 'butter or ghee that stays on'], ['lemon', 40, 'lemon juice'], ['salt', 10, 'salt'], ['pepper', 6, 'pepper and masala']], 640, 40,
      [ff('Restaurant style chicken sajji', 'restaurant-style-chicken-sajji'), ['Butter Over Bae, Balochi chicken sajji', 'https://butteroverbae.com/best-balochi-chicken-sajji/']], 'Whole chicken with skin. Food Fusion brushes on 5 to 6 tbsp butter; half is assumed to run off in the oven.'),
  },

  // ---- Street food and chaat ----
  {
    id: 'pk-shakarkandi-chaat', name: 'Shakarkandi chaat (sweet potato)', short: 'Shakarkandi chaat', ur: 'شکرقندی چاٹ', roman: 'shakarkandi chaat',
    aliases: ['shakarkandi', 'shakarkand', 'shakar qandi', 'sweet potato chaat'],
    group: 'chaat', state: 'boiled sweet potato with chaat masala and lemon', tags: VGN, slots: ['evening', 'snacks'],
    servings: [['plate', '1 plate, assumed 200 g', 200, 'ایک پلیٹ']], servingNote: 'plate weight assumed (200 g).',
    recipe: rc([['sweetPotato', 450, 'boiled sweet potato'], ['onion', 40, 'onion'], ['lemon', 15, 'lemon juice'], ['coriander', 5, 'coriander'], ['salt', 3, 'chaat masala and salt'], ['cumin', 2, 'cumin']], 515, 0,
      [['Archana Kitchen, Shakarkandi chaat', 'https://archanaskitchen.com/sweet-potato-tangy-salad-chaat'], td('Shakarkand chaat', 'shakarkand-chaat-30937r')], 'The plain boiled street version; no frying.'),
  },
  {
    id: 'pk-dahi-bhalla', name: 'Dahi bhalla', ur: 'دہی بھلے', roman: 'dahi bhallay', aliases: ['dahi bhalla', 'dahi bhallay', 'dahi baray', 'dahi vada', 'dahi bara'],
    group: 'chaat', state: 'fried lentil dumplings in yogurt with chickpeas and chutney', tags: VEG, slots: ['evening', 'snacks', 'dinner'],
    servings: [['plate', '1 plate, assumed 1/5 of the recipe', 250, 'ایک پلیٹ']], servingNote: 'recipe makes about 5 plates of 250 g.',
    recipe: rc([['urad', 100, 'urad daal'], ['moong', 50, 'moong daal'], ['oil', 40, 'oil absorbed in frying'], ['yogurt', 500, 'dahi'], ['milk', 80, 'milk'], ['chickpea', 160, 'boiled chickpeas'], ['onion', 50, 'onion'], ['tamarind', 20, 'tamarind chutney'], ['sugar', 30, 'sugar'], ['salt', 8, 'salt and chaat masala']], 1250, 40,
      [ff('Lahori dahi bhalla', 'lahori-dahi-bhalla-recipe'), sw('Dahi vada', 'dahi-vada')], 'Oil uptake of the fried dumplings assumed at 40 g.'),
  },
  {
    id: 'pk-gol-gappay', name: 'Gol gappay (pani puri)', short: 'Gol gappay', ur: 'گول گپے', roman: 'gol gappay', aliases: ['gol gappa', 'gol gappay', 'golgappay', 'pani puri', 'puchka'],
    group: 'chaat', state: 'filled puris with chickpeas, potato, chutney and khatta pani', tags: VGN, slots: ['evening', 'snacks'],
    servings: [['plate-6', '1 plate (6 filled), assumed 25 g each', 150, 'ایک پلیٹ']], servingNote: 'recipe of about 40 puris: 25 g each filled. Recipes make 25 to 60 puris from one cup of semolina, so big puris count for more.',
    recipe: rc([['suji', 170, 'semolina puris'], ['maida', 15, 'flour'], ['oil', 40, 'oil absorbed in frying'], ['chickpea', 160, 'boiled chickpeas'], ['potato', 150, 'potato'], ['brownSugar', 60, 'gur chutney'], ['tamarind', 40, 'tamarind'], ['salt', 8, 'salt and masala']], 1040, 40,
      [ff('Street style gol gappay', 'street-style-gol-gappay'), ff('Pani puri gol gappay', 'pani-puri-gol-gappay')], 'Oil uptake of the puris assumed; the pani is counted in the weight.'),
  },
  {
    id: 'pk-papri-chaat', name: 'Papri chaat', ur: 'پاپڑی چاٹ', roman: 'papri chaat', aliases: ['papri chaat', 'papdi chaat', 'paapri chaat'],
    group: 'chaat', state: 'as served with yogurt, chutney and sev', tags: VEG, slots: ['evening', 'snacks'],
    servings: [['plate', '1 plate, assumed 200 g', 200, 'ایک پلیٹ']], servingNote: 'plate weight assumed (200 g).',
    recipe: rc([['maida', 80, 'papri dough'], ['oil', 35, 'frying oil (papri and sev)'], ['besan', 30, 'sev'], ['potato', 150, 'boiled potato'], ['chickpea', 100, 'chickpeas'], ['yogurt', 200, 'dahi'], ['onion', 60, 'onion'], ['tamarind', 15, 'tamarind chutney'], ['sugar', 20, 'sugar'], ['salt', 5, 'chaat masala']], 700, 35,
      [sw('Papdi chaat', 'papdi-chaat'), ff('Moong daal chaat with papri', 'moong-daal-chaat-with-papri')], 'Homemade papri and sev; oil uptake assumed.'),
  },
  {
    id: 'pk-chana-chaat', name: 'Chana chaat (home)', short: 'Chana chaat', ur: 'چنا چاٹ', roman: 'chana chaat', aliases: ['chana chaat', 'chanay ki chaat', 'channa chaat', 'chickpea chaat'],
    group: 'chaat', state: 'as served', tags: VGN, slots: ['evening', 'snacks'],
    servings: K(0.75), servingNote: 'katori of chaat about 0.75 g/ml, as the fruit chaat record.',
    recipe: rc([['chickpea', 300, 'boiled chickpeas'], ['potato', 100, 'potato'], ['onion', 60, 'onion'], ['tomato', 80, 'tomato'], ['tamarind', 10, 'tamarind'], ['sugar', 10, 'sugar'], ['lemon', 15, 'lemon juice'], ['salt', 5, 'chaat masala']], 580, 0,
      [ff('Khattay pani wali chana chaat', 'khattay-pani-wali-chana-chaat'), sw('Chana chaat', 'chana-chaat')], 'Plain home chaat without boondi or yogurt.'),
  },
  {
    id: 'pk-bun-kebab', name: 'Bun kebab', ur: 'بن کباب', roman: 'bun kabab', aliases: ['bun kebab', 'bun kabab', 'anday wala burger', 'karachi bun kabab'],
    group: 'fastfood', state: 'as served, bun with daal-qeema patty, egg and chutney', tags: [...PK, 'contains-egg'], slots: ['lunch', 'evening', 'dinner'], halal: ['check', 'Assumes halal meat. Soft buns in Spain usually list the emulsifiers E-471 and E-472e, which can be made from animal fat; read the label.'],
    servings: [['piece', '1 bun kebab', 190, 'ایک بن کباب']], servingNote: 'recipe total ÷ 8 buns.',
    recipe: rc([['bread', 480, '8 soft buns'], ['chickpeaDry', 100, 'chana daal, dry'], ['mince', 200, 'beef mince'], ['egg', 200, '4 eggs'], ['oil', 60, 'oil for frying'], ['onion', 100, 'onion'], ['yogurt', 80, 'chutney']], 1520, 60,
      [ff('Shami tikki bun kabab', 'shami-tikki-bun-kabab-with-chatkhara-chutney'), ff('Dhaga bun kabab', 'dhaga-bun-kabab')], 'Street bun kebab with an egg wash; the bun is soft white bread.'),
  },
  {
    id: 'pk-chicken-paratha-roll', name: 'Chicken paratha roll', ur: 'چکن پراٹھا رول', roman: 'chicken paratha roll', aliases: ['kathi roll', 'chicken paratha roll', 'tikka paratha roll', 'chicken roll', 'paratha roll chicken'],
    group: 'fastfood', state: 'as served', tags: PK, slots: ['lunch', 'dinner', 'evening'], halal: HALAL_MEAT,
    servings: [['piece', '1 roll', 210, 'ایک رول']], servingNote: 'recipe total ÷ 4 rolls.',
    recipe: rc([['atta', 240, 'paratha dough flour'], ['ghee', 40, 'ghee'], ['breast', 400, 'chicken'], ['yogurt', 80, 'yogurt marinade and sauce'], ['mayo', 40, 'mayonnaise'], ['onion', 100, 'onion'], ['oil', 14, 'oil'], ['salt', 8, 'salt']], 850, 54,
      [sw('Chicken kathi roll', 'chicken-kathi-roll'), ff('Tikka boti paratha roll', 'tikka-boti-paratha-roll')], 'One paratha with tikka chicken and sauce per roll.'),
  },

  // ---- Breads ----
  {
    id: 'pk-kulcha', name: 'Kulcha', ur: 'کلچہ', roman: 'kulcha', aliases: ['kulcha', 'kulchay', 'khulcha', 'amritsari kulcha'],
    group: 'bread', state: 'baked, plain', tags: VEG, slots: ['breakfast', 'lunch', 'dinner'],
    servings: [['piece', '1 kulcha', 75, 'ایک کلچہ']], servingNote: 'recipe of 6 kulchas, baked weight ÷ 6.',
    recipe: rc([['maida', 280, 'maida'], ['yogurt', 120, 'yogurt'], ['milk', 60, 'milk'], ['oil', 30, 'oil'], ['ghee', 14, 'ghee'], ['sugar', 8, 'sugar'], ['bakingPowder', 6, 'baking powder and soda'], ['salt', 4, 'salt']], 450, 44,
      [sw('Kulcha', 'kulcha-recipe'), ff('Stuffed kulcha (dough)', 'stuffed-kulcha-with-chanay')], 'Plain tandoori or tawa kulcha dough; baked weight assumed 450 g.'),
  },
  {
    id: 'pk-sheermal', name: 'Sheermal', ur: 'شیرمال', roman: 'sheermal', aliases: ['sheermal', 'shirmal', 'sheer mal', 'meethi naan'],
    group: 'bread', state: 'baked, sweet saffron flatbread', tags: VEG, slots: ['breakfast', 'evening', 'dinner'],
    servings: [['piece', '1 sheermal', 100, 'ایک شیرمال']], servingNote: 'recipe of about 5 sheermals: baked weight ÷ 5.',
    recipe: rc([['maida', 250, 'maida'], ['sugar', 70, 'sugar'], ['ghee', 70, 'ghee'], ['milk', 150, 'milk'], ['yeast', 4, 'yeast'], ['salt', 3, 'salt']], 515, 70,
      [['Nisha Madhulika, Mughlai sheermal', 'https://www.nishamadhulika.com/en/2326-mughlai_sheermal_recipe.html'], td('Sheermal', 'sheermal-30964r')], 'Flour, sugar and ghee as in Nisha Madhulika; baked weight assumed 515 g.'),
  },
  {
    id: 'pk-bakarkhani', name: 'Bakarkhani', ur: 'باقرخانی', roman: 'bakarkhani', aliases: ['bakarkhani', 'baqarkhani', 'bakar khani'],
    group: 'biscuit-bakery', state: 'baked, crisp layered bread', tags: VEG, slots: ['breakfast', 'evening'],
    servings: [['piece', '1 bakarkhani', 60, 'ایک باقرخانی']], servingNote: 'recipe of about 6: baked weight ÷ 6.',
    recipe: rc([['maida', 250, 'maida'], ['ghee', 70, 'ghee in dough and layers'], ['sugar', 20, 'sugar'], ['yogurt', 60, 'yogurt'], ['milkPowder', 20, 'milk powder or mawa'], ['salt', 3, 'salt']], 370, 70,
      [['Honest Cooking, Bakarkhani bread', 'https://honestcooking.com/bakarkhani-bread'], ['Slurrp, Pakistani style bakarkhani', 'https://www.slurrp.com/recipes/bakerkhani-bakar-khani-pakistani-style-1611364189']], 'Baked crisp; baked weight assumed 370 g.'),
  },

  // ---- Sweets ----
  {
    id: 'pk-jalebi', name: 'Jalebi', ur: 'جلیبی', roman: 'jalebi', aliases: ['jalebi', 'jalebee', 'jilebi', 'jalaibi'],
    group: 'sweet-dessert', state: 'fried and soaked in syrup, as served', tags: VEG, slots: ['breakfast', 'evening', 'snacks'],
    servings: [['piece', '1 jalebi', 30, 'ایک جلیبی'], ['plate', '1 plate (4 jalebi), assumed 30 g each', 120, 'ایک پلیٹ']], servingNote: 'piece weight assumed (30 g).',
    recipe: rc([['maida', 125, 'maida'], ['cornstarch', 8, 'cornflour'], ['yogurt', 40, 'dahi'], ['sugar', 220, 'sugar syrup absorbed'], ['ghee', 50, 'ghee absorbed in frying']], 470, 50,
      [ff('Jalebi', 'jalebi'), sw('Jalebi', 'jalebi')], 'Syrup and fat uptake are assumed; shops vary.'),
  },
  {
    id: 'pk-barfi', name: 'Barfi', ur: 'برفی', roman: 'barfi', aliases: ['barfi', 'burfi', 'barfee', 'mithai'],
    group: 'sweet-dessert', state: 'as served', usda: 2705700, grade: 'B', why: 'USDA survey recipe for the same sweet.',
    servings: [['piece', '1 piece', 45, 'ایک ٹکڑا']], servingNote: 'FNDDS 2705700 portion (1 piece).', tags: VEG, slots: ['snacks', 'evening'],
  },
  {
    id: 'pk-besan-ladoo', name: 'Besan ladoo', ur: 'بیسن کے لڈو', roman: 'besan ke ladoo', aliases: ['ladoo', 'laddu', 'laddoo', 'besan laddu', 'mithai'],
    group: 'sweet-dessert', state: 'as served', tags: VEG, slots: ['snacks', 'evening'],
    servings: [['piece', '1 ladoo', 34, 'ایک لڈو']], servingNote: 'recipe of 16 ladoos: weight ÷ 16.',
    recipe: rc([['besan', 220, 'besan'], ['ghee', 100, 'ghee'], ['sugar', 200, 'sugar'], ['cashew', 30, 'cashews']], 545, 100,
      [sw('Besan ladoo', 'besan-ladoo'), cp('Besan ladoo', 10041079)], 'Swasthi quantities; 16 pieces.'),
  },
  {
    id: 'pk-gajar-halwa', name: 'Gajar ka halwa', ur: 'گاجر کا حلوہ', roman: 'gajar ka halwa', aliases: ['gajar halwa', 'gajar ka halwa', 'gajrela', 'carrot halwa'],
    group: 'sweet-dessert', state: 'cooked, as served', tags: VEG, slots: ['dinner', 'snacks'],
    servings: [['katori-small', '1 small katori (155 ml)', 155, 'چھوٹی کٹوری'], ['katori', '1 katori (medium, 200 ml)', 200, 'کٹوری'], ['tbsp', '1 tablespoon (chamach)', 15, 'بڑا چمچ']], servingNote: 'katori of halwa taken as 1 g/ml.',
    recipe: rc([['carrot', 1000, 'carrot'], ['milk', 1000, 'milk'], ['sugar', 180, 'sugar'], ['ghee', 55, 'ghee'], ['milkPowder', 25, 'khoya (milk powder stands in)'], ['cashew', 30, 'nuts']], 1000, 55,
      [ff('Gajar ka halwa', 'gajar-ka-halwa'), sw('Carrot halwa', 'carrot-halwa')], 'Sugar and ghee between the two references.'),
  },
  {
    id: 'pk-zarda', name: 'Zarda (sweet rice)', short: 'Zarda', ur: 'زردہ', roman: 'zarda', aliases: ['zarda', 'zardah', 'meethay chawal', 'sweet rice'],
    group: 'sweet-dessert', state: 'cooked, as served', tags: VEG, slots: ['dinner', 'snacks'],
    servings: [['katori', '1 katori (medium, 200 ml)', 160, 'کٹوری'], ['katori-small', '1 small katori (155 ml)', 124, 'چھوٹی کٹوری'], ['tbsp', '1 tablespoon (chamach)', 12, 'بڑا چمچ']], servingNote: 'katori of zarda about 0.8 g/ml.',
    recipe: rc([['rice', 500, 'sella rice, dry'], ['sugar', 300, 'sugar'], ['ghee', 110, 'ghee, half a cup'], ['milkPowder', 27, 'milk powder'], ['raisins', 30, 'raisins'], ['almonds', 20, 'almonds']], 1900, 110,
      [ff('Zarda', 'zarda-recipe-sweet-rice'), ff('Special zarda', 'special-zarda')], 'Sugar ratio from the plainer recipe (0.5 to 0.67 of the rice weight).'),
  },
  {
    id: 'pk-shahi-tukray', name: 'Shahi tukray', ur: 'شاہی ٹکڑے', roman: 'shahi tukray', aliases: ['shahi tukray', 'shahi tukda', 'double ka meetha', 'bread pudding'],
    group: 'sweet-dessert', state: 'as served, fried bread in thickened milk', tags: VEG, slots: ['dinner', 'snacks'], halal: ['check', 'Sliced white bread in Spain usually lists the emulsifiers E-471 and E-472e, which can be made from animal fat; read the bread label.'],
    servings: [['piece', '1 piece with rabri', 125, 'ایک ٹکڑا']], servingNote: 'recipe of 6 pieces: weight ÷ 6.',
    recipe: rc([['bread', 180, '6 slices bread'], ['ghee', 45, 'ghee'], ['sugar', 115, 'sugar'], ['milk', 850, 'milk, reduced'], ['almonds', 30, 'nuts']], 750, 45,
      [sw('Shahi tukda', 'shahi-tukda'), ff('Caramel shahi tukray', 'caramel-shahi-tukray')], 'Shallow-fried bread; deep-fried versions are richer.'),
  },
  {
    id: 'pk-cake-rusk', name: 'Cake rusk', ur: 'کیک رسک', roman: 'cake rusk', aliases: ['cake rusk', 'cake rus', 'cake papay'],
    group: 'biscuit-bakery', state: 'twice-baked, as eaten', tags: [...VEG, 'contains-egg'], slots: ['breakfast', 'evening'],
    servings: [['piece', '1 cake rusk', 38, 'ایک کیک رسک']], servingNote: 'recipe cut into about 20 slices: baked weight ÷ 20.', halal: ['check', 'Bakery or packaged cake rusk may use emulsifiers such as E-471 of unstated origin; read the label.'],
    recipe: rc([['maida', 250, 'maida'], ['egg', 300, '6 eggs'], ['butter', 210, 'butter'], ['sugar', 210, 'sugar'], ['bakingPowder', 10, 'baking powder']], 750, 170,
      [['Dawn, Food stories: cake rusk', 'https://www.dawn.com/news/1184342'], ff('Cake rusk', 'cake-rusk')], 'Baked, sliced and re-baked; baked weight assumed 750 g.'),
  },
  {
    id: 'pk-gur', name: 'Gur (jaggery)', ur: 'گڑ', roman: 'gur', aliases: ['gur', 'gurr', 'gud', 'jaggery'],
    group: 'sugar-sweetener', state: 'as sold', usda: 168833, analogue: 'USDA has no jaggery; brown sugar is the same cane sugar with a little molasses.',
    servings: [['piece', '1 small piece', 10, 'ایک ڈلی'], ['tsp', '1 teaspoon', 5, 'چھوٹا چمچ']], servingNote: 'piece weight assumed (10 g).', tags: VGN, slots: ['breakfast', 'snacks'],
  },

  // ---- Drinks ----
  {
    id: 'pk-nimbu-pani', name: 'Nimbu pani (lemonade)', short: 'Nimbu pani', ur: 'نیمبو پانی', roman: 'nimbu pani', aliases: ['nimbu pani', 'limo pani', 'lemon pani', 'shikanjvi', 'limu pani'],
    group: 'drink-other', state: 'as served, sweetened', tags: VGN, slots: ['lunch', 'snacks', 'evening'],
    servings: [['glass', '1 glass (250 ml)', 250, 'گلاس']], servingNote: '250 ml glass at about 1 g/ml.',
    recipe: rc([['lemon', 90, 'lemon juice'], ['sugar', 100, 'sugar'], ['salt', 3, 'salt']], 1000, 0,
      [['BBC Good Food, Homemade lemonade', 'https://www.bbcgoodfood.com/recipes/homemade-lemonade'], ff('Ginger mint lemonade', 'ginger-mint-lemonade')], '1 litre with water; about 10 g sugar per 100 ml, so a glass has about 25 g (6 tsp). If you stir in 3 tsp, count half a glass.'),
  },
  {
    id: 'pk-falooda', name: 'Falooda', ur: 'فالودہ', roman: 'falooda', aliases: ['falooda', 'faluda', 'rose falooda'],
    group: 'drink-milk', state: 'as served with ice cream, sev and basil seeds', tags: VEG, slots: ['dinner', 'evening', 'snacks'],
    halal: ['check', 'Falooda often has jelly (may contain gelatine) and ice cream with emulsifiers of unstated origin.'],
    servings: [['portion', '1 falooda glass (tall), assumed 1/2 of the recipe', 400, 'گلاس']], servingNote: 'recipe makes 2 glasses.', note: 'A big glass with jelly and more syrup and ice cream can reach about 800 kcal (Swasthi).',
    recipe: rc([['milk', 400, 'milk'], ['sugar', 66, 'sugar and rose syrup'], ['noodles', 25, 'falooda sev, dry'], ['iceCream', 200, 'ice cream'], ['almonds', 20, 'nuts']], 820, 0,
      [sw('Falooda', 'falooda-recipe'), ff('Rabri falooda', 'rabri-falooda')], 'Two glasses; basil seeds are too small to count.'),
  },

  // ---- Dairy ----
  {
    id: 'pk-paneer', name: 'Paneer', ur: 'پنیر', roman: 'paneer', aliases: ['paneer', 'panir', 'indian cottage cheese'],
    group: 'dairy', state: 'fresh, full fat, as sold',
    label: { code: '8901262180016', name: 'Amul Malai Paneer', read: '2026-12-23', per100: { kcal: 314, protein: 20, carbs: 4.5, fat: 25, sugars: 4.5, satFat: 15, salt: 0.055 } },
    servings: [['portion', '1 portion (about 6 cubes)', 100, 'ایک حصہ'], ['cup', '1 cup, cubes', 120, 'ایک کپ']], servingNote: '1 cup of cubes = 120 g (Swasthi, Palak paneer: 150 g = 1 1/4 cups); the portion is a Lab assumption.', tags: VEG, slots: MAIN,
    halal: ['halal', 'Paneer is set with citric acid, lemon juice or vinegar, not rennet.'],
    note: 'Other full-fat paneers print 250 to 325 kcal per 100 g (Open Food Facts 7613404145067, 7640101098396, 8906020580572; McCance and Widdowson 325); light paneer such as Arla 8 % fat is 168 kcal. The USDA survey paneer (FNDDS 2705740) was not used: it is boiled-down milk with all the milk sugar left in, 22.5 g carbs.',
  },
];
