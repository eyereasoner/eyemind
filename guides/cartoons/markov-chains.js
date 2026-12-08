import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/markov-chains/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

writeFrame(OUT, '01-jars.svg', {
  title: 'Mind watches three jars labelled alpha, beta and gamma pass marbles to one another along arrows, and says: the totals always add up.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 243, h: 58, tx: 69, lines: ['The totals', 'always add up.'], size: 17 }) +
    card(170, 150, 120, 'alpha', '60%', 'skyf') +
    card(340, 85, 120, 'beta', '30%', 'mintf') +
    card(500, 150, 120, 'gamma', '10%', 'peachf') +
    `        <path class="ln" d="M260 145 Q300 100 333 105 M326 99 L333 105 L325 110 M460 115 Q520 115 555 143 M547 141 L555 143 L553 135
          M495 190 H297 M304 184 L297 190 L304 196"/>\n`,
});

writeFrame(OUT, '02-exact.svg', {
  title: 'Checker multiplies a row of three weights by a three-by-three matrix of percentages, and the denominator grows by a factor of 100 at each step.',
  cast: ['checker'],
  body: GROUND + character('checker', 513, 86, 0.88) +
    bubble({ x: 340, y: 12, w: 285, h: 58, tx: 574, lines: ['No rounding,', 'just bigger integers.'], size: 17 }) +
    card(20, 92, 150, '[60, 30, 10]', 'out of 100', 'skyf') +
    card(190, 92, 170, '3 × 3 matrix', 'percent weights', 'hif') +
    card(105, 165, 320, '[5350, 3250, 1400]', 'out of 10000', 'mintf') +
    `        <text class="hand" x="180" y="126" text-anchor="middle" font-size="20">×</text>
        <path class="ln" d="M265 147 V158 M259 151 L265 158 L271 151"/>\n`,
});

writeFrame(OUT, '03-more.svg', {
  title: 'Quill adds a fourth step to the list of steps to report, and a longer row of exact weights appears.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 86, 0.88) +
    bubble({ x: 14, y: 12, w: 227, h: 58, tx: 69, lines: ['4 is a step', 'to report.'], size: 17 }) +
    card(150, 92, 160, 'Steps 0 to 3', 'expected', 'mintf') +
    card(340, 92, 160, 'Step 4', 'added', 'hif') +
    card(150, 165, 470, '[4559087500, 3624981250, 1815931250]', 'out of 10000000000', 'skyf'),
});
