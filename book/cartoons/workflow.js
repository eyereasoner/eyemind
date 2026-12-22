// The book's cartoons of how eyemind works, from the languages it reads to the
// check report, written to assets/book/workflow/ by:
// node book/cartoons/workflow.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/workflow/', import.meta.url));

// A sheet of handwritten lines at x, y, tilted by angle degrees.
const sheet = (x, y, w, h, lines, { cls = 'paperf', angle = 0, size = 15, top = 22 } = {}) =>
  `        <g transform="translate(${x} ${y}) rotate(${angle})"><rect class="${cls}" width="${w}" height="${h}" rx="5"/>\n` +
  lines.map((line, i) => `          <text class="hand" x="${w / 2}" y="${top + i * (size + 5)}" font-size="${size}" text-anchor="middle">${line}</text>\n`).join('') +
  '        </g>\n';

// An arrow along a path, its head turned with the last direction.
const arrow = (x1, y1, x2, y2) => {
  const a = Math.atan2(y2 - y1, x2 - x1), head = (turn) => `${Math.round(x2 - 11 * Math.cos(a + turn))} ${Math.round(y2 - 11 * Math.sin(a + turn))}`;
  return `        <path class="ln" d="M${x1} ${y1} L${x2} ${y2} M${head(0.6)} L${x2} ${y2} L${head(-0.6)}"/>\n`;
};

// Several languages become one program.
writeFrame(OUT, '01-one-program.svg', {
  title: 'Quill brings three pages, one in Logical English, one in Prolog and one in N3. All three say that every human is mortal. Mind copies them onto one Logic Script card and says: three languages, one program.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 0, 70) +
    sheet(134, 74, 176, 46, ['Logical English', 'a human is mortal'], { cls: 'mintf', angle: -2, size: 13, top: 17 }) +
    sheet(134, 124, 176, 46, ['Prolog', 'mortal(X) :- human(X).'], { cls: 'peachf', angle: 1, size: 13, top: 17 }) +
    sheet(134, 180, 176, 46, ['N3', '{ … } =&gt; { … } .'], { angle: -1, size: 13, top: 17 }) +
    arrow(320, 98, 352, 132) + arrow(320, 150, 352, 152) + arrow(320, 204, 352, 174) +
    sheet(360, 116, 144, 78, ['Logic Script', 'human(X)', '→ mortal(X)'], { cls: 'skyf', size: 17 }) +
    character('mind', 500, 70) +
    bubble({ x: 8, y: 6, w: 250, h: 50, tx: 70, size: 18, lines: ['Each in its own words.'] }) +
    bubble({ x: 380, y: 6, w: 254, h: 50, tx: 570, size: 18, lines: ['Three languages,', 'one program.'] }),
});

// Forward rounds over the roads from Ghent to Liège.
const TOWNS = [['Ghent', 168], ['Brussels', 268], ['Leuven', 368], ['Liège', 468]];
const hop = (from, to, y, height, cls) =>
  `        <path class="${cls}" d="M${TOWNS[from][1]} ${y} Q${(TOWNS[from][1] + TOWNS[to][1]) / 2} ${y - height} ${TOWNS[to][1]} ${y}"/>\n`;
writeFrame(OUT, '02-rounds.svg', {
  title: 'Three roads run from Ghent through Brussels and Leuven to Liège. Mind draws longer and longer arcs over the towns, six connections in all, and says: another round, until nothing is new.',
  cast: ['mind', 'quill'],
  body: GROUND + character('quill', 0, 70) + character('mind', 500, 70) +
    '        <path class="ln" d="M168 196 H468"/>\n' +
    hop(0, 2, 188, 76, 'okl') + hop(1, 3, 188, 76, 'okl') + hop(0, 3, 188, 148, 'okl') +
    TOWNS.map(([name, x]) => `        <circle class="hif" cx="${x}" cy="196" r="8"/>\n        <text class="hand" x="${x}" y="222" font-size="17" text-anchor="middle">${name}</text>\n`).join('') +
    bubble({ x: 8, y: 6, w: 210, h: 50, tx: 70, size: 18, lines: ['I drew only', 'three roads.'] }) +
    bubble({ x: 384, y: 6, w: 250, h: 50, tx: 570, size: 18, lines: ['Another round, until', 'nothing is new.'] }),
});

// Answers for the one who asked, the proof for the one who checks.
writeFrame(OUT, '03-two-papers.svg', {
  title: 'Mind stands in the middle with two papers. One, with the answer that Socrates is mortal, goes to Quill. The other, with the proof, goes to Checker. Mind says: an answer for you, a proof for you.',
  cast: ['quill', 'mind', 'checker'],
  body: GROUND + character('quill', 0, 70) + character('mind', 250, 70) + character('checker', 500, 70) +
    sheet(136, 122, 92, 62, ['Socrates', 'is mortal'], { cls: 'mintf', angle: -4, size: 17 }) + arrow(250, 204, 142, 204) +
    sheet(410, 118, 92, 70, ['proof', 'step 1 …', 'step 2 …'], { angle: 4, size: 15 }) + arrow(390, 204, 498, 204) +
    bubble({ x: 190, y: 6, w: 260, h: 50, tx: 320, size: 18, lines: ['An answer for you,', 'a proof for you.'] }),
});

// The check needs the same program and the proof, and ends in a report.
writeFrame(OUT, '04-report.svg', {
  title: 'Quill hands Checker the same program that Mind used. Checker lays the program beside the proof and stamps a check report: every answer follows, none is missing.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 0, 70) +
    sheet(140, 88, 112, 56, ['the program', '1. 2. 3.'], { cls: 'skyf', angle: -3 }) +
    sheet(140, 156, 112, 56, ['the proof', 'by rule 3 …'], { angle: 2 }) +
    arrow(262, 116, 294, 138) + arrow(262, 184, 294, 162) +
    sheet(302, 96, 190, 106, ['check report', '✓ every answer follows', '✓ none is missing'], { size: 14 }) +
    '        <text class="handok" x="397" y="190" font-size="24" text-anchor="middle">checked</text>\n' +
    character('checker', 500, 70) +
    bubble({ x: 8, y: 6, w: 250, h: 50, tx: 70, size: 18, lines: ['The same program', 'that Mind had.'] }) +
    bubble({ x: 384, y: 6, w: 250, h: 50, tx: 570, size: 18, cls: 'handok', lines: ['That is all I need.'] }),
});
