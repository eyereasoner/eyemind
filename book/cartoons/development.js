import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/development/', import.meta.url));

writeFrame(OUT, '01-tests.svg', {
  title: 'Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.',
  cast: ['quill', 'mind', 'checker'],
  body: GROUND + character('quill', 16, 70) + character('mind', 250, 70) + character('checker', 488, 70) +
    bubble({ x: 12, y: 12, w: 184, h: 52, tx: 81, lines: ['I changed a rule.'], size: 18 }) +
    bubble({ x: 222, y: 12, w: 202, h: 52, tx: 324, lines: ['Run the examples.'], size: 18 }) +
    bubble({ x: 440, y: 12, w: 190, h: 52, tx: 554, lines: ['Check the results.'], size: 16 }) +
    '        <rect class="skyf" x="156" y="122" width="104" height="48" rx="4"/>\n' +
    '        <text class="mono" x="208" y="150" font-size="14" text-anchor="middle">npm test</text>\n' +
    '        <rect class="mintf" x="383" y="122" width="112" height="48" rx="4"/>\n' +
    '        <text class="mono" x="439" y="150" font-size="14" text-anchor="middle">saved proofs</text>\n',
});

// A coding tool proposes, the checks refuse, and the maintainer decides.
const robot = '        <g transform="translate(16 96)"><rect class="hif" x="26" y="10" width="68" height="50" rx="8"/>\n' +
  '          <path class="ln" d="M60 10 V-2"/><circle class="nol" cx="60" cy="-6" r="4"/>\n' +
  '          <circle class="inkf" cx="46" cy="32" r="5"/><circle class="inkf" cx="74" cy="32" r="5"/><path class="ln thin" d="M46 48 H74"/>\n' +
  '          <rect class="paperf" x="34" y="66" width="52" height="46" rx="6"/><path class="ln" d="M60 60 V66 M34 80 L14 94 M86 80 L106 72 M48 112 V132 M72 112 V132 M40 132 H52 M68 132 H80"/>\n' +
  '          <path class="ln thin" d="M46 80 H74 M46 90 H66"/></g>\n';
writeFrame(OUT, '02-propose.svg', {
  title: 'A small robot holds out a change with a few edited lines and says: this should work. Checker says: show me the tests. Quill, at the end of the row, says: and I decide.',
  cast: ['checker', 'quill'],
  body: GROUND + robot + character('checker', 262, 73) + character('quill', 488, 73) +
    '        <g transform="translate(132 132) rotate(-5)"><rect class="paperf" width="112" height="58" rx="5"/>\n' +
    '          <text class="mono" x="10" y="20" font-size="12" style="fill:#dc2626">- old line</text>\n' +
    '          <text class="mono" x="10" y="38" font-size="12" style="fill:#16a34a">+ new line</text><path class="ln thin" d="M10 48 H70"/></g>\n' +
    '        <path class="ln" d="M414 160 H470 M459 152 L471 160 L459 168"/>\n' +
    bubble({ x: 12, y: 12, w: 190, h: 48, tx: 76, lines: ['This should work.'], size: 18 }) +
    bubble({ x: 232, y: 12, w: 206, h: 48, tx: 332, lines: ['Show me the tests.'], size: 18 }) +
    bubble({ x: 474, y: 12, w: 152, h: 48, tx: 558, lines: ['And I decide.'], size: 18 }),
});
