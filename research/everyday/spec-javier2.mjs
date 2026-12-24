// Second wave: sweets, breakfast, drinks and Spanish dishes (format: research/everyday/build.mjs; list: team/briefs/s4-wave2.md).
export const meta = { owner: 'Javier Morales', reviewer: 'javier', date: '2026-12-24' };

const R = '2026-12-24';
const off = (code, name, per100) => ({ code, name, read: R, per100 });
const f = (id, name, aliases, group, state, src, servings, halal, slots, extra = {}) => {
  const { tags = [], ...rest } = extra;
  return { id, name, aliases, group, state, ...src, servings, halal, slots, tags: ['international', ...tags], ...rest };
};
const A = (usda) => ({ usda });
const B = (usda, why) => ({ usda, grade: 'B', why });
const C = (usda, analogue) => ({ usda, analogue });
const T = (cofid, why) => ({ cofid, grade: 'B', why });
const L = (code, name, per100) => ({ label: off(code, name, per100) });
const Lml = (code, name, density, per100ml) => ({ label: { code, name, read: R, density, per100ml } });
const n = (kcal, protein, carbs, fat, fiber, sugars, satFat, salt) => ({ kcal, protein, carbs, fat, fiber, sugars, satFat, salt });

const SURVEY = 'USDA survey average; a shop or home version will differ.';
const BREAD = ['check', 'Spanish sliced bread usually lists the emulsifiers E-471 and E-472e, which can be made from animal fat; made from a bread without them it is fine.'];
const BURGER = ['check', 'Fast-food meat in Spain is rarely halal, and some cheeses use animal rennet.'];
const veg = ['vegetarian'];
const vegan = ['vegetarian', 'vegan'];
const veggieEgg = ['vegetarian', 'contains-egg'];
const fish = ['seafood-fish'];
const sweet = ['snacks', 'evening'];
const meal = ['lunch', 'dinner'];
// Katori servings at one density (g/ml), after the food's own default serving.
const katori = (d) => [
  ['katori', '1 katori (medium, 200 ml)', Math.round(200 * d * 10) / 10],
  ['katori-small', '1 small katori (155 ml)', Math.round(155 * d * 10) / 10],
  ['katori-large', '1 large katori (360 ml)', Math.round(360 * d * 10) / 10],
  ['tbsp', '1 tablespoon (chamach)', Math.round(15 * d * 10) / 10],
];
const bf = ['breakfast', 'evening'];

export default [
  // ---------- Eggs and breakfast ----------
  f('intl-egg-scrambled', 'Scrambled eggs', ['scrambled eggs', 'scrambled egg', 'huevos revueltos', 'revuelto de huevo', 'ous remenats'], 'egg', 'cooked in a little fat', A(172187),
    [['two-eggs', '2 eggs, scrambled', 122], ['one-egg', '1 egg, scrambled', 61], ['three-eggs', '3 eggs, scrambled', 183]], 'halal', ['breakfast', 'dinner'], { tags: veggieEgg, servingNote: 'one large egg scrambled is about 61 g (USDA SR 172187).' }),
  f('es-tortilla-francesa', 'French omelette (tortilla francesa)', ['tortilla francesa', 'french omelette', 'french omelet', 'plain omelette', 'truita a la francesa', 'tortilla de huevo'], 'egg', 'cooked in a little fat', A(172185),
    [['two-eggs', '2-egg omelette', 122], ['one-egg', '1-egg omelette', 61], ['three-eggs', '3-egg omelette', 183]], 'halal', ['breakfast', 'dinner'], { tags: ['spanish', ...veggieEgg], short: 'Tortilla francesa' }),
  f('es-pan-tostado-blanco', 'Toast, white bread (pan tostado)', ['pan tostado', 'white toast', 'toasted bread', 'toast', 'pa torrat', 'torrada'], 'bread', 'toasted, nothing spread on it', A(174925),
    [['slice', '1 slice', 25], ['two', '2 slices', 50]], BREAD, bf, { tags: vegan, short: 'White toast' }),
  f('es-pan-tostado-integral', 'Toast, wholemeal (pan integral tostado)', ['wholemeal toast', 'brown toast', 'whole wheat toast', 'pan integral tostado', 'tostada integral', 'torrada integral'], 'bread', 'toasted, nothing spread on it', A(172689),
    [['slice', '1 slice', 25], ['two', '2 slices', 50]], BREAD, bf, { tags: vegan, short: 'Wholemeal toast', servingNote: 'one toasted slice is 25 g (USDA SR 172689).' }),
  f('intl-pancakes', 'Pancakes, plain', ['pancake', 'pancakes', 'tortitas americanas', 'tortitas', 'hotcakes'], 'bread', 'cooked, no syrup', B(175009, 'USDA home recipe; no fibre figure, so fibre is counted in the carbs.'),
    [['two', '2 pancakes', 76], ['one', '1 pancake', 38]], 'halal', bf, { tags: veggieEgg, servingNote: 'a 10 cm pancake is 38 g (USDA SR 175009).' }),
  // ---------- Sweets and packed ----------
  f('intl-oreo', 'Chocolate sandwich biscuit (Oreo)', ['oreo', 'oreos', 'oreo biscuit', 'galletas oreo', 'chocolate sandwich cookie'], 'biscuit-bakery', 'as sold', L('7622300281182', 'Oreo Original', n(472, 5.6, 67, 19, 2.9, 35, 5.4, 0.75)),
    [['two', '2 biscuits', 22], ['four', '4 biscuits', 44], ['one', '1 biscuit', 11]], 'halal', sweet, { tags: [...veg, 'packaged'], short: 'Oreo' }),
  f('intl-kitkat', 'Chocolate wafer bar (KitKat)', ['kitkat', 'kit kat', 'wafer bar', 'chocolate wafer', 'barquillo de chocolate'], 'sweet-dessert', 'as sold', L('40052397', 'KitKat 4 Fingers', n(510, 6.6, 60.6, 26.1, 2.5, 43.4, 14.7, 0.15)),
    [['bar', '1 bar (4 fingers)', 41.5], ['finger', '1 finger', 10.4]], ['check', 'This label lists whey, a cheese-making by-product, and does not say whether the rennet was animal. No gelatine, E471 or alcohol is listed.'], sweet, { tags: [...veg, 'packaged'], short: 'KitKat' }),
  f('intl-snickers', 'Caramel peanut bar (Snickers)', ['snickers', 'caramel peanut bar', 'peanut chocolate bar', 'chocolatina con cacahuetes'], 'sweet-dessert', 'as sold', L('5000159461122', 'Snickers', n(481, 8.6, 60.5, 22.5, 4.3, 51.8, 7.9, 0.63)),
    [['bar', '1 bar (50 g)', 50], ['mini', '1 mini bar', 20]], ['halal', 'The label ingredients list no gelatine or meat ingredient; it contains milk, peanuts, soya and egg white.'], sweet, { tags: [...veggieEgg, 'packaged'], short: 'Snickers' }),
  f('intl-kinder-bueno', 'Kinder Bueno', ['kinder bueno', 'bueno', 'kinder', 'chocolatina kinder'], 'sweet-dessert', 'as sold', L('4008400320328', 'Kinder Bueno', n(572, 8.6, 49.5, 37.3, null, 41.2, 17.3, 0.27)),
    [['pack', '1 pack (2 bars)', 43], ['bar', '1 bar', 21.5]], 'halal', sweet, { tags: [...veg, 'packaged'] }),
  f('intl-biscuit-digestive', 'Digestive biscuit', ['digestive', 'digestives', 'digestive biscuit', 'galletas digestive', 'galetes digestive'], 'biscuit-bakery', 'as sold', L('8480000140029', 'Hacendado Galletas digestive clásica', n(463, 6.4, 67, 18, 3.7, 17, 1.7, 1.6)),
    [['two', '2 biscuits', 32], ['one', '1 biscuit', 16], ['four', '4 biscuits', 64]], 'halal', bf, { tags: [...vegan, 'packaged'] }),
  // ---------- Drinks ----------
  f('intl-tea-herbal', 'Herbal tea (infusión)', ['herbal tea', 'infusión', 'infusion', 'infusions', 'manzanilla', 'camamilla', 'chamomile tea', 'poleo menta', 'poleo', 'mint tea', 'tila'], 'drink-tea-coffee', 'brewed, no sugar', A(174156),
    [['cup', '1 cup', 200], ['mug', '1 mug', 250]], 'halal', ['evening', 'snacks'], { tags: vegan, short: 'Herbal tea' }),
  f('intl-iced-tea-lemon', 'Iced lemon tea, bottle (Nestea)', ['iced tea', 'ice tea', 'nestea', 'lipton ice tea', 'lemon tea', 'té al limón', 'te limon', 'te frio', 'té frío'], 'drink-other', 'as sold, with sugar', Lml('5449000012913', 'Nestea Limón', 1.02, n(19, 0, 4.5, 0, null, 4.5, 0, 0)),
    [['can', '1 can (330 ml)', 337], ['glass', '1 glass', 255], ['bottle', '1 bottle (500 ml)', 510]], 'halal', ['snacks', 'lunch'], { tags: [...vegan, 'packaged'], short: 'Iced lemon tea' }),
  f('intl-chocolate-white', 'White chocolate', ['white chocolate', 'chocolate blanco', 'xocolata blanca'], 'sweet-dessert', 'as sold', L('8480000125439', 'Hacendado Chocolate blanco fundir', n(549, 7.9, 55, 33, 0, 55, 21, 0.3)),
    [['squares', '2 squares', 20], ['bar', '1 bar (100 g)', 100]], 'halal', sweet, { tags: [...veg, 'packaged'] }),
  f('intl-apple-pie', 'Apple tart (tarta de manzana)', ['apple pie', 'apple tart', 'tarta de manzana', 'pastís de poma'], 'biscuit-bakery', 'as sold', L('8413585017141', 'bonÀrea Tarta de manzana', n(336, 6, 38.2, 17.6, 3.4, 28.3, 2.1, 0.5)),
    [['slice', '1 slice', 100], ['small-slice', '1 small slice', 70]], ['check', 'This label lists glycerine (glicerina) of unstated origin. Other tarts may use lard, E471, a gelatine glaze or a splash of liqueur; check the label or ask.'], sweet, { tags: ['spanish', ...veggieEgg, 'packaged'], short: 'Apple tart', note: 'A Spanish glazed apple tart; an American double-crust apple pie is nearer 240 kcal per 100 g.' }),
  f('med-tiramisu', 'Tiramisu', ['tiramisu', 'tiramisú'], 'sweet-dessert', 'as sold', L('8008207003086', 'Hacendado Tiramisú', n(256, 4.3, 38, 9.4, 1.1, 29, 7.2, 0.1)),
    [['pot', '1 pot (90 g)', 90], ['portion', '1 restaurant portion', 175]], ['not-halal', 'All five Spanish shop tiramisus we read list alcohol: Hacendado, Dhul and Consum list marsala wine, Dia and Reina state 1.85 % alcohol. One made at home with coffee only is fine.'], [], { tags: ['mediterranean', ...veggieEgg, 'packaged'], servingNote: 'the Dia and Reina pots are 90 g; a served piece is 175 g in the USDA survey.', note: 'CoFID 12-476 (10 samples) has 244 kcal; one made with cream cheese and cream has about 350.' }),
  f('intl-chocolate-mousse', 'Chocolate mousse (pot)', ['chocolate mousse', 'mousse de chocolate', 'mousse', 'mousse de xocolata'], 'sweet-dessert', 'as sold', L('8480000683502', 'Hacendado Mousse chocolate', n(178, 4.8, 24, 6.7, 1.4, 23, 4.2, 0.11)),
    [['pot', '1 pot', 70], ['large', '1 restaurant portion', 120]], ['check', 'This label lists gelatine and E471, both of unstated origin; most shop mousses in Spain have gelatine.'], sweet, { tags: ['packaged'], short: 'Chocolate mousse', servingNote: 'one shop mousse is 70 g (UCM, Carbajal 2015).', note: 'A home or restaurant mousse with cream and egg has more fat than this pot.' }),
  f('es-pudding-proteinas', 'Protein pudding (pudding proteínas)', ['protein pudding', 'pudding proteinas', 'pudding proteínas', 'natillas proteicas', 'high protein pudding'], 'dairy', 'as sold', L('8402001025235', 'Hacendado Pudding +Proteínas', n(78, 10, 5, 1.5, null, 4, 1, 0.1)),
    [['pot', '1 pot (120 g)', 120]], ['halal', 'This label lists milk, milk protein, cream, starch, carrageenan and sweetener; no gelatine. Check other brands.'], bf, { tags: ['spanish', ...veg, 'packaged', 'gym'], short: 'Protein pudding' }),
  f('es-cuajada', 'Cuajada', ['cuajada', 'quallada', 'curd dessert'], 'dairy', 'as sold, plain', L('8480000683229', 'Hacendado Cuajada', n(92, 5, 6.4, 5.1, 0, 6.4, 3.5, 0.16)),
    [['pot', '1 pot (125 g)', 125]], ['check', 'This label lists gelatine of unstated origin and rennet (cuajo).'], sweet, { tags: ['spanish', 'packaged'], note: 'Honey or sugar added at the table is extra.' }),
  f('es-palmera', 'Palmera (puff pastry)', ['palmera', 'palmeras', 'palmier', 'ulleres', 'palmera de hojaldre'], 'biscuit-bakery', 'as sold, plain', L('8412438004468', 'La Flor de Antequera Palmeras de hojaldre', n(544, 4.9, 56, 33, null, 24, 18, 0.93)),
    [['small', '1 small palmera', 30], ['large', '1 bakery palmera', 90]], ['check', 'Puff pastry may be made with lard or E471 of animal origin; ask the bakery or read the label.'], bf, { tags: ['spanish', 'packaged'], short: 'Palmera', note: 'A chocolate-covered palmera is similar per 100 g.' }),
  f('med-baklava', 'Baklava', ['baklava', 'baklawa'], 'sweet-dessert', 'as served', T('11-842', 'Seven shop baklavas analysed. The USDA survey recipe has a third less carbohydrate.'),
    [['piece', '1 small piece', 40], ['large', '1 large piece', 80]], ['halal', 'Made with butter, nuts and sugar; a shop one may differ, check the fat used.'], sweet, { tags: ['middle-eastern', 'mediterranean', ...veg], servingNote: 'a USDA survey piece is 80 g; the small shop square is assumed at half.' }),
  // ---------- More drinks and kitchen ----------
  f('intl-juice-pineapple', 'Pineapple juice', ['pineapple juice', 'zumo de piña', 'suc de pinya'], 'drink-other', 'as sold, no added sugar', A(168187),
    [['glass', '1 glass', 250], ['brick', '1 small carton (200 ml)', 208]], 'halal', bf, { tags: vegan }),
  f('intl-juice-tomato', 'Tomato juice', ['tomato juice', 'zumo de tomate', 'suc de tomàquet'], 'drink-other', 'as sold, with salt', A(170458),
    [['glass', '1 glass', 243], ['bottle', '1 small bottle (200 ml)', 207]], 'halal', ['snacks', 'lunch'], { tags: vegan }),
  f('intl-isotonic-drink', 'Isotonic drink (Aquarius)', ['aquarius', 'isotonic', 'isotonic drink', 'sports drink', 'bebida isotónica', 'gatorade', 'powerade'], 'drink-other', 'as sold', Lml('5449000058560', 'Aquarius Limón', 1.02, n(18, 0, 4.4, 0, null, 4.4, 0, 0.06)),
    [['can', '1 can (330 ml)', 337], ['bottle', '1 bottle (500 ml)', 510]], 'halal', ['snacks', 'lunch'], { tags: [...vegan, 'packaged'], short: 'Isotonic drink' }),
  f('es-caldo-pollo', 'Chicken broth, carton (caldo)', ['caldo', 'caldo de pollo', 'chicken broth', 'chicken stock', 'brou', 'brou de pollastre'], 'drink-other', 'as sold, no noodles', L('8402001028823', 'Hacendado Caldo de pollo', n(7, 0.5, 0.5, 0.8, 0.5, 0.5, 0.2, 0.75)),
    [['bowl', '1 bowl', 250], ['cup', '1 cup', 200]], ['check', 'The chicken in supermarket broth is not from halal slaughter. This Hacendado pack also lists beef, and Gallina Blanca caldo casero lists pork fat (grasa de cerdo).'], meal, { tags: ['spanish', 'packaged'], short: 'Chicken broth' }),
  // ---------- Savoury ----------
  f('es-salchichas-pollo-pavo', 'Chicken and turkey sausages', ['turkey sausage', 'chicken sausage', 'chicken sausages', 'salchichas', 'salchicha', 'salchichas de pavo', 'salchichas de pollo', 'frankfurt', 'salsitxes de gall dindi', 'salsitxa de pollastre'], 'meat-fish', 'as sold, cooked sausage', L('8480000530561', 'Hacendado Salchichas de pollo y pavo', n(203, 13.5, 0.8, 16, null, 0.5, 5.3, 2)),
    [['two', '2 sausages', 70], ['one', '1 sausage', 35], ['pack', '1 small pack (200 g)', 200]], ['check', 'Plain salchichas in Spain are usually pork. Chicken and turkey ones are not from halal slaughter unless the pack says halal.'], meal, { tags: ['spanish', 'packaged'], short: 'Turkey sausages' }),
  f('intl-veggie-burger', 'Veggie burger (plant patty)', ['veggie burger', 'vegan burger', 'hamburguesa vegetal', 'heura', 'beyond burger', 'hamburguesa vegana'], 'grill-kebab', 'patty as sold, no bun, no added oil', L('8436615850013', 'Heura Burger', n(185, 19, 3.7, 9.7, 3.2, 0.5, 2.1, 0.98)),
    [['patty', '1 patty (100 g)', 100], ['two', '2 patties', 200]], 'halal', meal, { tags: [...vegan, 'packaged'], short: 'Veggie burger', note: 'A bean or vegetable patty has less protein than this pea-protein one.' }),
  f('es-smoked-salmon', 'Smoked salmon', ['smoked salmon', 'salmón ahumado', 'salmon ahumado', 'salmó fumat', 'lox'], 'meat-fish', 'as sold, sliced', L('2353444003617', 'Hacendado Salmón ahumado', n(171, 22, 0.5, 9.1, null, null, null, 2.56)),
    [['portion', '2 slices', 40], ['pack', '1 pack (100 g)', 100]], 'halal', bf, { tags: ['spanish', ...fish, 'packaged'] }),
  f('es-lenguado-cooked', 'Sole, cooked (lenguado)', ['sole', 'lenguado', 'llenguado', 'flounder', 'lenguado a la plancha'], 'meat-fish', 'cooked (dry heat), no added oil', B(174197, 'USDA flatfish figure for flounder and sole.'),
    [['fillet', '1 fillet', 127], ['two', '2 fillets', 254]], 'halal', meal, { tags: ['spanish', ...fish], zeroFiber: true, short: 'Sole' }),
  f('es-sepia-plancha', 'Cuttlefish (sepia), cooked', ['sepia', 'sepia a la plancha', 'cuttlefish', 'sípia', 'sipia'], 'meat-fish', 'cooked, no added oil', B(172010, 'USDA figure for moist-heat cooked cuttlefish; a la plancha is close, plus the oil used.'),
    [['portion', '1 portion', 150], ['tapa', '1 tapa', 80]], 'halal', meal, { tags: ['spanish', 'seafood-other'], zeroFiber: true, short: 'Sepia' }),
  f('es-emperador-cooked', 'Swordfish, cooked (emperador)', ['swordfish', 'emperador', 'pez espada', 'peix espasa', 'emperador a la plancha'], 'meat-fish', 'cooked (dry heat), no added oil', A(173704),
    [['steak', '1 steak', 130], ['large', '1 large steak', 180]], 'halal', meal, { tags: ['spanish', ...fish], zeroFiber: true, short: 'Swordfish' }),
  f('es-castanas-asadas', 'Roasted chestnuts', ['chestnuts', 'roasted chestnuts', 'castañas', 'castanas asadas', 'castañas asadas', 'castanyes'], 'fruit-dried', 'roasted, peeled', A(170190),
    [['cone', '1 street cone (10 chestnuts)', 84], ['few', '3 chestnuts', 25]], 'halal', sweet, { tags: ['spanish', ...vegan], short: 'Chestnuts' }),
  f('intl-berries-frozen', 'Mixed berries, frozen', ['frutos rojos', 'fruits of the forest', 'mixed berries', 'blackberries', 'blackberry', 'moras', 'frozen berries', 'fruits vermells'], 'fruit', 'frozen, no sugar', L('3560070696932', 'Carrefour Mezcla de frutas del bosque', n(47, 1.4, 7.5, 0.1, 5.3, 5.2, 0, 0.03)),
    [['cup', '1 cup', 140], ['handful', '1 handful', 60]], 'halal', bf, { tags: [...vegan, 'packaged'], short: 'Frozen berries' }),
  f('es-pepinillos', 'Gherkins, pickled', ['gherkins', 'gherkin', 'pickles', 'pickled cucumber', 'pepinillos', 'cogombrets'], 'condiment', 'drained', L('8480000331823', 'Hacendado Pepinillos en vinagre', n(15, 0.9, 2.2, 0.5, 0.8, 0.5, 0.1, 1.7)),
    [['few', '4 small gherkins', 30], ['ten', '10 gherkins', 60]], 'halal', ['snacks'], { tags: ['spanish', ...vegan, 'packaged'], short: 'Gherkins' }),
  f('intl-corn-cakes', 'Corn cakes (tortitas de maíz)', ['corn cakes', 'corn cake', 'tortitas de maíz', 'tortitas de maiz', 'tortas de maiz', 'coquetes de blat de moro'], 'snack-packaged', 'as sold, plain', L('8423207201315', 'Bicentury Tortitas de maíz', n(385, 7.7, 81, 2, 3.1, 1, 0.3, 1.7)),
    [['two', '2 cakes', 15], ['one', '1 cake', 7.6], ['four', '4 cakes', 30]], 'halal', sweet, { tags: [...vegan, 'packaged'], short: 'Corn cakes' }),
  f('es-alubias-blancas', 'White beans, jarred (drained)', ['alubias blancas', 'alubias', 'white beans', 'mongetes', 'judías blancas', 'lobia safed'], 'daal-legume', 'cooked, drained (from a jar)', L('8410505271010', 'Luengo Alubias', n(81, 5.3, 12, 0, 6.1, 0.6, 0, 0.54)),
    [['half-jar', '½ jar, drained (200 g)', 200], ...katori(0.76)], 'halal', meal, { tags: ['spanish', ...vegan, 'packaged'], short: 'White beans' }),
  f('intl-baked-beans', 'Baked beans in tomato', ['baked beans', 'beans in tomato sauce', 'heinz beans', 'alubias con tomate'], 'daal-legume', 'as sold, with sauce', L('50157815', 'Heinz Beanz', n(85, 5.1, 13.6, 0.2, 4, null, null, null)),
    [['half-tin', '½ tin (200 g)', 200], ...katori(1.0)], 'halal', ['breakfast', 'lunch'], { tags: [...vegan, 'packaged'], short: 'Baked beans' }),
  f('es-ensaladilla-rusa', 'Ensaladilla rusa (potato salad)', ['ensaladilla rusa', 'ensaladilla', 'potato salad', 'russian salad', 'ensalada rusa'], 'side-dip', 'as sold, with mayonnaise and tuna', L('8480000807847', 'Hacendado Ensaladilla rusa', n(211, 5.5, 8.3, 17, 1.7, 1.1, 2.6, 0.87)),
    [['tapa', '1 tapa', 100], ...katori(0.95)], 'halal', meal, { tags: ['spanish', 'contains-egg', 'seafood-fish', 'packaged'], short: 'Ensaladilla rusa' }),
  f('es-escalivada', 'Escalivada (roast vegetables)', ['escalivada', 'roasted peppers and aubergine', 'verduras asadas'], 'vegetable', 'as sold, with oil', L('8480000224118', 'Hacendado Escalivada', n(69, 1.2, 5.2, 4.3, null, 4.5, 0.5, 0.69)),
    [['portion', '1 side portion', 100], ['jar', '1 tub (290 g)', 290]], 'halal', meal, { tags: ['catalan', 'spanish', ...vegan, 'packaged'], short: 'Escalivada' }),
  f('intl-sweet-potato-fries', 'Sweet potato fries', ['sweet potato fries', 'boniato frito', 'patatas de boniato'], 'snack-fried', 'oven fries, as sold', L('5391528181483', 'Strong Roots Sweet potato fries', n(157, 2, 21, 6.3, 4, null, null, null)),
    [['portion', '1 portion', 120], ['large', '1 large portion', 180]], ['halal', 'Potato and oil; a shared fryer in a bar is a separate question.'], meal, { tags: [...vegan, 'fried'] }),
  f('intl-onion-rings', 'Onion rings', ['onion rings', 'aros de cebolla', 'anelles de ceba'], 'snack-fried', 'breaded and fried (fast food)', A(170697),
    [['portion', '10 rings', 65], ['large', '1 fast-food bag (18 rings)', 117], ['half', '5 rings', 32.5]], ['halal', 'Onion and batter fried; fast-food fryers may be shared with non-halal items.'], sweet, { tags: [...veg, 'fried'], servingNote: 'USDA SR 170697: a bag of 18 rings is 117 g.' }),
  f('intl-hash-brown', 'Hash brown', ['hash brown', 'hash browns', 'potato patty'], 'snack-fried', 'cooked (fast food)', A(173273),
    [['patty', '1 patty', 53], ['two', '2 patties', 106]], ['halal', 'Potato and oil; fast-food fryers may be shared.'], bf, { tags: [...vegan, 'fried'] }),
  f('intl-ravioli-cheese', 'Cheese ravioli or tortellini, cooked', ['ravioli', 'tortellini', 'cheese ravioli', 'pasta rellena', 'raviolis de queso', 'tortelloni'], 'pasta-dish', 'boiled, no sauce', B(2708767, SURVEY),
    [['portion', '1 portion (cooked)', 160], ['large', '1 large portion', 250]], ['check', 'The cheese may use animal rennet, and many filled pastas in shops have ham; read the label.'], meal, { tags: ['mediterranean', ...veggieEgg], short: 'Cheese ravioli', servingNote: 'USDA survey portion 160 g; half of a 250 g fresh pack weighs about that once boiled.' }),
  f('intl-quesadilla-cheese', 'Cheese quesadilla', ['quesadilla', 'cheese quesadilla', 'quesadillas'], 'fastfood', 'as served', B(2708591, SURVEY),
    [['one', '1 quesadilla', 120], ['half', '½ quesadilla', 60]], ['check', 'Cheese rennet may be animal, and some flour tortillas use lard or E471.'], meal, { tags: veg }),
  f('intl-gyoza-chicken', 'Chicken gyoza (dumplings)', ['gyoza', 'gyozas', 'dumplings', 'chicken dumplings', 'potstickers', 'empanadillas japonesas'], 'fastfood', 'as sold (frozen), before pan-frying', L('3700417302571', 'Ajinomoto Gyozas de pollo y verduras', n(169, 7.5, 19, 6.6, 1.9, 1.6, 1, 1.08)),
    [['five', '5 gyoza', 100], ['ten', '10 gyoza', 200]], ['check', 'The chicken is not from halal slaughter unless the pack says so. Some brands also add rice wine and are not halal: Hacendado (mirin), Dia (mirin and sake).'], meal, { tags: ['packaged'], short: 'Chicken gyoza' }),
  f('intl-double-cheeseburger', 'Double cheeseburger, fast food', ['double cheeseburger', 'cheeseburger', 'doble hamburguesa con queso', 'hamburguesa con queso'], 'fastfood', 'as served', B(173319, 'USDA figure for a regular double cheeseburger.'),
    [['burger', '1 burger', 155]], BURGER, meal, { tags: ['western'], short: 'Double cheeseburger', servingNote: 'USDA SR 173319: one sandwich is 155 g.' }),
  f('med-labneh', 'Labneh', ['labneh', 'labne', 'strained yogurt cheese'], 'dairy', 'as sold, full fat', L('6300900237426', 'Baladna Fresh Labne Full Fat', n(154, 10, 6, 10, null, null, null, null)),
    [['tbsp', '1 tbsp', 20], ['portion', '1 portion', 50]], 'halal', bf, { tags: ['middle-eastern', 'mediterranean', ...veg, 'packaged'] }),
  f('med-baba-ganoush', 'Baba ganoush (aubergine dip)', ['baba ganoush', 'baba ghanoush', 'mutabal', 'aubergine dip', 'paté de berenjena'], 'side-dip', 'as served', B(2710049, 'USDA survey recipe: aubergine, tahini, lemon, oil and garlic.'),
    [['two-tbsp', '2 tbsp', 34], ...katori(1.1)], 'halal', sweet, { tags: ['middle-eastern', 'mediterranean', ...vegan], short: 'Baba ganoush' }),
  // ---------- Kitchen ----------
  f('intl-coconut-milk-tin', 'Coconut milk, tin', ['coconut milk', 'leche de coco', 'llet de coco', 'nariyal ka doodh'], 'condiment', 'as sold, stirred', A(170173),
    [['tbsp', '1 tbsp', 15], ['half-cup', '¼ cup', 57]], 'halal', meal, { tags: vegan, zeroFiber: true, short: 'Coconut milk' }),
  f('intl-margarine', 'Margarine', ['margarine', 'margarina', 'vegetable spread'], 'fat-oil', 'as sold, 60 % fat', L('8480000201966', 'Hacendado Margarina 100 % vegetal', n(540, 0.5, 0.5, 60, null, 0.5, 16, 0.4)),
    [['tsp', '1 tsp', 5], ['tbsp', '1 tbsp', 14]], ['check', 'This label lists E471 (mono- and diglycerides) of unstated origin, as most Spanish margarines do.'], bf, { tags: [...veg, 'packaged'], note: 'Most Spanish margarines have 531 to 544 kcal (59 to 60 % fat); light ones have about 365.' }),
  f('intl-condensed-milk', 'Condensed milk, sweetened', ['condensed milk', 'leche condensada', 'llet condensada'], 'sweet-dessert', 'as sold', A(171275),
    [['tbsp', '1 tbsp', 19], ['tsp', '1 tsp', 7]], 'halal', sweet, { tags: veg, short: 'Condensed milk' }),
  f('intl-whipped-cream', 'Whipped cream (spray)', ['whipped cream', 'squirty cream', 'nata montada', 'nata en spray', 'nata muntada'], 'dairy', 'as sold, from a can', L('8480017635686', 'Dia Nata Spray', n(306, 2.4, 11, 28, 0, 11, 18.9, 0.075)),
    [['swirl', '1 swirl', 15], ['two', '2 swirls', 30]], ['check', 'This label lists the emulsifier E-472b, which can be made from animal fat; Ato and Central Lechera Asturiana list it too.'], sweet, { tags: [...veg, 'packaged'], short: 'Whipped cream', servingNote: 'a tablespoon of cream is 15 g (UCM, Carbajal 2015).' }),
  f('intl-flour-white', 'White wheat flour (maida)', ['wheat flour', 'white flour', 'plain flour', 'flour', 'harina de trigo', 'harina', 'farina', 'maida'], 'dry-staple', 'raw, dry', A(169761),
    [['tbsp', '1 tbsp', 10], ['cup', '1 cup', 125]], 'halal', ['lunch'], { tags: vegan, short: 'White flour' }),
  f('intl-cornflour', 'Cornflour (maize starch)', ['cornflour', 'corn starch', 'cornstarch', 'maizena', 'maicena', 'almidón de maíz'], 'dry-staple', 'raw, dry', A(169698),
    [['tbsp', '1 tbsp', 8], ['tsp', '1 tsp', 5]], 'halal', ['lunch'], { tags: vegan, short: 'Cornflour' }),
  f('intl-french-toast', 'French toast', ['french toast', 'eggy bread', 'tostada francesa'], 'bread', 'fried, no syrup', B(2708335, 'USDA survey French toast: white bread, egg, milk, a little sugar and oil.'),
    [['slice', '1 slice', 65], ['two', '2 slices', 130]], BREAD, bf, { tags: veggieEgg, servingNote: 'USDA survey: one slice is 65 g.' }),
  f('es-torrija', 'Torrija', ['torrija', 'torrijas', 'torradeta de santa teresa', 'spanish french toast'], 'biscuit-bakery', 'fried, sugared, as sold', L('8402001030789', 'Hacendado Torrija', n(284, 3.8, 27.1, 17.6, 0.8, 16, 3.1, 0.3925)),
    [['piece', '1 torrija', 112.5], ['half', '½ torrija', 56]], ['check', 'No ingredient list on record. Some torrijas are soaked in wine instead of milk, and the bread may have E471; ask or read the label.'], bf, { tags: ['spanish', ...veggieEgg, 'packaged'], servingNote: 'label serving 112.5 g.', note: 'Other Spanish torrijas have 240 to 305 kcal.' }),
  f('intl-waffle', 'Waffle (gofre)', ['waffle', 'waffles', 'gofre', 'gofres', 'gofra'], 'biscuit-bakery', 'as sold, sugared, no toppings', L('8431876171099', 'Carrefour Gofre azucarado', n(453, 6.3, 54, 23, 1.5, 24, 12, 0.5)),
    [['waffle', '1 waffle', 55], ['large', '1 large waffle', 110]], ['check', 'This label lists E471 (mono- and diglycerides) of unstated origin. The Hacendado one says vegetable origin.'], bf, { tags: [...veggieEgg, 'packaged'], servingNote: 'one Dia waffle is 55 g, one Hacendado waffle 110 g (labels).', note: 'Most Spanish waffles on Open Food Facts have 410 to 484 kcal. A home one from batter, without pearl sugar, is nearer 300 to 370.' }),
  f('med-lahmacun', 'Lahmacun (Turkish meat flatbread)', ['lahmacun', 'lahmajun', 'lahmacum', 'turkish pizza'], 'bread', 'baked, as served', L('4031759626605', 'Lahmacun Türkische Pizza (Kaliavi)', n(247, 8, 34, 8.5, null, 1.7, 1.7, 1.4)),
    [['one', '1 lahmacun', 180], ['half', '½ lahmacun', 90]], ['check', 'Halal only when the shop or the pack says so. This label (beef) lists glycerine of unstated origin; home-made with halal mince is fine.'], meal, { tags: ['middle-eastern', 'mediterranean', 'packaged'], short: 'Lahmacun', servingNote: 'one piece is 180 g on this and eight other labels.', note: 'About thirty shop lahmacuns on Open Food Facts have 168 to 293 kcal, most of them 227 to 249.' }),
];
