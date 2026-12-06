// The cartoons of the RDF profiles guide, written to
// assets/guides/rdf-profiles/ by: node guides/cartoons/rdf-profiles.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/rdf-profiles/', import.meta.url));

// Four switches, of which Mind has turned on two.
const switches = [['owl2rl', true], ['skos', false], ['qudt', true], ['shacl', false]];
writeFrame(OUT, '01-switches.svg', {
  title: 'Mind stands by a panel of four switches labelled owl2rl, skos, qudt and shacl, two of them on, and says: only the switches you turn on. Checker says: inference first, then validation.',
  body: GROUND + character('mind', 10, 70) +
    '        <rect class="paperf" x="160" y="96" width="300" height="118" rx="6"/>\n' +
    switches.map(([label, on], i) => {
      const x = 196 + i * 72;
      return `        <rect class="${on ? 'mintf' : 'paperf'}" x="${x - 14}" y="114" width="28" height="56" rx="14"/>` +
        `<circle class="inkf" cx="${x}" cy="${on ? 128 : 156}" r="9"/>\n` +
        `        <text class="mono" x="${x}" y="196" font-size="12" text-anchor="middle">${label}</text>\n`;
    }).join('') +
    character('checker', 490, 70) +
    bubble({ x: 20, y: 14, w: 260, h: 56, tx: 90, lines: ['Only the switches', 'you turn on.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['Inference first,', 'then validation.'] }),
});

// QUDT turns 36 km/h into 10 m/s.
writeFrame(OUT, '02-units.svg', {
  title: 'Mind turns a card reading 36 km/h into a card reading 10.0 m/s and says: the same speed, in SI units.',
  cast: ['mind'],
  body: GROUND +
    '        <g transform="translate(60 120) rotate(-5)"><rect class="peachf" width="150" height="56" rx="5"/>\n' +
    '          <text class="mono" x="75" y="35" font-size="18" text-anchor="middle">36 km/h</text></g>\n' +
    '        <path class="ln" d="M220 150 L256 150 M244 142 L256 150 L244 158"/>\n' +
    character('mind', 250, 70) +
    '        <path class="ln" d="M396 150 L432 150 M420 142 L432 150 L420 158"/>\n' +
    '        <g transform="translate(440 120) rotate(4)"><rect class="mintf" width="160" height="56" rx="5"/>\n' +
    '          <text class="mono" x="80" y="35" font-size="18" text-anchor="middle">10.0 m/s</text></g>\n' +
    bubble({ x: 200, y: 14, w: 250, h: 56, tx: 320, lines: ['The same speed,', 'in SI units.'] }),
});

// SHACL writes a standard validation report.
writeFrame(OUT, '03-report.svg', {
  title: 'Checker holds a validation report with two red results, supply one name and the directory requires adults, and says: two results, in a standard report.',
  cast: ['checker'],
  body: GROUND + character('checker', 470, 70) +
    '        <rect class="paperf" x="130" y="86" width="330" height="124" rx="5"/>\n' +
    '        <text class="hand" x="295" y="112" font-size="18" text-anchor="middle">sh:ValidationReport</text>\n' +
    '        <path class="nol" d="M146 132 L158 144 M158 132 L146 144 M146 166 L158 178 M158 166 L146 178"/>\n' +
    '        <text class="hand" x="168" y="144" font-size="16">Supply one name.</text>\n' +
    '        <text class="hand" x="168" y="178" font-size="16">The directory requires adults.</text>\n' +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 540, lines: ['Two results, in a', 'standard report.'] }),
});
