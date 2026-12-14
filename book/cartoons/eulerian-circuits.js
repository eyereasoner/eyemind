import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/eulerian-circuits/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

// A vertex is a small circle with its name.
function vertex(x, y, name, fill = 'paperf') {
  return `        <circle class="${fill}" cx="${x}" cy="${y}" r="21"/>
        <text class="hand" x="${x}" y="${y + 5}" text-anchor="middle" font-size="13">${name}</text>\n`;
}

writeFrame(OUT, '01-bridges.svg', {
  title: 'Mind stands on a riverbank in a city of islands and bridges, and asks: can I cross every bridge exactly once and come home?',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 280, h: 58, tx: 69, lines: ['Every bridge exactly once,', 'and back home?'], size: 17 }) +
    // Königsberg: two islands in the river, seven bridges, five of them on the larger island.
    `        <path class="skyf" d="M150 105 C300 95 450 115 630 100 V205 C450 215 300 195 150 210 Z"/>
        <ellipse class="mintf" cx="310" cy="157" rx="58" ry="23"/>
        <ellipse class="mintf" cx="510" cy="157" rx="42" ry="19"/>
` + [[282, 99, 36], [338, 99, 36], [282, 179, 31], [338, 179, 31], [504, 101, 37], [504, 175, 34]]
      .map(([x, y, h]) => `        <rect class="hif" x="${x - 6}" y="${y}" width="12" height="${h}" rx="3"/>\n`).join('') +
    `        <rect class="hif" x="367" y="151" width="102" height="12" rx="3"/>\n`,
});

writeFrame(OUT, '03-one-more.svg', {
  title: 'Quill adds a bridge between two vertices. Two degrees turn odd, and the verdict changes from circuit exists to odd degree.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 86, 0.88) +
    bubble({ x: 14, y: 12, w: 227, h: 58, tx: 69, lines: ['Just one', 'more bridge.'], size: 17 }) +
    `        <path class="ln" d="M180 130 L260 190" stroke-dasharray="6 6"/>\n` +
    vertex(180, 130, 'v5', 'peachf') + vertex(260, 190, 'v6', 'peachf') +
    card(310, 92, 150, 'v5 · v6', 'degrees 3 and 5', 'peachf') +
    card(480, 92, 145, 'Before', 'circuit exists', 'mintf') +
    card(480, 165, 145, 'After', 'odd degree', 'peachf') +
    `        <path class="ln" d="M460 119 H473 M466 113 L473 119 L466 125 M552 147 V158 M546 151 L552 158 L558 151"/>\n`,
});
