// The cartoons of the Logic Script guide, written to
// assets/guides/logic-script/ by: node guides/cartoons/logic-script.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/logic-script/', import.meta.url));

// A card with one monospaced line at x, y.
const card = (x, y, w, text, cls = 'paperf') =>
  `        <rect class="${cls}" x="${x}" y="${y}" width="${w}" height="34" rx="4"/>` +
  `<text class="mono" x="${x + w / 2}" y="${y + 22}" font-size="13" text-anchor="middle">${text}</text>\n`;

// The statement chooses the direction: forward rounds or backward goals.
writeFrame(OUT, '01-directions.svg', {
  title: 'Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 10, 70) +
    card(160, 98, 150, 'implies(...)', 'mintf') +
    '        <path class="ln" d="M318 115 L420 115 M408 107 L420 115 L408 123"/>\n' +
    '        <text class="hand" x="368" y="104" font-size="15" text-anchor="middle">round after round</text>\n' +
    card(270, 168, 150, 'implied_by(...)', 'skyf') +
    '        <path class="ln" d="M262 185 L160 185 M172 177 L160 185 L172 193"/>\n' +
    '        <text class="hand" x="210" y="212" font-size="15" text-anchor="middle">when a goal asks</text>\n' +
    character('mind', 480, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 80, lines: ['Which way does', 'a rule run?'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 550, lines: ['The statement', 'says which.'] }),
});

// A negation waits until what it inspects is final.
writeFrame(OUT, '02-negation.svg', {
  title: 'Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.',
  body: GROUND + character('mind', 10, 70) +
    '        <path class="hif" d="M196 104 L244 104 L220 144 Z"/><path class="paperf" d="M196 184 L244 184 L220 144 Z"/>\n' +
    '        <path class="ln" d="M190 100 L250 100 M190 188 L250 188"/>\n' +
    card(276, 128, 160, 'not(hold(X))') +
    character('checker', 480, 70) +
    bubble({ x: 20, y: 14, w: 270, h: 56, tx: 90, lines: ['I ask what is absent', 'only when it is final.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 550, cls: 'handok', lines: ['And I check that', 'nothing was missing.'] }),
});
