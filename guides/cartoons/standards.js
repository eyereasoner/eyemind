// The cartoons of the standards guide, written to assets/guides/standards/
// by: node guides/cartoons/standards.js
import { fileURLToPath } from 'node:url';
import { bubble, character, GROUND, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/standards/', import.meta.url));

// Mind juggles the formats eyemind reads and writes.
const balls = [['RDF/XML', 140, 150, '#c7dbff'], ['JSON-LD', 168, 84, '#f7c5a9'], ['Jelly', 240, 40, '#ffd43b'], ['SPARQL', 330, 26, '#b8e3c9'],
  ['SPARQL Update', 420, 42, '#f3d697'], ['SHACL', 492, 86, '#c7dbff'], ['CDTs', 510, 152, '#f7c5a9']];
writeFrame(OUT, '01-formats.svg', {
  title: 'Mind juggles seven balls labelled RDF/XML, JSON-LD, Jelly, SPARQL, SPARQL Update, SHACL and CDTs, while Checker watches and a bubble says: not one dropped.',
  body: GROUND + character('mind', 250, 70) +
    balls.map(([label, x, y, fill]) => {
      const words = label.split(' ');
      const text = words.map((word, i) => `<tspan x="${x}" y="${y + 5 + (i - (words.length - 1) / 2) * 15}">${word}</tspan>`).join(' ');
      return `        <circle cx="${x}" cy="${y}" r="36" fill="${fill}" stroke="#1d2a44" stroke-width="3"/>\n` +
        `        <text class="hand" font-size="${label.length > 5 ? 13 : 16}" text-anchor="middle">${text}</text>\n`;
    }).join('') +
    '        <path class="ln thin" d="M196 180 Q214 200 236 196 M444 196 Q466 200 486 182"/>\n' +
    character('checker', 550, 110, 0.7) +
    bubble({ x: 20, y: 204, w: 190, h: 40, tx: 120, lines: ['Not one dropped.'], size: 18, tail: 'up' }),
});

// The upstream suites pass, and their EARL reports are ready to send. The
// table names the suites without their counts, which REPORT.md keeps.
const suites = ['RDF', 'SPARQL', 'SPARQL Update', 'SHACL', 'SPARQL RL'];
writeFrame(OUT, '02-suites.svg', {
  title: 'Mind stands by a table of W3C suites, RDF, SPARQL, SPARQL Update, SHACL and SPARQL RL, each with a green tick, and says: every suite passes. Checker holds an envelope addressed to the W3C and says: EARL reports, ready to send.',
  body: GROUND + character('mind', 20, 70) +
    '        <rect class="paperf" x="170" y="96" width="210" height="110" rx="4"/>\n' +
    suites.map((name, i) => {
      const y = 116 + i * 19;
      return `        <text class="mono" x="184" y="${y}" font-size="13">${name}</text>\n` +
        `        <path class="okl" d="M345 ${y - 6} L351 ${y} L363 ${y - 12}"/>\n`;
    }).join('') +
    character('checker', 400, 70) +
    '        <path class="paperf" d="M520 110 L600 110 L600 160 L520 160 Z"/><path class="ln thin" d="M520 110 L560 138 L600 110"/>\n' +
    '        <text class="hand" x="560" y="182" font-size="16" text-anchor="middle">to the W3C</text>\n' +
    bubble({ x: 20, y: 14, w: 270, h: 56, tx: 90, lines: ['Every suite passes.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 470, cls: 'handok', lines: ['EARL reports,', 'ready to send.'] }),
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
