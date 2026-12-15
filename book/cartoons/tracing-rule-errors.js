import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/tracing-rule-errors/', import.meta.url));

writeFrame(OUT, '01-wrong-answer.svg', {
  title: 'Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 244, h: 58, tx: 69, lines: ['I asked for', 'the tallest.'], size: 17 }) +
    `        <text class="hand" x="270" y="105" text-anchor="middle" font-size="19">Blocks in the list</text>
        <path class="ln" d="M155 203 H383 M166 203 V220 M372 203 V220"/>
        <rect class="peachf" x="174" y="177" width="48" height="26" rx="4"/>
        <rect class="mintf" x="245" y="122" width="48" height="81" rx="4"/>
        <rect class="skyf" x="315" y="152" width="48" height="51" rx="4"/>
        <path class="ln" d="M382 159 H431 M421 151 L431 159 L421 167"/>
        <g>
          <rect class="paperf" x="442" y="108" width="180" height="108" rx="8"/>
          <text class="hand" x="532" y="134" font-size="18" text-anchor="middle">Returned</text>
          <rect class="peachf" x="508" y="170" width="48" height="26" rx="4"/>
        </g>\n`,
});
