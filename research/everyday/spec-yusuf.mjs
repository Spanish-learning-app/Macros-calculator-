// Everyday sweets, cheese, meat, fish, takeaway and sauces: Yusuf's list (format: research/everyday/build.mjs).
export const meta = { owner: 'Yusuf Benali', reviewer: 'yusuf', date: '2026-12-23' };

export default [
  {
    id: 'intl-chocolate-dark', name: 'Dark chocolate', aliases: ['chocolate', 'dark chocolate', 'chocolate negro', 'xocolata negra', 'chocolate bar'],
    group: 'sweet-dessert', state: 'as sold', usda: 2710336, grade: 'B', why: 'USDA survey average for dark chocolate, so a 70-85 % bar has less sugar and more fat than this.',
    servings: [['squares', '2 squares', 20], ['bar', '1 bar (100 g)', 100]], servingNote: 'a 100 g bar of 10 double squares.',
    tags: ['international', 'vegetarian'], slots: ['snacks', 'evening'],
  },
];
