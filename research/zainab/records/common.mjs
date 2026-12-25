// Shared bits for Zainab's record specs.
// Halal is a field, not a tag (rules.js 1.1.0): build.mjs sets halal: { status: 'halal' } unless the
// spec gives one. All of Zainab's records are Pakistani dishes with halal meat or no meat.
export const PK = ['pakistani'];
export const PKV = ['pakistani', 'vegetarian'];
export const PKVG = ['pakistani', 'vegetarian', 'vegan'];
export const MEAL = ['lunch', 'dinner'];

// Densities (g/ml) for katori servings, NUTRITION.md §5.3 / RULES.densityGPerMl, or the food's own
// FNDDS portion weight where stated.
export const D = {
  curry: 1.0, // RULES 'daal' — FNDDS 2707427 Dal / 2706437 Chicken curry, 1 cup = 240 g
  daal: 1.0, // RULES 'daal'
  rice: 0.67, // RULES 'rice-cooked' — FNDDS 2708408, 1 cup = 158 g
  biryani: 0.83, // RULES 'biryani' — FNDDS 2706538, 1 cup = 196 g
  drySabzi: 0.7, // FNDDS 2709946 Okra, cooked, 1 cup = 165 g; 2709899 Cauliflower, cooked, 1 cup = 160 g (237 ml)
  chickpeas: 0.78, // FNDDS 2707415 Chickpeas, from dried, fat added, 1 cup = 185 g
  keema: 0.85, // FNDDS 2706396 Stewed seasoned ground beef (closest analogue to bhuna keema), 1 cup = 200 g
  dryDaal: 0.78, // FNDDS 2707424 Lentils, from dried, fat added, 1 cup = 185 g: dry (bhuna) daal with no free liquid
  milk: 1.03, // RULES 'water-like'
  yogurt: 1.03, // RULES 'yogurt'
  pudding: 1.1, // FNDDS 2705685 Pudding, rice, 1 cup = 260 g
};

// Edible density for bone-in curries: the katori holds bones too, which are not eaten.
export const boneIn = (density, res) => +(density * (1 - (res?.boneShareServed || 0))).toFixed(3);

// One full plate of biryani, edible part (Yusuf, 2026-12-25). Id `full-plate`, not `plate`: the weight is
// published, not a Lab assumption (NUTRITION.md §5.5, gate G23). 350 g = the median one-person portion on 22
// chicken biryani labels (Open Food Facts, read 2026-12-25; middle half 294-400 g) and the chicken biryani in
// the Indian Railways rate list (Business Connect India: "Chicken Biryani 350 gram"; an older list on
// etrain.info gives 270 g of biryani with 80 g of curd beside it).
export const BIRYANI_FULL_PLATE = { id: 'full-plate', label: '1 full plate (350 g), edible part', labelUr: 'ایک پوری پلیٹ', grams: 350 };
export const BIRYANI_PLATE_WHY = 'Full plate 350 g: median one-person portion of 22 chicken biryani labels (Open Food Facts, 250-740 g, read 2026-12-25) and the Indian Railways portion (350 g, https://businessconnectindia.in/?p=79391; an older list says 270 g plus 80 g curd).';
/** Katori servings with the full plate after the large katori (the tablespoon stays last). */
export const withFullPlate = (set) => [...set.slice(0, -1), { ...BIRYANI_FULL_PLATE }, ...set.slice(-1)];

// WhatsApp-style spellings (NUTRITION.md §4.6) to splice into alias lists.
export const SP = {
  salan: ['salan', 'saalan', 'salaan', 'curry', 'shorba'],
  daal: ['daal', 'dal', 'dhal', 'dhaal', 'daal'],
  chawal: ['chawal', 'chaawal', 'chawl', 'rice'],
  roti: ['roti', 'rotti', 'rooti', 'chapati', 'chapatti', 'phulka'],
  chai: ['chai', 'chaye', 'chae', 'chay', 'cha', 'chaai', 'tea'],
  aloo: ['aloo', 'alu', 'aaloo', 'potato'],
  gosht: ['gosht', 'ghosht', 'meat'],
  murgh: ['murgh', 'murg', 'chicken', 'chikan'],
  karahi: ['karahi', 'karai', 'kadai', 'kadhai', 'karhai', 'kadahi', 'karahee'],
  qeema: ['qeema', 'keema', 'kheema', 'qima', 'mince'],
  paratha: ['paratha', 'parontha', 'prantha', 'parata', 'parotha'],
  biryani: ['biryani', 'biryaani', 'bryani', 'biriyani', 'biriani'],
};
export const uniq = (...lists) => [...new Set(lists.flat().map((s) => s.toLowerCase()))];
