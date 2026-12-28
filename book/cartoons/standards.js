// The book's standards cartoons, written to assets/book/standards/
// by: node book/cartoons/standards.js
import { fileURLToPath } from 'node:url';
import { bubble, character, GROUND, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/standards/', import.meta.url));

// The balls name program inputs: Logic Script, which the others compile to, at
// the top, the other logic languages on the left, in warm colors, and the Web
// languages on the right, in cool ones. They are of one size, evenly spaced
// over an ellipse, and the cards below name the RDF syntaxes eyemind reads and
// writes.
const languages = [['Logical English', '#f7c5a9'], ['Prolog', '#f3d697'], ['Datalog', '#ffb58a'], ['Logic Markdown', '#ffb5bd'],
  ['Logic Script', '#ffd43b'], ['N3', '#b8e3c9'], ['SPARQL RL', '#c7dbff'], ['SPARQL', '#b8e3c9'], ['SHACL', '#c7dbff']];
const syntaxes = ['Turtle', 'TriG', 'N-Triples', 'N-Quads', 'RDF/XML', 'JSON-LD', 'YAML-LD', 'CBOR-LD', 'Jelly'];
// The angles from the left end to the right that leave equal steps along the ellipse.
const at = (angle) => [320 - 276 * Math.cos(angle), 208 - 172 * Math.sin(angle)];
const steps = Array.from({ length: 1001 }, (_, i) => at(i * Math.PI / 1000));
const lengths = steps.map((_, i) => (i ? Math.hypot(steps[i][0] - steps[i - 1][0], steps[i][1] - steps[i - 1][1]) : 0));
const along = lengths.map((sum => (length) => (sum += length))(0));
const ball = ([label, fill], i) => {
  const [x, y] = steps[along.findIndex((length) => length >= along.at(-1) * i / (languages.length - 1) - 1e-9)].map(Math.round);
  const words = label.split(' ');
  const text = words.map((word, j) => `        <text class="hand" x="${x}" y="${y + 5 + (j - (words.length - 1) / 2) * 13}" ` +
    `font-size="${words.length > 1 ? 10.5 : 14}" text-anchor="middle">${word}</text>\n`).join('');
  return `        <circle cx="${x}" cy="${y}" r="36" fill="${fill}" stroke="#1d2a44" stroke-width="3"/>\n${text}`;
};
const card = (label, i) => `        <rect class="paperf" x="${11 + i * 69}" y="308" width="66" height="24" rx="5"/>\n` +
  `        <text class="hand" x="${44 + i * 69}" y="325" font-size="12" text-anchor="middle">${label}</text>\n`;
writeFrame(OUT, '01-formats.svg', {
  title: 'Mind juggles nine balls in an even arc. Logic Script is at the top. On the left are Logical English, Prolog, Datalog and Logic Markdown. On the right are N3, SPARQL RL, SPARQL and SHACL. The cards below list the RDF formats eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD, YAML-LD, CBOR-LD and Jelly.',
  cast: ['mind'],
  height: 356,
  body: '        <path class="ln thin" d="M20 296 L620 296" stroke-dasharray="2 9"/>\n' + character('mind', 250, 143) +
    languages.map(ball).join('') + syntaxes.map(card).join('') +
    bubble({ x: 212, y: 92, w: 216, h: 34, tx: 320, lines: ['Rules, queries and shapes.'], size: 15 }),
});

// Two namings of one dataset become one canonical card.
writeFrame(OUT, '03-canonical.svg', {
  title: 'Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.',
  body: GROUND +
    '        <g transform="translate(26 92) rotate(-6)"><rect class="peachf" x="0" y="0" width="150" height="56" rx="4"/>\n' +
    '          <text class="mono" x="10" y="22" font-size="12">_:x :knows _:y .</text><text class="mono" x="10" y="42" font-size="12">_:y :knows _:x .</text></g>\n' +
    '        <g transform="translate(36 168) rotate(5)"><rect class="mintf" x="0" y="0" width="150" height="56" rx="4"/>\n' +
    '          <text class="mono" x="10" y="22" font-size="12">_:n :knows _:m .</text><text class="mono" x="10" y="42" font-size="12">_:m :knows _:n .</text></g>\n' +
    '        <path class="ln" d="M196 130 Q230 150 250 158 M200 192 Q230 176 250 166 M240 152 L252 160 L240 170"/>\n' +
    character('mind', 250, 70) +
    '        <path class="ln" d="M392 160 L428 160 M416 150 L428 160 L416 170"/>\n' +
    '        <rect class="paperf" x="434" y="124" width="196" height="64" rx="4"/>\n' +
    '        <text class="mono" x="444" y="150" font-size="12">_:c14n0 :knows _:c14n1 .</text><text class="mono" x="444" y="172" font-size="12">_:c14n1 :knows _:c14n0 .</text>\n' +
    bubble({ x: 20, y: 14, w: 260, h: 56, tx: 110, lines: ['Different names,', 'same data?'] }) +
    bubble({ x: 296, y: 8, w: 250, h: 50, tx: 320, cls: 'handok', lines: ['One canonical form.'] }),
});
