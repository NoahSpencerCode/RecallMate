#!/usr/bin/env node
// Applies exact-text fixes to profession cards from a JSON list, failing loudly
// when a pattern is missing (so a fix never silently does nothing).
//
//   node scripts/professions/fix-cards.mjs fixes.json
//
// fixes.json: [{ "file": "content/professions/…/<module>.json", "id": "card-id",
//                "field": "body", "from": "old text", "to": "new text" }]
// - String fields (title, body, answer…): replaces the first occurrence of `from`.
// - List fields (refs, acceptedAnswers, tags): `from`/`to` replaces the element
//   equal to `from`; `add` appends (creating the list if the card has none).
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const fixesPath = process.argv[2];
if (!fixesPath) {
  console.error('Usage: fix-cards.mjs fixes.json');
  process.exit(1);
}
const fixes = JSON.parse(readFileSync(fixesPath, 'utf8'));
const files = new Map();
for (const fix of fixes) {
  const path = join(root, fix.file);
  if (!files.has(path)) files.set(path, JSON.parse(readFileSync(path, 'utf8')));
  const card = files.get(path).cards.find((c) => c.id === fix.id);
  if (!card) throw new Error(`No card ${fix.id} in ${fix.file}`);
  const field = fix.field ?? 'body';
  if (fix.add !== undefined) {
    card[field] ??= [];
    if (!Array.isArray(card[field])) throw new Error(`${fix.id}.${field} is not a list`);
    if (card[field].includes(fix.add)) throw new Error(`${fix.id}.${field} already has: ${fix.add}`);
    card[field].push(fix.add);
  } else if (Array.isArray(card[field])) {
    const at = card[field].indexOf(fix.from);
    if (at === -1) throw new Error(`Element not found in ${fix.id}.${field}: ${fix.from}`);
    card[field][at] = fix.to;
  } else {
    if (typeof card[field] !== 'string' || !card[field].includes(fix.from)) {
      throw new Error(`Pattern not found in ${fix.id}.${field}: ${fix.from}`);
    }
    card[field] = card[field].replace(fix.from, fix.to);
  }
  console.log(`fixed ${fix.id}.${field}`);
}
for (const [path, data] of files) writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`);
