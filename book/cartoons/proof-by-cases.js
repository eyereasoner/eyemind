import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/proof-by-cases/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

writeFrame(OUT, '01-fork.svg', {
  title: 'Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 243, h: 58, tx: 69, lines: ['Green or blue,', 'it is beautiful.'], size: 17 }) +
    card(150, 123, 130, 'Beetle', 'green or blue') +
    card(330, 86, 130, 'Green', 'entails beauty', 'mintf') +
    card(330, 160, 130, 'Blue', 'entails beauty', 'skyf') +
    card(500, 123, 125, 'Beautiful', 'either way', 'hif') +
    `        <path class="ln" d="M280 150 H300 V113 H323 M316 107 L323 113 L316 119 M300 150 V187 H323 M316 181 L323 187 L316 193
          M460 113 H478 V150 H493 M486 144 L493 150 L486 156 M460 187 H478 V150"/>\n`,
});
