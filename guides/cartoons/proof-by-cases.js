import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/proof-by-cases/', import.meta.url));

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

writeFrame(OUT, '02-rule-out.svg', {
  title: 'Checker crosses out the blue road, which leads to an impossible property, and Mind walks down the green road to nice.',
  cast: ['mind', 'checker'],
  body: GROUND + character('mind', 8, 91, 0.88) + character('checker', 513, 86, 0.88) +
    bubble({ x: 14, y: 12, w: 227, h: 58, tx: 69, lines: ['Then it is green,', 'and nice.'], size: 17 }) +
    bubble({ x: 390, y: 12, w: 235, h: 58, tx: 574, lines: ['Blue leads to', 'the impossible.'], size: 17 }) +
    card(140, 86, 150, 'Green', 'nice or pretty', 'mintf') +
    card(140, 160, 150, 'Blue', 'beautiful', 'skyf') +
    card(330, 86, 150, 'Nice', 'what remains', 'hif') +
    card(330, 160, 150, 'Beautiful', 'impossible', 'peachf') +
    `        <path class="ln" d="M290 113 H323 M316 107 L323 113 L316 119 M290 187 H323 M316 181 L323 187 L316 193"/>
        <path class="nol" d="M150 168 L280 207 M280 168 L150 207"/>\n`,
});

writeFrame(OUT, '03-tree.svg', {
  title: 'Mind climbs a branching tree: green splits into nice and pretty, each splits twice more, and a tick at every leaf passes upward to the root.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 200, h: 46, tx: 69, lines: ['Every leaf counts.'], size: 17 }) +
    card(330, 20, 110, 'Green', 'guaranteed', 'mintf') +
    card(230, 90, 110, 'Nice', '2 × 2 leaves', 'skyf') +
    card(430, 90, 110, 'Pretty', '2 × 2 leaves', 'skyf') +
    `        <path class="ln" d="M385 75 L285 90 M385 75 L485 90 M285 145 L245 172 M285 145 L325 172 M485 145 L445 172 M485 145 L525 172"/>
` + [225, 265, 305, 345, 425, 465, 505, 545].map((x) =>
      `        <circle class="paperf" cx="${x}" cy="190" r="14"/>\n        <path class="okl" d="M${x - 7} 190 L${x - 2} 196 L${x + 8} 183"/>\n`).join(''),
});
