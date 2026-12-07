import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/development/', import.meta.url));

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
