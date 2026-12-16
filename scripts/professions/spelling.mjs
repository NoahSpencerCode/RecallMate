#!/usr/bin/env node
// Finds British spellings in profession text that learners see: card titles and
// bodies (outside code and math), and the shipped curriculum fields (tier and
// module summaries, module titles, practice titles). Content is American English.
//
//   npm run professions:spelling                      # counts per module, every profession
//   npm run professions:spelling -- guitar --list     # one profession, every hit
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dir = join(root, 'content', 'professions');
const args = process.argv.slice(2);
const list = args.includes('--list');
const only = args.find((a) => !a.startsWith('--'));

const BRITISH = new RegExp(
  '\\b(' +
    [
      'colou?rs?(?<=colours?)', 'colour(ed|ing|ful)', 'behaviou?rs?(?<=behaviours?)', 'analys(e|es|ed|ing)',
      'favour(s|ed|able|ite)?', 'flavours?', 'honours?', 'neighbours?', 'harbours?', 'labours?', 'rumours?',
      'centres?', 'centred', 'metres?', 'litres?', 'fibres?', 'theatres?', 'calibre',
      '(optim|organ|recogn|normal|minim|maxim|util|initial|summar|character|general|quant|serial|synchron|priorit|visual|special|real|emphas|parametr|discret|vector|token|regular|memor|categor|harmon|standard|custom|stabil|equal|synthes|apolog)is(e|es|ed|ing|ation|ations)',
      'modell(ing|ed|er|ers)', 'labell(ed|ing)', 'travell(ed|ing|er|ers)', 'signall(ing|ed)', 'cancell(ed|ing)',
      'levell(ed|ing)', 'fuelled', 'channell(ed|ing)', 'tunnell(ed|ing)', 'counsell(ed|ing|or)',
      'defences?', 'licences?', 'offences?', 'greys?', 'aluminium', 'catalogues?', 'analogue', 'dialogues?',
      'programmes?', 'tyres?', 'whilst', 'amongst', 'judgement', 'fulfil', 'enrol', 'artefacts?', 'sulphur',
      'mould', 'plough', 'cheque', 'storey', 'maths', 'practise(s|d)?', 'practising', 'ageing', 'jewellery',
    ].join('|') +
    ')\\b',
  'gi',
);

/** Text a learner reads, without code and math (identifiers and LaTeX are not prose). */
function prose(text) {
  return String(text ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ');
}

let total = 0;
for (const slug of readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()) {
  if (only && slug !== only) continue;
  const hits = [];
  const curriculumPath = join(dir, slug, 'curriculum.json');
  if (existsSync(curriculumPath)) {
    const c = JSON.parse(readFileSync(curriculumPath, 'utf8'));
    for (const tier of c.tiers ?? []) {
      hits.push(...[['tier ' + tier.tier + ' summary', tier.summary], ['tier ' + tier.tier + ' name', tier.name]].map(([w, t]) => ['curriculum', w, t]));
      for (const m of tier.modules ?? []) {
        hits.push(['curriculum', `${m.slug} title`, m.title], ['curriculum', `${m.slug} summary`, m.summary]);
        for (const p of m.practice ?? []) hits.push(['curriculum', `${m.slug} practice`, p.title]);
      }
    }
  }
  const cardsDir = join(dir, slug, 'cards');
  if (existsSync(cardsDir)) {
    for (const tierDir of readdirSync(cardsDir).sort()) {
      for (const file of readdirSync(join(cardsDir, tierDir)).filter((f) => f.endsWith('.json')).sort()) {
        const data = JSON.parse(readFileSync(join(cardsDir, tierDir, file), 'utf8'));
        for (const card of data.cards ?? []) {
          hits.push([data.module, `${card.id}.title`, card.title], [data.module, `${card.id}.body`, card.body]);
        }
      }
    }
  }
  const perModule = new Map();
  for (const [module, where, text] of hits) {
    const found = prose(text).match(BRITISH);
    if (!found) continue;
    perModule.set(module, [...(perModule.get(module) ?? []), `${where}: ${found.join(', ')}`]);
  }
  for (const [module, lines] of perModule) {
    console.log(`${slug}/${module}: ${lines.length}`);
    if (list) for (const line of lines) console.log(`    ${line}`);
    total += lines.length;
  }
}
console.log(`TOTAL ${total}`);
if (total) process.exitCode = 1;
