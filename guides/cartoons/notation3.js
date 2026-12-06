// The cartoons of the Notation3 guide, written to assets/guides/notation3/
// by: node guides/cartoons/notation3.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/notation3/', import.meta.url));

// Quill's N3 rule becomes Mind's Logic Script rule.
writeFrame(OUT, '01-rule.svg', {
  title: 'Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 10, 70) +
    '        <g transform="translate(148 104) rotate(-4)"><rect class="mintf" width="172" height="62" rx="5"/>\n' +
    '          <text class="mono" x="10" y="25" font-size="12">{ ?x a :Human }</text>\n' +
    '          <text class="mono" x="10" y="45" font-size="12">  => { ?x a :Mortal }.</text></g>\n' +
    '        <path class="ln" d="M328 150 L358 150 M346 142 L358 150 L346 158"/>\n' +
    '        <g transform="translate(362 150) rotate(3)"><rect class="paperf" width="120" height="44" rx="5"/>\n' +
    '          <text class="mono" x="60" y="27" font-size="13" text-anchor="middle">implies(…)</text></g>\n' +
    character('mind', 490, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 80, lines: ['Braces hold', 'a graph.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['A rule,', 'with a proof.'] }),
});

// Scoped negation ships only the paid order with no hold.
const order = (x, name, note, cls) =>
  `        <rect class="paperf" x="${x}" y="120" width="112" height="72" rx="5"/>\n` +
  `        <text class="hand" x="${x + 56}" y="146" font-size="17" text-anchor="middle">${name}</text>\n` +
  `        <text class="${cls}" x="${x + 56}" y="176" font-size="16" text-anchor="middle">${note}</text>\n`;
writeFrame(OUT, '02-negation.svg', {
  title: 'Three orders: order1 paid and shipped, order2 paid but on hold for an address check, order3 still open. Mind says: ship what is paid and has no hold. Checker says: once every hold is known.',
  body: GROUND + character('mind', 10, 70) +
    order(150, 'order1', 'ship', 'handok') + order(272, 'order2', 'hold', 'handno') + order(394, 'order3', 'open', 'hand') +
    character('checker', 510, 90, 0.85) +
    bubble({ x: 20, y: 14, w: 260, h: 56, tx: 90, lines: ['Ship what is paid', 'and has no hold.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 570, lines: ['Once every hold', 'is known.'] }),
});

// A witness only where none is known: Jo keeps Bob, Ann gets one.
writeFrame(OUT, '03-witness.svg', {
  title: 'Jo\'s card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.',
  cast: ['mind'],
  body: GROUND +
    '        <rect class="paperf" x="30" y="96" width="120" height="44" rx="5"/><text class="hand" x="90" y="124" font-size="17" text-anchor="middle">Jo</text>\n' +
    '        <rect class="mintf" x="200" y="96" width="120" height="44" rx="5"/><text class="hand" x="260" y="124" font-size="17" text-anchor="middle">Bob</text>\n' +
    '        <path class="ln" d="M152 118 L196 118 M184 110 L196 118 L184 126"/>\n' +
    '        <rect class="paperf" x="30" y="168" width="120" height="44" rx="5"/><text class="hand" x="90" y="196" font-size="17" text-anchor="middle">Ann</text>\n' +
    '        <rect class="hif" x="200" y="168" width="120" height="44" rx="5" stroke-dasharray="6 5"/><text class="mono" x="260" y="195" font-size="12" text-anchor="middle">genid:277a…</text>\n' +
    '        <path class="ln" d="M152 190 L196 190 M184 182 L196 190 L184 198"/>\n' +
    '        <text class="hand" x="174" y="108" font-size="14" text-anchor="middle">father</text><text class="hand" x="174" y="180" font-size="14" text-anchor="middle">father</text>\n' +
    character('mind', 470, 70) +
    bubble({ x: 340, y: 14, w: 290, h: 56, tx: 540, lines: ['A witness only where', 'none is known.'] }),
});
