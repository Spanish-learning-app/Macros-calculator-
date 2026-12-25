// Extra search words for foods that already exist (Sprint 4). Hand-written; owner: Omar.
// Food records are generated from the Lab's files; this is the one place to teach search a word people
// type ("arroz", "chkn breast") without touching a record. app/data/index.js adds the words to the
// food's aliases. "!word" also puts that food first when several share the word ("daal" is masoor, in Spain
// "greek yogurt" is the full-fat griego). Every id must exist and every word must find its food: tests/data/search-words.test.js.

export default {
  // Rice, bread, pasta
  'pk-rice-plain': 'arroz, arroz blanco, arroz cocido, arroz hervido, arròs, arròs blanc, cooked rice, jasmine rice',
  'pk-naan': 'naan bread, plain naan',
  'es-tostada-con-aceite': 'pan tostado con aceite, toast with olive oil',
  'es-pan-barra': 'pan, pan blanco, baguette',
  'intl-bread-white': 'pan blanco, pa blanc, toast bread, pan de sandwich',
  'es-pan-bocadillo': 'bollo de pan, pa de panet',
  'med-pita-bread': 'pita bread, pitta',
  'intl-atta-wholemeal': 'whole wheat flour, harina integral',
  'intl-flour-white': 'harina, flour, wheat flour, harina de trigo',
  'intl-pasta-cooked': 'orzo',
  'intl-spaghetti-bolognese': '!macarrones con carne, macarrones a la boloñesa, pasta with meat sauce, pasta con carne',
  'intl-pancakes': 'crepe, crêpe, crepes, crep',
  'es-pan-integral': 'bran bread',
  'es-pizza-margarita-super': '!pizza margarita, !margherita, !margarita, pizza fresca mercadona, pizza mercadona, pizza de supermercado, supermarket pizza, frozen pizza, pizza congelada',
  // Eggs
  'intl-egg-boiled': 'egs, eg, huevo, huevos, ou, ous, ou dur, poached egg, poached eggs, huevo poché, huevos cocidos',
  'intl-egg-fried': 'half fry, half fry anda, egs, huevo, huevos, huevos fritos, ous ferrats, sunny side up',
  'intl-egg-white-cooked': '!anday ka white, anda white, ande ka white, anday ki safedi, !egg white, !clara de huevo',
  // Chicken, turkey, meat
  'intl-chicken-breast-roasted':
    'pollo, pollastre, pechuga, pechuga a la plancha, pollo a la plancha, pit de pollastre, chkn, chkn breast, chicken, grilled chicken breast',
  'intl-chicken-breast-raw': 'chkn breast raw, pechuga de pollo cruda',
  'intl-chicken-thigh-roasted': 'pollo, pollo asado, roast chicken, contramuslo',
  'intl-chicken-drumstick': 'jamoncito de pollo, leg piece',
  'es-pavo-lonchas':
    'jamón de pavo, jamón cocido de pavo, fiambre de pavo, pechuga de pavo en lonchas, turkey ham, chicken ham, deli turkey',
  'intl-turkey-breast-roasted': 'pechuga de pavo, pavo a la plancha, turkey breast',
  'intl-beef-mince-cooked': 'ground beef, minced beef, carne picada de ternera',
  'intl-mutton-roasted': 'goat meat, goat, bakra, cabrito',
  'intl-lamb-roasted': 'cordero asado, lamb leg',
  'pk-kaleji': 'chicken liver, beef liver, hígado, higaditos',
  'intl-fried-chicken': 'kfc chicken, crispy chicken',
  'intl-burger-beef': 'hamburger, hamburguesa de ternera, homemade burger',
  'med-doner-kebab': '!kebab wrap, chicken kebab wrap, kebab roll',
  // Fish
  'intl-prawns-cooked': '!gambas, !prawns, !shrimp, gambas a la plancha, gambas cocidas',
  'intl-surimi-sticks': 'palitos de cangrejo, crab',
  'es-calamar-plancha': 'calamares, squid',
  // Vegetables and fruit
  'intl-potato-boiled': 'patata cocida, patatas cocidas, patata hervida, patatas hervidas, papa cocida, patata bullida',
  'intl-potato-raw': 'patata cruda',
  'intl-onion': 'shallot, chalota, spring onion, cebolleta, ceba, red onion, cebolla morada',
  'intl-lettuce': 'iceberg, lechuga iceberg, enciam',
  'intl-cabbage-raw': 'red cabbage, lombarda, repollo',
  'intl-courgette-cooked': 'zucchini, calabacín a la plancha',
  'intl-salad-leaves-mixed': 'lambs lettuce, mixed leaves, ensalada verde, green salad',
  'intl-mushrooms-cooked': 'setas, champiñones a la plancha',
  'es-escalivada': 'vegetables, verduras asadas, roast vegetables',
  'pk-mix-sabzi': 'vegetables, mixed vegetables',
  'es-alubias-blancas': 'beans',
  'intl-kidney-beans-tinned': 'beans',
  'intl-baked-beans': 'beans',
  'intl-berries-frozen': 'frutas del bosque',
  // Dairy
  'intl-milk-whole': 'leche, llet, milk',
  'intl-milk-lactose-free': 'leche sin lactosa, llet sense lactosa',
  'intl-cream-cooking': 'heavy cream, nata para cocinar, crème fraîche',
  'intl-skyr': 'skyr natural',
  'es-batido-proteinas': '!batido de proteínas, !protein drink, batido proteico',
  'es-yogur-griego': '!greek yogurt, !greek yoghurt',
  'es-yogur-proteinas-natural': '!yogur proteico, yogur proteico mercadona, yogur de proteínas mercadona, protein yogurt mercadona',
  'intl-dahi': 'yogur natural, iogurt natural, plain yogurt, plain yoghurt',
  // Snacks, nuts, sweets
  'intl-mixed-nuts': 'frutos secos, mix frutos secos, cóctel de frutos secos, fruits secs, trail mix',
  'intl-crisps': 'pringles, chips, lay’s, ruffles',
  'intl-rice-cakes': 'tortitas de arroz con chocolate',
  'intl-doritos': 'cheetos',
  'intl-ice-cream-vanilla': 'magnum, cornetto, polo, ice lolly',
  'intl-jelly': 'gelatinas, jellies',
  // Drinks
  'intl-tea-black': 'té negro',
  'intl-coffee-americano': 'decaf, descafeinado, café americano, filter coffee',
  'intl-cappuccino': 'flat white, capuchino, chai latte',
  'pk-cold-drink-cola': 'soft drink, refresco, cold drink',
  'intl-soda-lemon-lime': 'tónica, tonic, lemon soda, 7 up',
  'es-zumo-naranja-natural': 'zumo, juice',
  // Pakistani
  'pk-chai-doodh-patti-1tsp': '!chai, !tea',
  'pk-chai-half-milk-1tsp': '!chai, !tea, !milk tea, !tea with milk, !té con leche, chai with milk and sugar, chai with sugar, mixed chai',
  'pk-masoor-daal-home': '!daal, !lentils curry, !lentil curry',
  'pk-aloo-bhujia': 'aloo sabzi, aloo ki sabzi, alu sabzi',
  'pk-keema-home': '!qeema, !keema, beef qeema, beef keema, qeema curry',
  'pk-puri': '!halwa puri',
  'pk-chicken-biryani-home': 'biriyani, briyani, biryani rice',
  'pk-chicken-salan-home': 'chicken curry, salan, murgh salan, curry chicken',
  'pk-besan-ladoo': 'laddu, motichoor',
  'pk-kheer': 'phirni, firni',
  'pk-nimbu-pani': 'sikanjabeen, shikanji, lemon water with sugar',
  'pk-chana-daal-restaurant': 'tarka daal, daal tarka',
  'pk-achaar-mixed': 'pickle, pickles, indian pickle',
  // Sauces and basics
  'es-tomate-frito': 'tomato sauce, pasta sauce, pizza sauce, salsa de tomate',
  'es-tomate-triturado': 'tomate concentrado, crushed tomatoes, chopped tomatoes, tinned tomatoes',
  'intl-cooking-oil': 'coconut oil, aceite de coco, vegetable oil, aceite vegetal',
  'intl-vinegar': 'vinagre balsámico, vinegar',
};
