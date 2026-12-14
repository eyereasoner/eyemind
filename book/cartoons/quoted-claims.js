import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/quoted-claims/', import.meta.url));

function sourceCard(x, y, w, heading, detail, fill) {
  const center = w / 2;
  return `        <g transform="translate(${x} ${y})">
          <rect class="${fill}" width="${w}" height="95" rx="8"/>
          <text class="hand" x="${center}" y="29" text-anchor="middle" font-size="18">${heading}</text>
          <path class="ln thin" d="M13 44 H${w - 13}"/>
          <text class="hand" x="${center}" y="73" text-anchor="middle" font-size="18">${detail}</text>
        </g>\n`;
}

writeFrame(OUT, '02-boundary.svg', {
  title: "Mind opens a quoted report to read its claim. The separate register stays on Checker's desk.",
  body: GROUND + character('mind', 4, 94, 0.83) + character('checker', 521, 94, 0.83) +
    bubble({ x: 14, y: 12, w: 218, h: 58, tx: 62, lines: ['I read inside', 'this report.'], size: 17 }) +
    bubble({ x: 410, y: 12, w: 216, h: 58, tx: 579, lines: ['I read the register.'], size: 17 }) +
    `        <g>
          <rect class="skyf" x="141" y="103" width="160" height="104" rx="8"/>
          <text class="hand" x="221" y="132" text-anchor="middle" font-size="18">Quotation</text>
          <text class="mono" x="221" y="173" text-anchor="middle" font-size="19">{ score 4 }</text>
        </g>
        <path class="ln thin" d="M322 99 V213" stroke-dasharray="3 7"/>
` +
    sourceCard(344, 107, 160, 'Register', 'Recorded 6', 'mintf'),
});
