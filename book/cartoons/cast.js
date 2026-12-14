// The book's opening cartoon, the cast, written to assets/book/cast/ by:
// node book/cartoons/cast.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/cast/', import.meta.url));

// Quill writes, Mind reasons, Checker checks.
writeFrame(OUT, '01-cast.svg', {
  title: 'Quill, Mind and Checker stand side by side. Quill says: I write the rules. Mind says: I find the answers. Checker says: and I check every one.',
  cast: ['quill', 'mind', 'checker'],
  body: GROUND + character('quill', 8, 70) + character('mind', 252, 70) + character('checker', 490, 70) +
    bubble({ x: 10, y: 12, w: 190, h: 52, tx: 77, lines: ['I write the rules.'], size: 18 }) +
    bubble({ x: 222, y: 12, w: 196, h: 52, tx: 321, lines: ['I find the answers.'], size: 18 }) +
    bubble({ x: 440, y: 12, w: 194, h: 52, tx: 556, lines: ['And I check', 'every one.'], cls: 'handok', size: 18 }),
});
