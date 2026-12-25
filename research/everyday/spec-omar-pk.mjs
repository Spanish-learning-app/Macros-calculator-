// Fourth wave, Pakistani sweets that had no usable source before (format: research/everyday/build.mjs).
export const meta = { owner: 'Omar Farooq', reviewer: 'omar', date: '2026-12-25' };

const I = { milk: 171265, sugar: 169655, almonds: 170567, pistachios: 170184, atta: 168893, cornstarch: 169698, ghee: 171314 };
const li = (rows) => rows.map(([k, g, what]) => [I[k], g, what]);
const base = { group: 'sweet-dessert', slots: ['snacks', 'evening'], halal: 'halal', tags: ['pakistani', 'vegetarian'] };

export default [
  {
    ...base, id: 'pk-rabri', name: 'Rabri (thickened sweet milk)', short: 'Rabri', ur: 'ربڑی', roman: 'rabri',
    aliases: ['rabri', 'rabdi', 'rabari', 'rabri doodh', 'lachha rabri'], state: 'as served',
    recipe: {
      lines: li([['milk', 1545, 'whole milk, 1½ litres'], ['sugar', 50, 'sugar, 4 tbsp'], ['almonds', 15, 'almonds'], ['pistachios', 12, 'pistachios']]),
      cookedG: 550, addedFatG: 0,
      refs: [["Swasthi's Recipes, Rabri", 'https://www.indianhealthyrecipes.com/rabri-recipe/'], ['Veg Recipes of India, Rabdi', 'https://www.vegrecipesofindia.com/rabri-recipe/']],
      why: 'The first recipe cooks 6 cups of milk down to 2 cups: about 475 ml at 1.1 g/ml, plus the nuts. It gives 319 kcal for a quarter of the pot, ours 323. Sweet-shop rabri is often cooked down further and is richer.',
    },
    servings: [['portion', '1 portion (¼ of the pot)', 138], ['katori-small', '1 small katori (155 ml)', 171, 'چھوٹی کٹوری'], ['tbsp', '1 tablespoon (chamach)', 16.5, 'بڑا چمچ']],
    servingNote: 'katori taken as 1.1 g/ml.',
  },
  {
    ...base, id: 'pk-sohan-halwa', name: 'Sohan halwa (Multani)', short: 'Sohan halwa', ur: 'سوہن حلوہ', roman: 'sohan halwa',
    aliases: ['sohan halwa', 'sohan halva', 'sohan halwah', 'multani sohan halwa', 'multani halwa', 'hafiz halwa'], state: 'as sold',
    recipe: {
      lines: li([['milk', 500, 'whole milk'], ['sugar', 300, 'sugar'], ['ghee', 130, 'ghee'], ['atta', 60, 'sprouted wheat flour (whole wheat flour stands in)'], ['cornstarch', 40, 'cornflour'], ['almonds', 30, 'almonds'], ['pistachios', 30, 'pistachios']]),
      cookedG: 705, addedFatG: 130,
      refs: [['Eat Healthy 365, Traditional sohan halwa', 'https://eathealthy365.com/traditional-sohan-halwa/'], ['Outlook Traveller, Sohan halwa', 'https://oteats.outlooktraveller.com/recipes/prepare-sohan-halwa-a-rich-and-indulgent-winter-confection'], ['Hafiz Sohan Halwa, Multan: calories and nutrition facts', 'https://hafizhalwa.com/blogs/information/hafiz-sohan-halwa-calories-amp-nutrition-facts']],
      why: 'Home recipes differ a lot: the two here use 220 to 225 g ghee and work out at about 505 and 560 kcal per 100 g. So the ghee is set to match what a Multan maker publishes for its own halwa: 450 to 500 kcal, 22 to 25 g fat and 55 to 60 g carbs per 100 g.',
    },
    servings: [['piece', '1 piece', 40], ['half', 'half a piece', 20]],
    servingNote: 'the label portion of a packed sohan halwa is 40 g (Open Food Facts 0628942972607).',
  },
];
