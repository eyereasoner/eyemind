import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/command-line/', import.meta.url));

writeFrame(OUT, '01-command.svg', {
  title: 'Quill pipes a program into eyemind. Mind hands Checker the saved proof and Checker reports checked.',
  cast: ['quill', 'mind', 'checker'],
  body: GROUND + character('quill', 8, 70) + character('mind', 252, 70) + character('checker', 490, 70) +
    bubble({ x: 16, y: 12, w: 230, h: 48, tx: 77, lines: ['cat family.js | eyemind -p'], size: 16 }) +
    bubble({ x: 252, y: 12, w: 160, h: 48, tx: 321, lines: ['Save the proof.'] }) +
    bubble({ x: 456, y: 12, w: 168, h: 48, tx: 556, lines: ['Checked.'], cls: 'handok' }) +
    '        <path class="ln" d="M143 141 H248 L237 132 M248 141 L237 150 M383 141 H493 L482 132 M493 141 L482 150"/>\n' +
    '        <text class="mono" x="195" y="130" font-size="13" text-anchor="middle">stdin</text>\n' +
    '        <text class="mono" x="438" y="130" font-size="13" text-anchor="middle">proof.js</text>\n',
});
