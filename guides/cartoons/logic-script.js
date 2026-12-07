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

// Numbers in the example.
writeFrame(OUT, '07-numbers.svg', {
  title: 'Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.',
  cast: ['mind'],
  height: 234,
  body: `
        <use href="#mind" x="24" y="96" width="92" height="107"/>
        <path class="paperf" d="M20 46 L150 46 Q160 46 160 56 L160 80 Q160 90 150 90 L84 90 L72 102 L72 90 L30 90 Q20 90 20 80 L20 56 Q20 46 30 46 Z"/>
        <text class="hand" x="90" y="75" font-size="20" text-anchor="middle">No surprises.</text>
        <rect class="paperf" x="180" y="12" width="450" height="190" rx="4"/>
        <rect class="skyf" x="196" y="28" width="86" height="34" rx="17"/>
        <text class="hand" x="239" y="51" font-size="18" text-anchor="middle">float</text>
        <text class="mono" x="298" y="50" font-size="14">0.1 + 0.2 = 0.30000000000000004</text>
        <path class="ln thin" d="M196 77 L614 77" stroke-dasharray="3 6"/>
        <rect class="paperf" x="196" y="90" width="86" height="34" rx="17"/>
        <text class="hand" x="239" y="113" font-size="18" text-anchor="middle">decimal</text>
        <text class="mono" x="298" y="112" font-size="14">0.1 + 0.2 = 0.3</text>
        <path class="ln thin" d="M196 139 L614 139" stroke-dasharray="3 6"/>
        <rect class="hif" x="196" y="152" width="86" height="34" rx="17"/>
        <text class="hand" x="239" y="175" font-size="18" text-anchor="middle">integer</text>
        <text class="mono" x="298" y="174" font-size="14">10^20 + 1 = 100000000000000000001</text>
`,
});
