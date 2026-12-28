// The book's Logic Markdown cartoons, written to assets/book/logic-markdown/
// by: node book/cartoons/logic-markdown.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/logic-markdown/', import.meta.url));

const mono = (x, y, text, size = 11, more = '') => `          <text class="mono" x="${x}" y="${y}" font-size="${size}"${more}>${text}</text>\n`;
const box = (x, y, ticked) => `          <rect class="paperf" x="${x}" y="${y}" width="14" height="14" rx="2" style="stroke-width:2"/>\n` +
  (ticked ? `          <path class="okl" d="M${x + 2} ${y + 7} L${x + 6} ${y + 12} L${x + 14} ${y}"/>\n` : '');

// One page holds the table, the rule and the checklist.
writeFrame(OUT, '01-page.svg', {
  title: 'Quill holds a page with a table of two passengers, a discount rule and a checklist with Alice ticked and Bob left blank, and says: I only wrote a page. Mind says: and I can run it.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 22, 73) + character('mind', 480, 73) +
    '        <g transform="translate(198 68)"><rect class="paperf" width="232" height="158" rx="6"/>\n' +
    '          <rect class="hif" x="14" y="12" width="204" height="18" style="stroke-width:2"/>\n' +
    '          <path class="ln thin" d="M14 30 V62 H218 V30 M14 46 H218 M116 12 V62"/>\n' +
    mono(24, 25, 'Name') + mono(126, 25, 'Age') + mono(24, 42, 'Alice') + mono(126, 42, '16') + mono(24, 58, 'Bob') + mono(126, 58, '42') +
    mono(14, 84, 'discount(?person)', 12) + mono(14, 102, '- ?age &lt; 18', 12) +
    box(14, 114, true) + mono(38, 126, 'discount(Alice)', 12) + box(14, 134, false) + mono(38, 146, 'discount(Bob)', 12) + '        </g>\n' +
    bubble({ x: 14, y: 8, w: 206, h: 46, tx: 92, lines: ['I only wrote a page.'], size: 18 }) +
    bubble({ x: 456, y: 8, w: 170, h: 46, tx: 550, lines: ['And I can run it.'], size: 18 }),
});

// A changed age makes a ticked box fail.
writeFrame(OUT, '02-box.svg', {
  title: 'Quill has changed the age of Alice from 16 to 18 in the table. The ticked box beside discount(Alice) turns red. Mind says: your page expected a yes.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 22, 73) + character('mind', 480, 73) +
    '        <rect class="paperf" x="180" y="84" width="112" height="60" rx="5"/>\n' +
    '        <text class="hand" x="236" y="106" font-size="16" text-anchor="middle">Alice</text>\n' +
    '        <text class="mono" x="212" y="132" font-size="16" text-anchor="middle">16</text><path class="nol" d="M200 127 L224 127"/>\n' +
    '        <text class="mono" x="258" y="132" font-size="16" text-anchor="middle">18</text>\n' +
    '        <path class="ln" d="M300 122 Q322 130 330 150 M320 144 L331 152 L337 139"/>\n' +
    '        <g transform="translate(262 160)"><rect class="paperf" width="196" height="42" rx="5"/>\n' +
    '          <rect class="nol" x="14" y="12" width="18" height="18" rx="2"/><path class="nol" d="M17 21 L22 26 L32 10"/>\n' +
    mono(46, 26, 'discount(Alice)', 14) + '        </g>\n' +
    bubble({ x: 14, y: 8, w: 236, h: 46, tx: 92, lines: ['It is Alice’s birthday.'], size: 18 }) +
    bubble({ x: 380, y: 8, w: 246, h: 46, tx: 550, cls: 'handno', lines: ['Your page expected a yes.'], size: 18 }),
});

// The step of a proof has the shape of the rule it uses.
writeFrame(OUT, '03-same-shape.svg', {
  title: 'Two cards lie side by side. The rule says discount for a person whose age is under 18. The proof step says discount for Alice, 16 being under 18. Quill says: that is my rule. Checker says: with the values filled in.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 6, 80, 0.94) + character('checker', 506, 80, 0.94) +
    '        <g transform="translate(140 98)"><rect class="mintf" width="172" height="106" rx="5"/>\n' +
    '          <text class="hand" x="12" y="24" font-size="17">rule, line 12</text>\n' +
    mono(12, 50, 'discount(?person)', 12) + mono(12, 70, '- passenger(', 12) + mono(26, 85, '?person, ?age)', 12) + mono(12, 100, '- ?age &lt; 18', 12) + '        </g>\n' +
    '        <path class="ln" d="M317 151 H335 M327 144 L336 151 L327 158"/>\n' +
    '        <g transform="translate(341 98)"><rect class="paperf" width="162" height="106" rx="5"/>\n' +
    '          <text class="hand" x="12" y="24" font-size="17">step</text>\n' +
    mono(12, 50, 'discount(Alice)', 12) + mono(12, 70, '- passenger(', 12) + mono(26, 85, 'Alice, 16)', 12) + mono(12, 100, '- 16 &lt; 18', 12) +
    '          <path class="okl" d="M124 18 L132 27 L148 7"/></g>\n' +
    bubble({ x: 14, y: 12, w: 190, h: 48, tx: 72, lines: ['That is my rule.'], size: 18 }) +
    bubble({ x: 378, y: 12, w: 248, h: 48, tx: 572, lines: ['With the values filled in.'], size: 18 }),
});

// Two umbrellas that look the same have names of their own.
const umbrella = (x, y, handle, label) => `        <g transform="translate(${x} ${y})">\n` +
  '          <path fill="#1d2a44" stroke="#1d2a44" stroke-width="3" stroke-linejoin="round" d="M0 44 Q6 0 50 0 Q94 0 100 44 Q88 34 75 44 Q62 34 50 44 Q38 34 25 44 Q12 34 0 44 Z"/>\n' +
  `          <path class="ln" d="M50 0 V-8"/><path fill="none" stroke="${handle}" stroke-width="6" stroke-linecap="round" d="M50 46 V86 Q50 98 61 98 Q72 98 72 86"/>\n` +
  `          <rect class="hif" x="0" y="108" width="100" height="24" rx="4"/><text class="mono" x="50" y="125" font-size="12" text-anchor="middle">${label}</text></g>\n`;
writeFrame(OUT, '04-umbrellas.svg', {
  title: 'Two black umbrellas that look the same hang side by side, with the name tags #umbrella-1 and #umbrella-2. Quill says: they look the same. Mind says: their names keep them apart.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 22, 73) + character('mind', 480, 73) +
    umbrella(196, 84, '#b7793e', '#umbrella-1') + umbrella(338, 84, '#5b6b8c', '#umbrella-2') +
    bubble({ x: 14, y: 8, w: 206, h: 46, tx: 92, lines: ['They look the same.'], size: 18 }) +
    bubble({ x: 366, y: 8, w: 260, h: 46, tx: 550, lines: ['Their names keep them apart.'], size: 15 }),
});
