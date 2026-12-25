#!/usr/bin/env node
// Food label lookups by barcode, from Open Food Facts (Javier Morales, Nutrition Lab).
//   node research/javier/market.mjs off <ean…>
// Raw JSON is cached in research/cache/javier/off/ (not committed). Until 2026-12-25 this script also read Mercadona's
// online shop. The shop's robots.txt keeps automated readers out of that address, so those commands are gone
// (MISTAKES M-29); what we read in October 2026 stays cited in build.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const CACHE = path.join(here, '..', 'cache', 'javier');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function getJson(url, file) {
  if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, 'utf8'));
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'food-data-lookup/1.0' } });
      if (res.ok) {
        const t = await res.text();
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, t);
        return JSON.parse(t);
      }
      if (res.status === 404) return null;
    } catch {
      /* retry */
    }
    await sleep(1500 * (i + 1));
  }
  return null;
}
const OFF_FIELDS = 'code,product_name,brands,nutriments,serving_size,quantity,last_modified_t,ingredients_text_es,ingredients_text';
async function off(ean) {
  const j = await getJson(`https://world.openfoodfacts.org/api/v2/product/${ean}.json?fields=${OFF_FIELDS}`, path.join(CACHE, 'off', `${ean}.json`));
  const p = j?.product;
  if (!p) return console.log(`  OFF ${ean}: not found`);
  const n = p.nutriments || {};
  const g = (k) => n[`${k}_100g`];
  const date = p.last_modified_t ? new Date(p.last_modified_t * 1000).toISOString().slice(0, 10) : '-';
  console.log(`  OFF ${ean} (${p.product_name} | ${p.brands} | ${p.quantity ?? ''} | serving ${p.serving_size ?? '-'} | edited ${date})`);
  console.log(`    per 100 g: kcal ${g('energy-kcal')} kJ ${g('energy-kj') ?? g('energy')} P ${g('proteins')} C ${g('carbohydrates')} sugars ${g('sugars')} F ${g('fat')} sat ${g('saturated-fat')} fibre ${g('fiber')} salt ${g('salt')}`);
  if (!process.env.NOING) console.log(`    ingredients: ${(p.ingredients_text_es || p.ingredients_text || '-').replace(/\s+/g, ' ').slice(0, 400)}`);
}
const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'off') {
  for (const e of args) await off(e);
} else {
  console.log('Usage: node research/javier/market.mjs off <ean…>');
}
