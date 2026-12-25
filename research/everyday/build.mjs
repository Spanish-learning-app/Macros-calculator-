#!/usr/bin/env node
// Everyday foods (coverage wave, 2026-12-23, MISTAKES M-18): builds
//   app/data/foods-everyday.js     from spec-javier.mjs, spec-yusuf.mjs, spec-javier2.mjs, spec-yusuf2.mjs, spec-omar.mjs and spec-last-es.mjs (intl-, es-, med-)
//   app/data/foods-pk-everyday.js  from spec-zainab.mjs, spec-zainab2.mjs, spec-omar-pk.mjs and spec-last-pk.mjs (pk-)
//   node research/everyday/build.mjs && node research/check-foods.mjs
//
// A spec line holds facts about the food, never nutrient numbers for table foods: those are read
// from the USDA index (research/usda.mjs) by FDC id. One source per food, exactly one of:
//   usda: 167762                     the same food in USDA                  -> method direct, grade A
//   usda + grade: 'B', why: '…'      a generic or survey version of it      -> method direct, grade B
//   usda + analogue: '…'             a close stand-in, and why it is close  -> method analogue, grade C
//   label: { code, name, read, per100 | per100ml + density }  a packet, as printed (Open Food Facts)
//   ifct: 'I002' | cofid: '11-842'   the food in the Indian (IFCT 2017) or British (CoFID 2021) table,
//                                    read from research/zainab/ifct-table1.json or research/cache/cofid
//                                    (grade A, or grade: 'B' with why)
//   recipe: { lines: [[fdcId, grams, 'what', { sodium: 22 }?]], cookedG, addedFatG, refs: [[title, url]], why }
//                                    the optional 4th item corrects one table value for this ingredient
//                                    worked out from ingredients            -> method recipe, grade C
//                                    (a sheet is written to research/recipes/<id>.md)
import fs from 'node:fs';
import path from 'node:path';
import { usda, cofid, toPer100g, r1, atwater, ROOT } from '../javier/lib.mjs';
import { stampReview } from '../review/reviewed.mjs';

const KEYS = [
  'id', 'name', 'shortName', 'nameUr', 'nameRoman', 'aliases', 'group', 'style', 'family', 'state',
  'per100g', 'addedFatPer100g', 'servings', 'pack', 'tags', 'slots', 'halal', 'source',
];
const SPEC_KEYS = new Set([
  'id', 'name', 'short', 'ur', 'roman', 'aliases', 'group', 'style', 'family', 'state', 'usda',
  'ifct', 'cofid', 'grade', 'why', 'analogue', 'label', 'recipe', 'zeroFiber', 'servings', 'servingNote', 'pack',
  'tags', 'slots', 'halal', 'note',
]);
const fail = (id, text) => { throw new Error(`${id}: ${text}`); };

const carbNote = (u) =>
  u.fiber > 0
    ? `USDA carbs by difference ${u.carbsDiff} − fibre ${u.fiber} = ${r1(u.carbs)} g available.`
    : `USDA carbs by difference ${u.carbsDiff} g (no fibre), used as available carbs.`;

function fromLabel(id, l) {
  const v = l.per100 ?? l.per100ml;
  if (!v || !l.code || !l.name || !/^\d{4}-\d\d-\d\d$/.test(l.read ?? '')) fail(id, 'label needs code, name, read and per100 or per100ml');
  if (l.per100ml && !(l.density > 0)) fail(id, 'per100ml needs a density (g/ml)');
  const k = l.per100ml ? 1 / l.density : 1;
  const n = (x) => (x == null ? null : x * k);
  const p = toPer100g({ kcal: n(v.kcal), protein: n(v.protein), carbs: n(v.carbs), fat: n(v.fat), fiber: n(v.fiber ?? 0), sugars: n(v.sugars), satFat: n(v.satFat), sodium: v.salt == null ? null : n(v.salt * 400) });
  const notes = [v.fiber == null ? 'Fibre not on the label; 0 used.' : '', l.per100ml ? `Label per 100 ml ÷ ${l.density} g/ml.` : '', 'Values as printed on the packet.'].filter(Boolean).join(' ');
  return { per100g: p, citation: `Label ${l.name} (Open Food Facts ${l.code}, read ${l.read})`, method: 'label', confidence: 'B', notes };
}

let ifctRows = null;
function fromTable(s) {
  const grade = s.grade ?? 'A';
  if (grade !== 'A' && !s.why) fail(s.id, 'grade B needs why');
  if (s.cofid) {
    const c = cofid(s.cofid);
    const noFibre = c.fiber > 0 ? `fibre = ${c.fiberKind} fibre.` : 'no fibre figure, 0 used.';
    return { per100g: toPer100g(c), citation: `${c.src} ${c.description}`, method: 'direct', confidence: grade, notes: [`CoFID carbohydrate is available carbohydrate; ${noFibre}`, s.why ?? ''].filter(Boolean).join(' ') };
  }
  ifctRows ??= new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'research', 'zainab', 'ifct-table1.json'), 'utf8')).map((r) => [r.code, r]));
  const r = ifctRows.get(s.ifct);
  if (!r) fail(s.id, `IFCT ${s.ifct} not found`);
  return { per100g: toPer100g(r), citation: `IFCT 2017 ${r.code}`, method: 'direct', confidence: grade, notes: [`IFCT 2017 Table 1 "${r.name}" (via research/zainab/ifct-table1.json); ${r.kJ} kJ ÷ 4.184, available carbohydrate.`, s.why ?? ''].filter(Boolean).join(' ') };
}

function fromRecipe(s) {
  const { lines, cookedG, addedFatG = 0, refs = [], why } = s.recipe;
  if (!lines?.length || !(cookedG > 0) || refs.length < 2 || !why) fail(s.id, 'recipe needs lines, cookedG, 2+ refs and why');
  const sum = { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, satFat: 0, sodium: 0 };
  const rows = lines.map(([fdc, g, what, fix]) => {
    const u = { ...usda(fdc), ...fix };
    for (const k of Object.keys(sum)) sum[k] += ((u[k] ?? 0) * g) / 100;
    const fixed = fix ? `; used here with ${Object.entries(fix).map(([k, x]) => `${k} ${x}`).join(', ')}` : '';
    return `| ${what} | ${g} | ${u.src} (${u.description})${fixed} |`;
  });
  const per = Object.fromEntries(Object.entries(sum).map(([k, x]) => [k, (x * 100) / cookedG]));
  const p = toPer100g(per);
  const md = `# ${s.name}\n\nWritten by \`research/everyday/build.mjs\` from the spec; edit the spec, not this file.\n\n| Ingredient | g | Food table |\n|---|---|---|\n${rows.join('\n')}\n\n- Raw total: ${r1(lines.reduce((a, [, g]) => a + g, 0))} g. Weight as served: ${cookedG} g. Added fat: ${addedFatG} g.\n- Per 100 g: ${p.kcal} kcal, protein ${p.protein} g, carbs ${p.carbs} g, fat ${p.fat} g, fibre ${p.fiber} g.\n- Why this version: ${why}\n\n## References\n\n${refs.map(([t, u]) => `- ${t}: ${u}`).join('\n')}\n`;
  fs.writeFileSync(path.join(ROOT, 'research', 'recipes', `${s.id}.md`), md);
  return { per100g: p, addedFatPer100g: r1((addedFatG * 100) / cookedG), citation: `Recipe R-${s.id} (research/recipes/${s.id}.md)`, method: 'recipe', confidence: 'C', notes: `Worked out from ingredients (${refs.length} published recipes); weight as served ${cookedG} g. ${why}` };
}

function record(s, { reviewer, date }) {
  for (const k of Object.keys(s)) if (!SPEC_KEYS.has(k)) fail(s.id, `unknown spec key "${k}"`);
  if ([s.usda, s.ifct, s.cofid, s.label, s.recipe].filter(Boolean).length !== 1) fail(s.id, 'needs exactly one of usda, ifct, cofid, label, recipe');
  let x;
  if (s.usda) {
    const u = usda(s.usda);
    const p = toPer100g(u);
    if (s.zeroFiber) p.fiber = 0;
    const survey = /FNDDS/.test(u.src);
    const grade = s.analogue ? 'C' : (s.grade ?? 'A');
    if (grade === 'A' && survey) fail(s.id, 'a survey (FNDDS) food is grade B at best: set grade and why');
    if (grade !== 'A' && !s.analogue && !s.why) fail(s.id, 'grade B needs why');
    x = { per100g: p, citation: u.src, method: s.analogue ? 'analogue' : 'direct', confidence: grade, notes: [`${u.description}.`, carbNote(u), s.analogue ? `Stand-in: ${s.analogue}` : '', s.why ?? ''].filter(Boolean).join(' ') };
  } else if (s.ifct || s.cofid) x = fromTable(s);
  else x = s.label ? fromLabel(s.id, s.label) : fromRecipe(s);
  const p = x.per100g;
  const at = atwater(p);
  if (p.kcal > 20 && Math.abs(at - p.kcal) / p.kcal > 0.25) fail(s.id, `energy check: ${p.kcal} kcal vs ${Math.round(at)} from macros`);
  const servings = s.servings.map(([id, label, grams, labelUr], i) => ({ id, label, ...(labelUr ? { labelUr } : {}), grams, ...(i === 0 ? { default: true } : {}) }));
  const rec = {
    id: s.id, name: s.name, shortName: s.short, nameUr: s.ur, nameRoman: s.roman, aliases: s.aliases, group: s.group, style: s.style, family: s.family, state: s.state,
    per100g: p, addedFatPer100g: x.addedFatPer100g, servings, pack: s.pack, tags: s.tags, slots: s.slots,
    halal: Array.isArray(s.halal) ? { status: s.halal[0], reason: s.halal[1] } : { status: s.halal ?? 'halal' },
    source: { citation: x.citation, method: x.method, confidence: x.confidence, reviewer, date, notes: [x.notes, s.servingNote ? `Servings: ${s.servingNote}` : '', s.note ?? ''].filter(Boolean).join(' ') },
  };
  for (const k of Object.keys(rec)) if (rec[k] === undefined) delete rec[k];
  return stampReview(rec);
}

const q = (s) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, ' ')}'`;
const lit = (v) => {
  if (Array.isArray(v)) return `[${v.map(lit).join(', ')}]`;
  if (v && typeof v === 'object') return `{ ${Object.entries(v).map(([k, x]) => `${/^[A-Za-z_]\w*$/.test(k) ? k : q(k)}: ${lit(x)}`).join(', ')} }`;
  return typeof v === 'string' ? q(v) : String(v);
};
const js = (r) => `  {\n${KEYS.filter((k) => r[k] !== undefined).map((k) => (k === 'servings' ? `    servings: [\n${r.servings.map((s) => `      ${lit(s)},`).join('\n')}\n    ],` : `    ${k}: ${lit(r[k])},`)).join('\n')}\n  },`;

for (const [specs, file, what] of [
  [['spec-javier.mjs', 'spec-yusuf.mjs', 'spec-javier2.mjs', 'spec-yusuf2.mjs', 'spec-omar.mjs', 'spec-last-es.mjs'], 'foods-everyday.js', 'Everyday foods: fruit, vegetables, drinks, snacks, sweets, cheese, meat, fish and takeaway'],
  [['spec-zainab.mjs', 'spec-zainab2.mjs', 'spec-omar-pk.mjs', 'spec-last-pk.mjs'], 'foods-pk-everyday.js', 'More Pakistani dishes, breads, sweets and vegetables'],
]) {
  const parts = await Promise.all(specs.map((spec) => import(`./${spec}`)));
  const records = parts.flatMap(({ default: list, meta }) => list.map((s) => record(s, meta)));
  const owners = [...new Set(parts.map(({ meta }) => meta.owner))].join(' and ');
  fs.writeFileSync(path.join(ROOT, 'app', 'data', file), `// ${what}.\n// Owner: ${owners} (Nutrition Lab). Reviewed by Dr. Ayesha Siddiqui.\n// Record format: docs/NUTRITION.md. Values per 100 g as eaten.\n// Generated by research/everyday/build.mjs from ${specs.join(' and ')} (edit the spec and rerun).\n\nexport default [\n${records.map(js).join('\n')}\n];\n`);
  console.log(`${file}: ${records.length} records`);
}
