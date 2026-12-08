import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/tracing-rule-errors/', import.meta.url));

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

function blockCard(x, label, tall, fill) {
  const y = tall ? 38 : 65;
  return `        <g transform="translate(${x} 100)">
          <rect class="${fill}" width="137" height="113" rx="8"/>
          <text class="hand" x="68.5" y="25" text-anchor="middle" font-size="17">${label}</text>
          <rect class="${tall ? 'mintf' : 'skyf'}" x="47" y="${y}" width="43" height="${93 - y}" rx="4"/>
        </g>\n`;
}

writeFrame(OUT, '02-first-failure.svg', {
  title: 'Mind follows a correct tail result into a comparison that keeps the shorter block even though the head is taller.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 248, h: 58, tx: 69, lines: ['The tail is right.', 'Check what we keep.'], size: 17 }) +
    blockCard(145, 'Head', true, 'paperf') +
    blockCard(299, 'Tail maximum', false, 'paperf') +
    blockCard(485, 'Returned', false, 'peachf') +
    '        <path class="ln" d="M436 164 H477 M469 158 L477 164 L469 170"/>\n',
});

function compareRow(y, label, tallFirst) {
  return `        <g transform="translate(145 ${y})">
          <rect class="paperf" width="276" height="58" rx="8"/>
          <text class="hand" x="90" y="35" text-anchor="middle" font-size="17">${label}</text>
          <rect class="${tallFirst ? 'mintf' : 'skyf'}" x="172" y="${tallFirst ? 10 : 30}" width="32" height="${tallFirst ? 38 : 18}" rx="3"/>
          <rect class="${tallFirst ? 'skyf' : 'mintf'}" x="220" y="${tallFirst ? 30 : 10}" width="32" height="${tallFirst ? 18 : 38}" rx="3"/>
        </g>
        <path class="ln" d="M422 ${y + 29} H466 M458 ${y + 23} L466 ${y + 29} L458 ${y + 35}"/>
        <g transform="translate(475 ${y})">
          <rect class="paperf" width="146" height="58" rx="8"/>
          <text class="hand" x="57" y="35" text-anchor="middle" font-size="16">Maximum</text>
          <rect class="mintf" x="101" y="10" width="32" height="38" rx="3"/>
        </g>\n`;
}

writeFrame(OUT, '03-mirror.svg', {
  title: 'Checker tests the corrected rule with the tallest block first and then last. Both orders now select the tallest block.',
  cast: ['checker'],
  body: GROUND + character('checker', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 219, h: 58, tx: 69, lines: ['Try both orders.'], size: 18 }) +
    compareRow(85, 'Head taller', true) + compareRow(154, 'Tail taller', false),
});
