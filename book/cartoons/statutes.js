import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/statutes/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

writeFrame(OUT, '01-subsections.svg', {
  title: 'Quill reads a page of the British Nationality Act. Mind turns each subsection into a rule card, and one card has a grey corner marked unless shown otherwise.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 8, 86, 0.88) + character('mind', 513, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 227, h: 58, tx: 69, lines: ['Section 1,', 'two subsections.'], size: 17 }) +
    bubble({ x: 390, y: 12, w: 235, h: 58, tx: 574, lines: ['One rule', 'for each.'], size: 17 }) +
    `        <path class="paperf" d="M140 90 H215 L232 107 V215 H140 Z"/>
        <path class="ln thin" d="M215 90 V107 H232 M154 125 H218 M154 145 H218 M154 165 H218 M154 185 H200"/>
` +
    card(290, 90, 200, '1(1) Born to a parent', 'citizen or settled', 'mintf') +
    card(290, 160, 200, '1(2) A foundling', 'unless shown otherwise', 'skyf') +
    `        <path class="ln" d="M240 150 H260 V117 H283 M276 111 L283 117 L276 123 M260 150 V187 H283 M276 181 L283 187 L276 193"/>
        <path fill="#d9d9d9" stroke="#1d2a44" stroke-width="2" d="M468 160 H490 V182 Z"/>\n`,
});

writeFrame(OUT, '03-explain.svg', {
  title: 'Mind reads an explanation that branches down the page: Ben is a citizen because Anna qualifies as his parent, because Farid was settled before her birth.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 243, h: 58, tx: 69, lines: ['Each because', 'is a checked step.'], size: 17 }) +
    card(290, 20, 220, 'Ben is a citizen', 'born 2015, in the UK', 'mintf') +
    card(340, 95, 220, 'because Anna qualifies', 'she is a citizen', 'skyf') +
    card(390, 170, 220, 'because Farid settled', 'in 1975, before 1990', 'hif') +
    `        <path class="ln" d="M310 75 V122 H333 M326 116 L333 122 L326 128 M360 150 V197 H383 M376 191 L383 197 L376 203"/>\n`,
});
