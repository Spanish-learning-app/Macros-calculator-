// Third wave: what the last word audit still missed (format: research/everyday/build.mjs; list: team/briefs/s4-wave3.md).
export const meta = { owner: 'Yusuf Benali', reviewer: 'yusuf', date: '2026-12-24' };

const R = '2026-12-24';
const f = (id, name, aliases, group, state, src, servings, halal, slots, extra = {}) => {
  const { tags = [], ...rest } = extra;
  return { id, name, aliases, group, state, ...src, servings, halal, slots, tags: ['international', ...tags], ...rest };
};
const A = (usda) => ({ usda });
const B = (usda, why) => ({ usda, grade: 'B', why });
const L = (code, name, per100) => ({ label: { code, name, read: R, per100 } });
const n = (kcal, protein, carbs, fat, fiber, sugars, satFat, salt) => ({ kcal, protein, carbs, fat, fiber, sugars, satFat, salt });

const SURVEY = 'USDA survey average; a shop or home version will differ.';
const veg = ['vegetarian'];
const vegan = ['vegetarian', 'vegan'];
const veggieEgg = ['vegetarian', 'contains-egg'];
const MEAT = ['halal', 'Assumes halal meat (from a halal butcher in Spain).'];
const sweet = ['snacks', 'evening'];
const meal = ['lunch', 'dinner'];
const bf = ['breakfast', 'evening'];
const meat = (id, name, aliases, src, extra = {}) => f(id, name, aliases, 'meat-fish', 'cooked', src,
  [['portion', '1 portion', 120], ['small', '1 small portion', 80], ['large', '1 large portion', 180]], MEAT, meal, extra);
const fishy = (id, name, aliases, src, group, extra = {}) => f(id, name, aliases, 'meat-fish', 'cooked', src, group, 'halal', meal, extra);

// Household measures (docs/NUTRITION.md 5.1): grams = ml x density.
const K = (d) => [
  ['katori', '1 katori (medium, 200 ml)', Math.round(200 * d), 'کٹوری'],
  ['katori-small', '1 small katori (155 ml)', Math.round(155 * d), 'چھوٹی کٹوری'],
  ['katori-large', '1 large katori (360 ml)', Math.round(360 * d), 'بڑی کٹوری'],
  ['tbsp', '1 tablespoon (chamach)', Math.round(15 * d * 10) / 10, 'بڑا چمچ'],
];
const rc = (lines, cookedG, addedFatG, refs, why) => ({ recipe: { lines, cookedG, addedFatG, refs, why } });
const ff = (title, slug) => [`Food Fusion, ${title}`, `https://www.foodfusion.com/recipe/${slug}/`];
const sw = (title, slug) => [`Swasthi's Recipes, ${title}`, `https://www.indianhealthyrecipes.com/${slug}/`];
const vr = (title, slug) => [`Veg Recipes of India, ${title}`, `https://www.vegrecipesofindia.com/${slug}/`];
const pk = (id, name, ur, roman, aliases, group, state, src, servings, halal, extra = {}) => {
  const { tags = [], slots = ['lunch', 'dinner'], ...rest } = extra;
  return { id, name, ur, roman, aliases, group, state, ...src, servings, halal, slots, tags: ['pakistani', ...tags], ...rest };
};
const gravy = 'katori of curry taken as 1 g/ml.';
// USDA ids used in the recipes.
const I = {
  oil: 171411, ghee: 171314, butter: 173430, onion: 170000, tomato: 170457, potato: 170026, peas: 170419, carrot: 170393,
  cauliflower: 169986, capsicum: 170427, ginger: 169231, sugar: 169655, maida: 169761, atta: 168893, suji: 168933,
  rice: 169756, chana: 173756, thigh: 173627, breast: 171077, beef: 171206, lamb: 172481, egg: 171287, yogurt: 171284,
  milk: 171265, cream: 170859, mozzarella: 170845, cornstarch: 169698, almonds: 170567, cashews: 170162,
  raisins: 168165, coconut: 170170, phyllo: 172791, olives: 169096, karela: 168393, bhindi: 169260, lemon: 167747,
  roll: 172793, lettuce: 2346388, mayo: 171009, salt: 173468, cumin: 170923, chilli: 170932,
};
const li = (rows) => rows.map(([k, g, what]) => [I[k], g, what]);
const CHEESE = ['check', 'Cheese can be made with animal rennet (cuajo) of unstated origin; ask, or look for cuajo microbiano.'];
const HALAL_MEAT = MEAT;

export default [
  // ---------- Meat and fish ----------
  meat('intl-duck-roast', 'Duck, roast, no skin', ['duck', 'roast duck', 'pato', 'pato asado', 'ànec', 'batakh'], A(172411), { short: 'Roast duck' }),
  meat('intl-rabbit', 'Rabbit, roast', ['rabbit', 'conejo', 'conejo asado', 'conill', 'khargosh'], A(172522)),
  meat('intl-veal', 'Veal, lean, roast or grilled', ['veal', 'ternera blanca', 'filete de ternera lechal', 'vedella blanca'], A(175274), { short: 'Veal' }),
  fishy('intl-trout', 'Trout, cooked', ['trout', 'trucha', 'truita de riu'], A(173718), [['fillet', '1 fillet', 120], ['two', '2 fillets', 240]], { tags: ['seafood-fish'] }),
  fishy('intl-lobster', 'Lobster, boiled, meat only', ['lobster', 'bogavante', 'langosta', 'llamàntol', 'llagosta'], A(174209), [['half', 'meat of half a lobster', 75], ['whole', 'meat of 1 lobster', 150]], { tags: ['seafood-other'], short: 'Lobster' }),
  f('intl-corned-beef', 'Corned beef (tinned)', ['corned beef', 'tinned beef', 'canned beef', 'bully beef', 'vacuno en lata'], 'meat-fish', 'tinned, as sold', L('8410877121012', 'JSP Corned beef', n(227, 22, 1, 15, null, 1, 7.4, 2.2)),
    [['quarter', 'a quarter of a 340 g tin', 85], ['half', 'half a 340 g tin', 170], ['slice', '1 slice', 30]], ['check', 'Tinned beef from Brazil or Argentina in a halal shop usually has a halal stamp on the tin; the ones in a normal supermarket often do not. Buy it only with the stamp.'], meal, { tags: ['packaged'], short: 'Corned beef' }),
  f('intl-beef-jerky', 'Beef jerky', ['beef jerky', 'jerky', 'tasajo'], 'meat-fish', 'dried, as sold', L('5900562046926', 'Sokolow High Protein Beef Jerky', n(275, 50, 4.9, 5.5, null, 4.9, 2.6, 4.92)),
    [['handful', '1 small pack (25 g)', 25], ['large', '1 large pack (50 g)', 50]], ['check', 'Meat snack: buy only with a halal seal, and check the marinade for wine or soy sauce with alcohol.'], sweet, { tags: ['packaged', 'gym'], note: 'Spanish labels have 210 to 310 kcal and 36 to 55 g protein; the American kind that is chopped and pressed is much fattier (410 kcal).' }),
  // ---------- Fruit, vegetables, dry goods ----------
  f('intl-passion-fruit', 'Passion fruit', ['passion fruit', 'maracuyá', 'maracuya', 'fruta de la pasión', 'fruit de la passió'], 'fruit', 'raw, pulp and seeds', A(169108),
    [['fruit', '1 fruit, pulp', 18], ['two', '2 fruits', 36]], 'halal', sweet, { tags: vegan }),
  f('intl-endive', 'Endive (escarola)', ['endive', 'escarola', 'escarole', 'endivia', 'endibia'], 'vegetable', 'raw', A(168412),
    [['bowl', '1 bowl', 50], ['large', '1 large salad, assumed', 100]], 'halal', meal, { tags: vegan, note: 'The small closed white heads (endibia) are another plant with the same 17 kcal.' }),
  f('intl-fennel', 'Fennel bulb', ['fennel', 'fennel bulb', 'hinojo', 'fonoll'], 'vegetable', 'raw', A(169385),
    [['half', 'half a bulb', 120], ['bulb', '1 bulb', 230]], 'halal', meal, { tags: vegan }),
  f('intl-bean-sprouts', 'Bean sprouts', ['bean sprouts', 'beansprouts', 'mung sprouts', 'brotes de soja', 'germinados', 'brots de soja'], 'vegetable', 'raw', A(169957),
    [['handful', '1 handful', 50], ['cup', '1 cup', 104]], 'halal', meal, { tags: vegan, note: '"Brotes de soja" in Spain are usually these mung bean sprouts.' }),
  f('es-tomate-seco-aceite', 'Sun-dried tomatoes in oil', ['sun-dried tomatoes', 'sun dried tomatoes', 'sundried tomato', 'tomate seco', 'tomates secos', 'tomàquet sec'], 'condiment', 'in oil, drained', L('8480000160461', 'Hacendado Tomate seco', n(140, 2.9, 7.8, 9.5, 5.7, 5.2, 1.3, 1.9)),
    [['pieces', '3 pieces', 20], ['portion', '1 salad portion', 40]], 'halal', meal, { tags: ['mediterranean', ...vegan, 'packaged'], short: 'Sun-dried tomatoes' }),
  f('intl-sauerkraut', 'Sauerkraut', ['sauerkraut', 'chucrut', 'xucrut', 'choucroute'], 'vegetable', 'tinned or jarred, no added fat', A(169279),
    [['portion', '1 side portion', 70], ['cup', '1 cup', 140]], 'halal', meal, { tags: vegan }),
  f('intl-kimchi', 'Kimchi', ['kimchi', 'kimchee', 'col fermentada coreana'], 'vegetable', 'as sold', A(170392),
    [['portion', '1 side portion', 40], ['cup', '1 cup', 150]], ['check', 'Usually made with fish sauce or salted shrimp (see your seafood setting). Read the label for alcohol, mirin or rice wine, which some jars add.'], meal),
  f('intl-cocoa-powder', 'Cocoa powder, unsweetened', ['cocoa powder', 'cocoa', 'cacao puro', 'cacao en polvo', 'cacau en pols'], 'dry-staple', 'dry', L('8410109115543', 'Valor 100% cacao puro natural', n(339, 25, 17, 11, 34, 1, 6.9, 0.05)),
    [['tbsp', '1 tablespoon', 5], ['two-tbsp', '2 tablespoons', 10]], 'halal', bf, { tags: vegan, short: 'Cocoa powder' }),
  f('intl-milk-powder', 'Milk powder, whole', ['milk powder', 'dry milk', 'leche en polvo', 'llet en pols', 'khushk doodh', 'nido', 'whole milk powder'], 'dry-staple', 'dry powder', A(170876),
    [['tbsp', '1 tablespoon', 8], ['four-tbsp', '4 tablespoons (makes 1 glass of milk)', 32]], 'halal', bf, { tags: veg, short: 'Milk powder', note: 'Whole milk powder; skimmed (desnatada) has about 360 kcal and almost no fat.' }),
  f('intl-soy-textured', 'Textured soy, dry (soja texturizada)', ['textured soy', 'soya chunks', 'soy chunks', 'soja texturizada', 'soia texturitzada', 'tvp', 'nutri soya'], 'dry-staple', 'dry, before soaking', L('8431876290608', 'Carrefour Soja texturizada', n(324, 51, 20, 0.8, 17, 13, 0.2, 0.01)),
    [['portion', '1 portion dry', 40], ['tbsp', '1 tablespoon', 6]], 'halal', meal, { tags: [...vegan, 'gym', 'packaged'], short: 'Textured soy', note: 'Defatted soy, as Carrefour, Hacendado and most soya chunks are. Some organic brands and Luengo keep 7 to 10 g fat (350 to 400 kcal).' }),
  f('intl-fennel-seed', 'Fennel seed (saunf)', ['saunf', 'sonf', 'fennel seed', 'fennel seeds', 'semillas de hinojo'], 'condiment', 'dry seeds', A(171323),
    [['tsp', '1 teaspoon', 2], ['tbsp', '1 tablespoon', 6]], 'halal', sweet, { tags: vegan, short: 'Saunf' }),
  f('intl-acai-pulp', 'Acai pulp, unsweetened', ['acai', 'açaí', 'acai pulp', 'pulpa de acai'], 'fruit', 'frozen pulp, no sugar', L('0818411001413', 'Sambazon Açaí', n(61, 1, 2.2, 4.8, 2.4, 0, 1.1, 0.0775)),
    [['pack', '1 frozen pack (100 g)', 100]], 'halal', bf, { tags: [...vegan, 'packaged'], short: 'Acai pulp', note: 'An acai bowl with syrup, granola and fruit is far higher.' }),
  // ---------- Drinks ----------
  f('intl-juice-cranberry', 'Cranberry juice drink', ['cranberry juice', 'cranberry', 'zumo de arándanos rojos', 'suc de nabius'], 'drink-other', 'sweetened, as sold', A(171903),
    [['glass', '1 glass', 250], ['small', '1 small glass', 200]], 'halal', sweet, { tags: vegan }),
  f('intl-juice-carrot', 'Carrot juice', ['carrot juice', 'zumo de zanahoria', 'suc de pastanaga', 'gajar ka juice'], 'drink-other', '100% juice', A(170491),
    [['glass', '1 glass', 250], ['small', '1 small glass', 200]], 'halal', bf, { tags: vegan }),
  f('intl-matcha-latte', 'Matcha latte, oat drink', ['matcha latte', 'matcha', 'té matcha'], 'drink-tea-coffee', 'ready to drink, sweetened', L('7394376616891', 'Oatly Matcha latte', n(63, 1.1, 8.1, 2.8, 0, 5.4, 0.3, 0.1)),
    [['glass', '1 glass', 250], ['cup', '1 cup', 200]], 'halal', bf, { tags: [...vegan, 'packaged'], short: 'Matcha latte', note: 'A café matcha latte made with cow milk has more protein.' }),
  f('intl-kombucha', 'Kombucha', ['kombucha', 'té kombucha'], 'drink-other', 'as sold', B(2710509, 'USDA survey: sweetened tea, fermented; brands range from about 3 to 30 kcal per 100 ml.'),
    [['bottle', '1 bottle (330 ml)', 330], ['glass', '1 glass', 250]], ['check', 'Fermentation leaves a trace of alcohol, more in some craft brands. Look for "sin alcohol" or "<0,5%" on the bottle, or skip it.'], sweet, { tags: vegan }),
  // ---------- Sweets ----------
  f('intl-twix', 'Twix', ['twix', 'chocolate caramel biscuit bar'], 'sweet-dessert', 'as sold', L('5900951313592', 'Twix', n(493, 4.6, 65, 24, null, 48, 14, 0.39)),
    [['pack', '1 pack (2 fingers)', 50], ['finger', '1 finger', 25]], ['check', 'This label lists whey, a cheese-making by-product, and does not say whether the rennet was animal. No gelatine, E471 or alcohol is listed.'], sweet, { tags: [...veg, 'packaged'] }),
  f('intl-mms-peanut', "M&M's peanut", ["m&m's", 'm&ms', 'mms', 'peanut m&m', 'lacasitos cacahuete'], 'sweet-dessert', 'as sold', L('5000159564595', "M&M's Peanut", n(524, 9.8, 59, 26, 4.5, 53, 11, 0.11)),
    [['bag', '1 bag (45 g)', 45], ['handful', '1 small handful', 20]], ['check', 'The EU label lists the colour E120 (carmine, made from insects), which many Muslims avoid.'], sweet, { tags: ['packaged'] }),
  f('intl-ferrero-rocher', 'Ferrero Rocher', ['ferrero rocher', 'ferrero', 'rocher', 'bombón'], 'sweet-dessert', 'as sold', L('8000500003787', 'Ferrero Rocher', n(603, 8.2, 44.4, 42.7, null, 39.9, 14.1, 0.15)),
    [['one', '1 piece', 12.5], ['three', '3 pieces', 37.5]], ['check', 'This label lists whey, a cheese-making by-product, and does not say whether the rennet was animal. No gelatine, E471 or alcohol is listed.'], sweet, { tags: [...veg, 'packaged'], note: 'Another Ferrero praline, Mon Chéri, contains liqueur.' }),
  f('intl-bounty', 'Bounty (coconut bar)', ['bounty', 'coconut chocolate bar', 'chocolatina de coco'], 'sweet-dessert', 'as sold', L('5000159473200', 'Bounty Minis', n(487, 3.7, 58.9, 25.7, null, 48.2, 21.2, 0.25)),
    [['bar', '1 bar (2 pieces, 57 g)', 57], ['mini', '1 mini', 28.5]], ['check', 'The label lists the emulsifier E-471 and glycerol, both of unstated origin.'], sweet, { tags: [...veg, 'packaged'], short: 'Bounty' }),
  f('intl-frozen-yogurt', 'Frozen yogurt', ['frozen yogurt', 'froyo', 'yogur helado', 'helado de yogur', 'iogurt gelat'], 'sweet-dessert', 'plain, no toppings', B(2705451, SURVEY),
    [['small', '1 small tub', 160], ['medium', '1 medium tub', 300], ['scoop', '1 scoop', 80]], ['check', 'Some frozen yogurts are set with gelatine; ask or read the label.'], sweet, { tags: veg }),
  f('intl-sorbet', 'Fruit sorbet', ['sorbet', 'sorbete', 'sorbet de fruita', 'fruit sorbet'], 'sweet-dessert', 'as served', B(2709314, 'USDA survey average of fruit ices.'),
    [['scoop', '1 scoop', 80], ['two', '2 scoops', 160]], ['check', 'Some sorbets (lemon especially) are made with cava or vodka, and a few use gelatine; ask.'], sweet, { tags: veg }),
  f('intl-cinnamon-roll', 'Cinnamon roll, iced', ['cinnamon roll', 'cinnamon bun', 'rollo de canela', 'caracola de canela', 'rotlle de canyella'], 'biscuit-bakery', 'as sold', { usda: 172799, zeroFiber: true, grade: 'B', why: 'Baked from chilled dough, with icing. USDA has no fibre figure; 0 used. Shop labels run from about 330 to 410 kcal.' },
    [['roll', '1 roll', 90], ['small', '1 small roll', 54]], ['check', 'Bakery dough may contain lard or E-471 of animal origin; ask or read the label.'], bf, { tags: veg, short: 'Cinnamon roll' }),
  f('intl-panna-cotta', 'Panna cotta', ['panna cotta', 'pannacotta'], 'sweet-dessert', 'as sold', L('8435257072272', 'La Lechera Panna Cotta', n(158, 2.6, 16.6, 9, 0.2, 14.6, 6, 0.17)),
    [['pot', '1 pot', 100]], ['check', 'Set with gelatine, often from pork: the Mercadona caramel panna cotta lists "gelatina de cerdo". Look for agar, or a halal gelatine; otherwise avoid.'], sweet, { tags: ['mediterranean', 'packaged'], note: 'A supermarket pot. A restaurant one is mostly cream: labels of that kind have about 290 kcal per 100 g.' }),
  // ---------- Meals and sauces ----------
  f('intl-potato-wedges', 'Potato wedges, fried', ['potato wedges', 'wedges', 'patatas gajo', 'patatas deluxe', 'patates grills'], 'snack-fried', 'coated and fried',
    rc([[170026, 1000, 'potato, with skin'], [169761, 22, 'flour, the part that sticks'], [169698, 23, 'cornflour, the part that sticks'], [171411, 65, 'oil taken up in frying'], [173468, 8, 'salt']], 720, 65,
      [["Fauzia's Kitchen Fun, Fried potato wedges", 'https://fauziaskitchenfun.com/fried-potato-wedges/'], ["Hebbar's Kitchen, Potato wedges", 'https://hebbarskitchen.com/wprm_print/37603']], 'Oil taken up (9 % of the fried weight) and the weight lost in frying are estimates. Oven wedges from a frozen bag have about 165 to 180 kcal.'),
    [['portion', '1 portion', 150], ['small', '1 small portion', 100]], ['halal', 'Potato, flour and oil; a shared fryer in a bar is a separate question.'], meal, { tags: [...veg, 'fried'], short: 'Potato wedges' }),
  f('intl-mozzarella-sticks', 'Mozzarella sticks, fried', ['mozzarella sticks', 'palitos de mozzarella', 'fingers de mozzarella', 'bastonets de mozzarella'], 'snack-fried', 'breaded and fried', B(169015, 'US restaurant average.'),
    [['three', '3 sticks', 132], ['one', '1 stick', 44]], ['check', 'The cheese may be made with animal rennet of unstated origin.'], sweet, { tags: [...veg, 'fried'], short: 'Mozzarella sticks' }),
  f('intl-quiche-cheese', 'Cheese quiche', ['quiche', 'cheese quiche', 'quiche de queso', 'quiche de formatge'], 'fastfood', 'baked, as sold', L('20845940', 'Lidl Chef Select Cheese and onion quiche', n(263, 8.3, 20.8, 16.1, 0.9, 3.3, 8.3, 0.4)),
    [['individual', '1 small quiche', 140], ['slice', 'a quarter of a 400 g quiche', 100]], ['check', 'Pastry may contain lard, the cheese animal rennet, and most quiches in Spain have bacon or ham: ask for a meatless one.'], meal, { tags: [...veggieEgg, 'packaged'], note: 'A home one made with cream and Swiss cheese is richer, about 365 kcal.' }),
  f('intl-quiche-spinach', 'Spinach quiche', ['spinach quiche', 'quiche de espinacas', "quiche d'espinacs"], 'fastfood', 'baked, as sold', L('4056489614203', 'Lidl Chef Select Quiche espinacas', n(235, 5.5, 20.8, 14.1, null, 1.4, 8.1, 0.87)),
    [['individual', '1 small quiche', 140], ['slice', 'a quarter of a 400 g quiche', 100]], ['check', 'Pastry may contain lard and the cheese animal rennet; check there is no bacon.'], meal, { tags: [...veggieEgg, 'packaged'], note: 'A home one made with cream and Swiss cheese is richer, about 300 kcal.' }),
  f('intl-miso-soup', 'Miso soup', ['miso soup', 'miso'], 'soup', 'as served', B(2707455, 'USDA survey recipe: broth, miso, tofu, spring onion.'),
    [['bowl', '1 bowl', 245], ['katori', '1 katori (medium, 200 ml)', 200], ['katori-small', '1 small katori (155 ml)', 155], ['katori-large', '1 large katori (360 ml)', 360], ['tbsp', '1 tablespoon (chamach)', 15]], ['check', 'Ask what the broth is (fish dashi is fine, pork is not); miso can carry added alcohol as a preservative.'], meal),
  f('intl-udon', 'Udon noodles, cooked', ['udon', 'udon noodles', 'fideos udon', 'noodles udon'], 'grain-cooked', 'ready-cooked pack, plain', L('6938306100336', 'Happy Fortunes Fresh Udon', n(150, 4.8, 31.7, 0.4, 3.3, 0.9, 0, 0.2)),
    [['pack', '1 pack (200 g)', 200], ['katori', '1 katori (medium, 200 ml)', 140], ['katori-small', '1 small katori (155 ml)', 109], ['katori-large', '1 large katori (360 ml)', 252], ['tbsp', '1 tablespoon (chamach)', 10.5]], 'halal', meal, { tags: [...vegan, 'packaged'], short: 'Udon noodles' }),
  f('intl-sour-cream', 'Sour cream (nata agria)', ['sour cream', 'nata agria', 'crema agria', 'soured cream'], 'dairy', 'full fat', B(2705614, 'USDA survey average, full fat.'),
    [['tbsp', '1 tablespoon', 15], ['two', '2 tablespoons', 30]], 'halal', meal, { tags: veg, short: 'Sour cream' }),
  f('med-harissa', 'Harissa paste', ['harissa', 'arissa', 'salsa harissa'], 'condiment', 'as sold', L('20839994', '1001 Delights Harissa paste', n(153.2, 5.3, 14.3, 8, 1.4, 11.3, 0.9, 5.3)),
    [['tsp', '1 teaspoon', 7], ['tbsp', '1 tablespoon', 18]], 'halal', meal, { tags: ['middle-eastern', ...vegan, 'packaged'], note: 'The label lists "vinagre de aguardiente" (spirit vinegar), which is vinegar.' }),
  f('med-dolma', 'Stuffed vine leaves (dolma), rice', ['dolma', 'dolmas', 'dolmades', 'stuffed vine leaves', 'stuffed grape leaves', 'hojas de parra rellenas', 'fulles de parra'], 'curry-veg', 'tinned, as sold, cold', L('4056489570875', 'Lidl Hojas de parra rellenas de arroz', n(135, 2, 13.1, 7.6, null, 0.7, 1.2, 1.54)),
    [['four', '4 rolls', 120], ['one', '1 roll', 30], ...K(0.75)], 'halal', meal, { tags: ['middle-eastern', 'mediterranean', ...vegan, 'packaged'], short: 'Dolma', servingNote: '1 roll about 30 g (Divina label: 2 pieces, 60 g).', note: 'The rice kind; some are filled with mince, so look before buying. Home ones with more olive oil have about 170 kcal.' }),

  // ---------- Recipes (R) ----------
  f('med-chicken-tagine', 'Chicken tagine with olives and lemon', ['chicken tagine', 'tagine', 'tajine', 'tajine de pollo', 'tagine de pollo', 'tajín de pollo'], 'curry-meat', 'cooked, as served, bones removed',
    rc(li([['thigh', 700, 'boneless chicken thigh'], ['oil', 45, 'olive oil, 3 tbsp'], ['onion', 150, 'onion'], ['olives', 80, 'green olives'], ['lemon', 30, 'preserved lemon (fresh lemon stands in)'], ['ginger', 10, 'ginger and garlic'], ['salt', 6, 'salt']]), 900, 45,
      [['RecipeTin Eats, Chicken tagine', 'https://www.recipetineats.com/chicken-tagine/'], ['Food.com, Chicken tagine with preserved lemon and olives', 'https://www.food.com/recipe/chicken-tagine-with-preserved-lemon-and-olives-505976']], 'Olive and preserved lemon version; the dried apricot and chickpea version is sweeter.'),
    [['plate', '1 portion, assumed', 300], ['small', '1 small portion', 170], ['katori', '1 katori (medium, 200 ml)', 200], ['katori-small', '1 small katori (155 ml)', 155], ['katori-large', '1 large katori (360 ml)', 360], ['tbsp', '1 tablespoon', 15]], MEAT, meal, { tags: ['middle-eastern', 'mediterranean'], short: 'Chicken tagine' }),
  f('med-kunafa', 'Kunafa (cheese)', ['kunafa', 'kunafah', 'knafeh', 'konafa', 'kanafeh'], 'sweet-dessert', 'baked, with syrup',
    rc(li([['phyllo', 220, 'kataifi pastry (phyllo stands in)'], ['butter', 90, 'butter'], ['mozzarella', 200, 'mozzarella'], ['milk', 60, 'ricotta or cream (milk stands in)'], ['sugar', 170, 'sugar for the syrup and filling']]), 760, 90,
      [ff('Kunafa', 'kunafa'), ['Feel Good Foodie, Knafeh', 'https://feelgoodfoodie.net/recipe/knafeh/']], 'Cheese 200 g and syrup sugar between the two recipes; shop trays can be much sweeter.'),
    [['piece', '1 piece (1/8 of a tray)', 95], ['large', '1 cafe portion', 150]], CHEESE, sweet, { tags: ['middle-eastern', ...veg] }),

  pk('pk-zeera-rice', 'Zeera rice (cumin rice)', 'زیرہ رائس', 'zeera chawal', ['zeera rice', 'jeera rice', 'zeera chawal', 'jeera chawal', 'cumin rice', 'arroz con comino'], 'rice-dish', 'cooked, as served',
    rc(li([['rice', 400, 'basmati rice, dry'], ['oil', 40, 'oil or ghee, 3 tbsp'], ['cumin', 6, 'cumin'], ['salt', 8, 'salt']]), 1150, 40,
      [sw('Jeera rice', 'jeera-rice'), vr('Jeera rice', 'jeera-rice-recipe-cumin-rice')], 'About 1 tbsp fat per 130 g dry rice, as both.'),
    K(0.75), 'halal', { tags: ['vegetarian', 'vegan'], servingNote: 'katori of rice taken as 0.75 g/ml.', short: 'Zeera rice' }),
  pk('pk-kabuli-pulao', 'Kabuli pulao (lamb, carrot, raisins)', 'کابلی پلاؤ', 'kabuli pulao', ['kabuli pulao', 'kabuli pulau', 'qabili palau', 'afghani pulao', 'afghan pulao', 'arroz afgano'], 'rice-dish', 'cooked, as served (boneless meat and rice)',
    rc(li([['rice', 500, 'basmati rice, dry'], ['lamb', 320, 'lamb or mutton, boneless weight (about 420 g on the bone)'], ['oil', 110, 'oil, half a cup'], ['onion', 120, 'onion'], ['carrot', 150, 'carrot'], ['raisins', 50, 'raisins'], ['sugar', 35, 'sugar'], ['salt', 14, 'salt']]), 1950, 110,
      [ff('Kabuli pulao', 'kabuli-pulao'), ['SBS Food, Afghan lamb pilaf (Kabuli pulao)', 'https://www.sbs.com.au/food/recipe/afghan-lamb-pilaf-kabuli-pulao/c4jcdkw54']], 'Oil between the two; meat as both, about 400 to 420 g for 500 g rice, counted as on the bone; the weight as served is an estimate.'),
    K(0.78), HALAL_MEAT, { tags: [], servingNote: 'katori about 0.78 g/ml, as the biryani records; a plate is about 2 large katoris.', short: 'Kabuli pulao' }),
  pk('pk-malai-kofta', 'Malai kofta (chicken koftas, cream gravy)', 'ملائی کوفتہ', 'malai kofta', ['malai kofta', 'malai kofte', 'chicken malai kofta', 'albóndigas de pollo en salsa de nata'], 'curry-meat', 'cooked, as served with gravy',
    rc(li([['breast', 500, 'chicken mince'], ['oil', 110, 'oil: taken up in frying plus a quarter cup'], ['onion', 200, 'onion'], ['yogurt', 240, 'dahi'], ['cream', 75, 'cream'], ['ginger', 25, 'ginger garlic'], ['salt', 10, 'salt'], ['chilli', 6, 'spices']]), 1100, 110,
      [ff('Malai kofta', 'malai-kofta'), ['Butter Over Bae, Malai chicken koftey', 'https://butteroverbae.com/malai-chicken-kofta/']], 'Pakistani chicken version (the Indian one is paneer). Oil taken up in frying assumed about 55 g.'),
    K(1), HALAL_MEAT, { servingNote: gravy, short: 'Malai kofta' }),
  pk('pk-karela-gosht', 'Karela gosht (bitter gourd and meat)', 'کریلا گوشت', 'karela gosht', ['karela gosht', 'karelay gosht', 'bitter gourd with meat', 'carne con melón amargo'], 'curry-meat', 'cooked, as served, edible portion',
    rc(li([['beef', 500, 'boneless beef'], ['karela', 500, 'karela'], ['onion', 300, 'onion'], ['tomato', 300, 'tomato'], ['oil', 100, 'oil'], ['ginger', 25, 'ginger garlic'], ['salt', 10, 'salt'], ['chilli', 6, 'spices']]), 1200, 100,
      [['Masala TV, Karelay gosht (Samina Jalil)', 'https://masala.tv/karelay-gosht-recipe/'], ['Masala TV, Karela gosht (Tahir Chaudhary)', 'https://masala.tv/karela-gosht-by-tahir-chaudhary/']], 'Oil between the two (2 tbsp for 300 g meat; half a cup plus frying for 500 g).'),
    K(1), HALAL_MEAT, { servingNote: gravy, short: 'Karela gosht' }),
  pk('pk-bhindi-gosht', 'Bhindi gosht (okra and meat)', 'بھنڈی گوشت', 'bhindi gosht', ['bhindi gosht', 'okra with meat', 'okra gosht', 'carne con okra'], 'curry-meat', 'cooked, as served, edible portion',
    rc(li([['beef', 360, 'boneless weight of 500 g meat on the bone'], ['bhindi', 500, 'bhindi'], ['onion', 250, 'onion'], ['tomato', 180, 'tomato'], ['oil', 60, 'oil, quarter cup'], ['ginger', 20, 'ginger garlic'], ['salt', 8, 'salt'], ['chilli', 6, 'spices']]), 1055, 60,
      [ff('Bhindi gosht', 'bhindi-gosht'), ['Sanjeev Kapoor, Bhindi gosht', 'https://sanjeevkapoor.com/Recipe/Bhindi-Gosht-KhaanaKhazana.html']], 'Both use about 4 tbsp fat for 500 g meat and 500 g bhindi; the meat is counted as on the bone.'),
    K(1), HALAL_MEAT, { servingNote: gravy, short: 'Bhindi gosht' }),
  pk('pk-hot-sour-soup', 'Hot and sour soup', 'ہاٹ اینڈ ساور سوپ', 'hot and sour soup', ['hot and sour soup', 'hot n sour soup', 'hot sour soup'], 'soup', 'cooked, as served',
    B(2707136, 'USDA Chinese restaurant soup; the desi one with chicken and egg is close but varies.'),
    K(1), ['check', 'Chinese restaurants may make it with pork or cooking wine; ask for the chicken one with no wine.'], { tags: ['desi-chinese'], servingNote: 'soup taken as 1 g/ml.' }),
  pk('pk-zinger-roll', 'Zinger paratha roll', 'زنگر پراٹھا رول', 'zinger roll', ['zinger roll', 'zinger paratha roll', 'zinger paratha', 'zingeratha', 'rollo de pollo crujiente'], 'fastfood', 'as served',
    rc(li([['breast', 300, 'chicken strips'], ['maida', 280, 'maida: coating and 4 parathas'], ['cornstarch', 30, 'cornflour'], ['milk', 80, 'milk in the batter'], ['oil', 85, 'oil: taken up in frying and on the parathas'], ['mayo', 60, 'mayonnaise'], ['onion', 60, 'onion'], ['lettuce', 60, 'lettuce'], ['salt', 8, 'salt']]), 880, 85,
      [['Aaj News, zinger recipes', 'https://english.aaj.tv/news/amp/10383319'], ['The Recipes PK, Chicken roll paratha', 'https://www.therecipespk.com/how-to-make-chicken-roll-paratha/']], 'Four rolls; oil uptake and weight as served are estimates.'),
    [['roll', '1 roll', 220, 'ایک رول']], HALAL_MEAT, { tags: ['fried'], short: 'Zinger roll' }),
  pk('pk-panjiri', 'Panjiri', 'پنجیری', 'panjeeri', ['panjiri', 'panjeeri', 'pinjiri', 'panjri'], 'sweet-dessert', 'as served',
    rc(li([['suji', 300, 'suji'], ['atta', 200, 'atta'], ['sugar', 400, 'sugar'], ['ghee', 250, 'desi ghee'], ['almonds', 150, 'almonds and melon seeds'], ['cashews', 100, 'cashews and pistachios'], ['raisins', 70, 'raisins'], ['coconut', 80, 'coconut']]), 1520, 250,
      [ff('Panjeeri', 'panjiri'), vr('Panjiri', 'panjiri-recipe')], 'Between the plain atta recipe and the nut-rich one; gond and makhana left out. Home tins with more nuts and ghee are higher.'),
    [['two-tbsp', '2 tablespoons', 25, 'دو چمچ'], ['katori-small', '1 small katori (155 ml)', 90, 'چھوٹی کٹوری']], 'halal', { tags: ['vegetarian'], slots: ['breakfast', 'evening'] }),
  pk('pk-chole-bhature', 'Chole bhature', 'چھولے بھٹورے', 'cholay bhature', ['chole bhature', 'cholay bhature', 'chole bhatura', 'chana bhatura', 'bhatura', 'bhature'], 'fastfood', 'as served (2 bhature with chole)',
    rc(li([['maida', 190, 'maida'], ['suji', 75, 'suji'], ['yogurt', 120, 'dahi'], ['oil', 83, 'oil in the dough and taken up in frying'], ['chana', 190, 'chickpeas, dry'], ['onion', 200, 'onion'], ['tomato', 200, 'tomato'], ['ghee', 40, 'oil and ghee in the chole'], ['salt', 10, 'salt'], ['chilli', 6, 'spices']]), 1240, 123,
      [vr('Bhatura', 'bhatura-recipe'), sw('Chole masala', 'chole-recipe')], 'Four plates of 2 bhature each; frying uptake assumed 7 g a bhatura.'),
    [['plate', '1 plate (2 bhature and chole), assumed', 310, 'ایک پلیٹ']], 'halal', { tags: ['vegetarian'], slots: ['breakfast', 'lunch'] }),
  pk('pk-pav-bhaji', 'Pav bhaji', 'پاؤ بھاجی', 'pao bhaji', ['pav bhaji', 'pao bhaji', 'paav bhaji'], 'fastfood', 'as served (bhaji with 2 buttered buns)',
    rc(li([['potato', 275, 'potato'], ['peas', 75, 'peas'], ['cauliflower', 80, 'cauliflower'], ['carrot', 60, 'carrot'], ['capsicum', 70, 'capsicum'], ['tomato', 250, 'tomato'], ['onion', 150, 'onion'], ['butter', 75, 'butter in the bhaji and on the pav'], ['oil', 15, 'oil'], ['roll', 320, '8 pav (dinner rolls)'], ['salt', 8, 'salt']]), 1350, 90,
      [ff('Pav bhaji', 'pav-bhaji'), sw('Pav bhaji', 'pav-bhaji-recipe')], 'Four plates; street stalls use more butter.'),
    [['plate', '1 plate (bhaji and 2 pav), assumed', 340, 'ایک پلیٹ']], 'halal', { tags: ['vegetarian'] }),
];
