#!/usr/bin/env node
// Prints the cards of one or more sample files (from sample.mjs --out) in a
// readable form, for audits.
//
//   node scripts/professions/print-sample.mjs sample.json [more.json …]
import { readFileSync } from 'node:fs';

for (const path of process.argv.slice(2)) {
  const { sample } = JSON.parse(readFileSync(path, 'utf8'));
  for (const { module, card: c } of sample) {
    const tags = [c.kind, `d${c.difficulty}`, c.checkpoint ? 'checkpoint' : '', c.unit ? `unit ${c.unit}` : ''].filter(Boolean);
    console.log(`\n######## ${module} / ${c.id}  [${tags.join(', ')}]`);
    console.log(`TITLE: ${c.title}`);
    console.log(`BODY:\n${c.body}`);
    if (c.answer !== undefined) {
      console.log(
        `ANSWER: ${JSON.stringify(c.answer)}  ACCEPTED: ${JSON.stringify(c.acceptedAnswers ?? [])}  DISPLAY: ${JSON.stringify(c.answerDisplay ?? null)}`,
      );
    }
    if (c.refs?.length) console.log(`REFS: ${c.refs.join(' | ')}`);
    if (c.asOf) console.log(`AS OF: ${c.asOf}`);
  }
}
