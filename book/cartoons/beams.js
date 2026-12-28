// The book's cartoon of the beam example, written to assets/book/beams/ by:
// node book/cartoons/beams.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/beams/', import.meta.url));

writeFrame(OUT, '01-beam.svg', {
  title: 'A beam rests on two supports and bends a little under a crate in the middle. Mind says: 11,250 kilopascals, within the limit. Quill asks: and who weighed the crate?',
  cast: ['mind', 'quill'],
  body: GROUND + character('mind', 10, 73) + character('quill', 490, 73) +
    '        <path class="mintf" d="M196 230 L214 184 L232 230 Z M408 230 L426 184 L444 230 Z"/>\n' +
    '        <path fill="#f3d697" stroke="#1d2a44" stroke-width="3" stroke-linejoin="round" d="M178 166 Q320 186 462 166 V182 Q320 202 178 182 Z"/>\n' +
    '        <rect class="peachf" x="286" y="112" width="68" height="62" rx="3"/><path class="ln thin" d="M286 132 H354 M286 154 H354"/>\n' +
    '        <text class="hand" x="320" y="149" font-size="17" text-anchor="middle">load</text>\n' +
    bubble({ x: 10, y: 8, w: 250, h: 58, tx: 80, lines: ['11,250 kilopascals,', 'within the limit.'], size: 18 }) +
    bubble({ x: 368, y: 8, w: 258, h: 46, tx: 560, lines: ['And who weighed the crate?'], size: 16 }),
});
