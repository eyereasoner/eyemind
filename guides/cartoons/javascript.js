import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/javascript/', import.meta.url));

writeFrame(OUT, '01-library.svg', {
  title: 'Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.',
  cast: ['quill', 'mind', 'checker'],
  body: GROUND + character('quill', 14, 70) + character('mind', 252, 70) + character('checker', 480, 70) +
    bubble({ x: 20, y: 10, w: 160, h: 50, tx: 80, lines: ['Here are the rules.'], size: 15 }) +
    bubble({ x: 224, y: 10, w: 190, h: 50, tx: 320, lines: ['Here is the proof.'], size: 17 }) +
    bubble({ x: 472, y: 10, w: 146, h: 50, tx: 548, lines: ['valid: true'], cls: 'handok' }) +
    '        <path class="ln" d="M148 152 H250 L239 143 M250 152 L239 161 M383 152 H496 L485 143 M496 152 L485 161"/>\n' +
    '        <text class="mono" x="198" y="139" font-size="14" text-anchor="middle">run</text>\n' +
    '        <text class="mono" x="431" y="139" font-size="14" text-anchor="middle">checkProof</text>\n',
});
