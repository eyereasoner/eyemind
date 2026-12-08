import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/river-crossing/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

// A river runs down the middle of each frame, between two banks.
const RIVER = `        <path class="skyf" d="M300 80 C320 120 280 170 310 228 H360 C330 170 370 120 350 80 Z"/>\n`;

writeFrame(OUT, '01-bank.svg', {
  title: 'Quill stands on a riverbank with a wolf, a goat and a cabbage, a small boat waiting. Mind says: one passenger at a time, and nobody gets eaten.',
  cast: ['quill', 'mind'],
  body: GROUND + RIVER + character('quill', 8, 86, 0.88) + character('mind', 513, 91, 0.88) +
    bubble({ x: 390, y: 12, w: 235, h: 58, tx: 574, lines: ['One passenger at a time,', 'and nobody gets eaten.'], size: 16 }) +
    card(130, 92, 150, 'Wolf · Goat', 'Cabbage', 'peachf') +
    `        <path class="paperf" d="M235 178 H325 L310 200 H250 Z"/>
        <text class="hand" x="280" y="194" text-anchor="middle" font-size="14">boat</text>\n`,
});

writeFrame(OUT, '02-safe.svg', {
  title: 'Checker holds a list of four banks and stamps it safe when the farmer stands with the goat, or the goat is apart from both the wolf and the cabbage.',
  cast: ['checker'],
  body: GROUND + character('checker', 513, 86, 0.88) +
    bubble({ x: 340, y: 12, w: 285, h: 58, tx: 574, lines: ['Farmer with the goat,', 'or the goat on its own.'], size: 17 }) +
    card(20, 92, 220, '[F, W, G, C]', 'four banks in a list') +
    card(270, 92, 200, 'F = G', 'safe', 'mintf') +
    card(270, 165, 200, 'W ≠ G and G ≠ C', 'safe', 'mintf') +
    `        <path class="ln" d="M240 119 H263 M256 113 L263 119 L256 125 M250 119 V192 H263 M256 186 L263 192 L256 198"/>\n`,
});

writeFrame(OUT, '03-plans.svg', {
  title: 'Mind follows two paths of seven boat trips across the river. Both start and end with the goat, and they differ in whether the wolf or the cabbage goes over first.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 243, h: 58, tx: 69, lines: ['Two plans,', 'seven crossings each.'], size: 17 }) +
    card(150, 92, 470, 'goat · nothing · wolf · goat · cabbage · nothing · goat', 'first plan', 'mintf') +
    card(150, 165, 470, 'goat · nothing · cabbage · goat · wolf · nothing · goat', 'second plan', 'skyf'),
});
