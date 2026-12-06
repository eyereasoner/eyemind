// The cartoons of the RDF Messages guide, written to
// assets/guides/rdf-messages/ by: node guides/cartoons/rdf-messages.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/rdf-messages/', import.meta.url));

// An envelope at x, y with a label on its front.
const envelope = (x, y, label, cls = 'paperf') =>
  `        <rect class="${cls}" x="${x}" y="${y}" width="96" height="60" rx="3"/><path class="ln thin" d="M${x} ${y} L${x + 48} ${y + 28} L${x + 96} ${y}"/>\n` +
  `        <text class="hand" x="${x + 48}" y="${y + 52}" font-size="17" text-anchor="middle">${label}</text>\n`;

// Three sensor messages pass Mind; only the middle one rings the bell.
writeFrame(OUT, '01-stream.svg', {
  title: 'Three envelopes on a conveyor carry sensor readings of 21, 29 and 22 degrees. A bell rings above the middle one only, and Mind says: each message on its own.',
  cast: ['mind'],
  body: GROUND +
    '        <path class="ln" d="M24 214 L380 214"/>\n' +
    [60, 150, 240, 330].map((x) => `        <circle class="paperf" cx="${x}" cy="222" r="6"/>\n`).join('') +
    envelope(30, 150, '21 °C') + envelope(150, 150, '29 °C', 'peachf') + envelope(270, 150, '22 °C') +
    '        <path class="hif" d="M184 132 Q184 98 198 98 Q212 98 212 132 Z"/><circle class="inkf" cx="198" cy="136" r="4"/>\n' +
    '        <path class="nol" d="M170 104 L162 98 M226 104 L234 98 M166 118 L156 118 M230 118 L240 118"/>\n' +
    '        <path class="ln" d="M386 214 L424 214 M412 206 L424 214 L412 222"/>\n' +
    character('mind', 470, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 200, lines: ['Only 29 °C', 'rings the bell.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 540, lines: ['Each message', 'on its own.'] }),
});

// The background is closed once; messages of one shape share their rules.
writeFrame(OUT, '02-background.svg', {
  title: 'Checker holds a large background graph with a green tick and says: background closed once. Mind sorts arriving envelopes that share one shape onto one rule card and says: same shape, same rules.',
  body: GROUND + character('checker', 10, 70) +
    '        <rect class="skyf" x="150" y="96" width="120" height="118" rx="5"/>\n' +
    '        <text class="hand" x="210" y="122" font-size="17" text-anchor="middle">background</text>\n' +
    '        <path class="ln thin" d="M166 138 L254 138 M166 154 L254 154 M166 170 L236 170 M166 186 L246 186"/>\n' +
    '        <path class="okl" d="M226 196 L236 206 L256 184"/>\n' +
    envelope(300, 92, 'shape A') + envelope(318, 160, 'shape A') +
    '        <path class="ln" d="M424 156 L452 156 M440 148 L452 156 L440 164"/>\n' +
    character('mind', 470, 70) +
    '        <rect class="mintf" x="524" y="168" width="66" height="40" rx="4"/><text class="hand" x="557" y="194" font-size="16" text-anchor="middle">rules</text>\n' +
    bubble({ x: 20, y: 14, w: 250, h: 56, tx: 90, cls: 'handok', lines: ['Background:', 'closed once.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 540, lines: ['Same shape,', 'same rules.'] }),
});

// An output contract keeps only the rules that can serve it.
writeFrame(OUT, '03-contract.svg', {
  title: 'Checker holds a contract card asking for sosa:madeBySensor, sosa:resultTime and a sosa:Observation type, and says: only what I ask for. Mind sets aside a card that would only add rdfs:Resource types and says: then I skip the other rules.',
  body: GROUND + character('checker', 10, 70) +
    '        <rect class="paperf" x="150" y="100" width="200" height="88" rx="5"/>\n' +
    '        <text class="hand" x="250" y="122" font-size="16" text-anchor="middle">contract</text>\n' +
    '        <text class="mono" x="162" y="146" font-size="12">sosa:madeBySensor</text>\n' +
    '        <text class="mono" x="162" y="164" font-size="12">sosa:resultTime</text>\n' +
    '        <text class="mono" x="162" y="182" font-size="12">a sosa:Observation</text>\n' +
    '        <g transform="translate(360 150) rotate(-8)"><rect class="peachf" width="112" height="40" rx="4"/>\n' +
    '          <text class="mono" x="10" y="25" font-size="12">rdfs:Resource</text></g>\n' +
    '        <path class="nol" d="M362 196 L474 142"/>\n' +
    character('mind', 490, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 90, lines: ['Only what', 'I ask for.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['Then I skip', 'the other rules.'] }),
});
