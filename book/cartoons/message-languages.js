// The book's cartoons of RDF Messages in every rule language, written
// to assets/book/message-languages/ by: node book/cartoons/message-languages.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/message-languages/', import.meta.url));

// An envelope at x, y with a label on its front.
const envelope = (x, y, label, cls = 'paperf') =>
  `        <rect class="${cls}" x="${x}" y="${y}" width="96" height="60" rx="3"/><path class="ln thin" d="M${x} ${y} L${x + 48} ${y + 28} L${x + 96} ${y}"/>\n` +
  `        <text class="hand" x="${x + 48}" y="${y + 52}" font-size="17" text-anchor="middle">${label}</text>\n`;

// A card at x, y with a line of code on it.
const card = (x, y, text, cls = 'paperf') =>
  `        <rect class="${cls}" x="${x}" y="${y}" width="150" height="36" rx="4"/>\n` +
  `        <text class="mono" x="${x + 75}" y="${y + 23}" font-size="13" text-anchor="middle">${text}</text>\n`;

// One message, its payload's triple terms, and every language reading them.
const LANGUAGES = ['N3', 'SPARQL', 'SRL', 'JRL', 'Prolog', 'LE'];

// Replay gives a proof; streaming gives each message's triples, unwrapped.
writeFrame(OUT, '03-replay-or-stream.svg', {
  title: 'On the left Checker ticks a whole scroll of envelopes and says: the whole log, with a proof. On the right Mind unwraps envelopes on a conveyor one at a time and says: one at a time, just the triples.',
  body: GROUND + character('checker', 10, 70) +
    '        <rect class="paperf" x="150" y="96" width="110" height="118" rx="5"/>\n' +
    '        <path class="ln thin" d="M162 118 L248 118 M162 140 L248 140 M162 162 L248 162 M162 184 L230 184"/>\n' +
    '        <path class="okl" d="M222 196 L232 206 L252 184"/>\n' +
    '        <path class="ln" d="M290 214 L470 214"/>\n' +
    envelope(290, 150, 'm1') + envelope(394, 150, 'm2') +
    character('mind', 490, 70) +
    bubble({ x: 20, y: 14, w: 250, h: 56, tx: 90, cls: 'handok', lines: ['The whole log,', 'with a proof.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['One at a time,', 'just the triples.'] }),
});
