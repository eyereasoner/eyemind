// The book's standards cartoons, written to assets/book/standards/
// by: node book/cartoons/standards.js
import { fileURLToPath } from 'node:url';
import { bubble, character, GROUND, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/standards/', import.meta.url));

// Mind juggles the languages eyemind compiles to Logic Script, and cards
// below name the RDF syntaxes it reads and writes with --to. The balls lie
// on an arc around Mind, with a gap at the top for the bubble.
const languages = [['LS', 170, '#c7dbff'], ['LE', 148, '#f7c5a9'], ['Prolog', 130, '#ffd43b'], ['N3', 112, '#b8e3c9'],
  ['SRL', 68, '#f3d697'], ['JRL', 50, '#c7dbff'], ['SPARQL', 32, '#f7c5a9'], ['SHACL', 10, '#b8e3c9']];
const syntaxes = ['Turtle', 'TriG', 'N-Triples', 'N-Quads', 'RDF/XML', 'JSON-LD', 'Jelly'];
const ball = ([label, angle, fill]) => {
  const x = Math.round(320 + 280 * Math.cos(angle * Math.PI / 180)), y = Math.round(170 - 125 * Math.sin(angle * Math.PI / 180));
  const words = label.split(' '), longest = Math.max(...words.map((word) => word.length));
  const text = words.map((word, i) => `<tspan x="${x}" y="${y + 5 + (i - (words.length - 1) / 2) * 14}">${word}</tspan>`).join(' ');
  return `        <circle cx="${x}" cy="${y}" r="28" fill="${fill}" stroke="#1d2a44" stroke-width="3"/>\n` +
    `        <text class="hand" font-size="${longest > 5 ? 11 : longest > 3 ? 13 : 15}" text-anchor="middle">${text}</text>\n`;
};
const card = (label, i) => `        <rect class="paperf" x="${22 + i * 88}" y="240" width="82" height="24" rx="5"/>\n` +
  `        <text class="hand" x="${63 + i * 88}" y="257" font-size="14" text-anchor="middle">${label}</text>\n`;
writeFrame(OUT, '01-formats.svg', {
  title: 'Mind juggles eight balls labelled with the languages eyemind reads, LS, LE, Prolog, N3, SRL, JRL, SPARQL and SHACL, and says: every one gets a checked proof. Below, cards name the RDF syntaxes eyemind reads and writes: Turtle, TriG, N-Triples, N-Quads, RDF/XML, JSON-LD and Jelly.',
  cast: ['mind'],
  body: GROUND + character('mind', 250, 70) + languages.map(ball).join('') + syntaxes.map(card).join('') +
    bubble({ x: 254, y: 4, w: 132, h: 48, tx: 320, lines: ['Every one gets', 'a checked proof.'], size: 14 }),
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
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 520, cls: 'handok', lines: ['One canonical form.'] }),
});
