// The cartoons of the guide to RDF Messages in every rule language, written
// to assets/guides/message-languages/ by: node guides/cartoons/message-languages.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/message-languages/', import.meta.url));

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
writeFrame(OUT, '01-one-model.svg', {
  title: 'Mind holds out one envelope, and an arrow leads from it to one green box, the payload, holding two triple terms: sensor A, and 29. Below it six tags, N3, SPARQL, SRL, JRL, Prolog and LE, each send a line up to that same box. Mind says: one message, its triple terms. Checker says: every language reads the same triples.',
  height: 340,
  body: '        <path class="ln thin" d="M20 286 L620 286" stroke-dasharray="2 9"/>\n' + character('mind', 10, 126) +
    envelope(168, 110, 'message') +
    '        <path class="ln" d="M270 140 L296 140 M286 132 L296 140 L286 148"/>\n' +
    '        <rect class="mintf" x="304" y="96" width="160" height="90" rx="6"/>\n' +
    '        <text class="hand" x="384" y="120" font-size="17" text-anchor="middle">payload</text>\n' +
    '        <text class="mono" x="384" y="148" font-size="13" text-anchor="middle">&lt;&lt;( … :sensorA )&gt;&gt;</text><text class="mono" x="384" y="172" font-size="13" text-anchor="middle">&lt;&lt;( … 29 )&gt;&gt;</text>\n' +
    LANGUAGES.map((name, k) => {
      const x = 152 + k * 56;
      return `        <path class="ln thin" d="M${x + 25} 228 L${334 + k * 20} 186"/>\n` +
        `        <rect class="paperf" x="${x}" y="228" width="50" height="26" rx="4"/>\n` +
        `        <text class="mono" x="${x + 25}" y="246" font-size="11" text-anchor="middle">${name}</text>\n`;
    }).join('') +
    character('checker', 480, 126) +
    bubble({ x: 20, y: 40, w: 220, h: 56, tx: 90, lines: ['One message,', 'its triple terms.'] }) +
    bubble({ x: 380, y: 40, w: 250, h: 56, tx: 560, cls: 'handok', lines: ['Every language reads', 'the same triples.'] }),
});

// A payload holds its own triples: the sensor and its reading stay in one box.
writeFrame(OUT, '02-payload-box.svg', {
  title: 'Checker opens a box labelled payload 2 that holds sensor A and 29 °C, with a bell ringing above it, next to closed boxes labelled payload 1 and payload 3. Checker says: same box, same message. Mind says: one payload, its own triples.',
  body: GROUND + character('checker', 10, 70) +
    '        <rect class="paperf" x="150" y="150" width="90" height="62" rx="4"/><text class="hand" x="195" y="186" font-size="16" text-anchor="middle">payload 1</text>\n' +
    '        <rect class="peachf" x="256" y="130" width="112" height="82" rx="4"/><text class="hand" x="312" y="150" font-size="16" text-anchor="middle">payload 2</text>\n' +
    '        <text class="mono" x="312" y="176" font-size="13" text-anchor="middle">:sensorA</text><text class="mono" x="312" y="198" font-size="13" text-anchor="middle">29</text>\n' +
    '        <path class="hif" d="M298 120 Q298 92 312 92 Q326 92 326 120 Z"/><circle class="inkf" cx="312" cy="123" r="4"/>\n' +
    '        <rect class="paperf" x="384" y="150" width="90" height="62" rx="4"/><text class="hand" x="429" y="186" font-size="16" text-anchor="middle">payload 3</text>\n' +
    character('mind', 490, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 90, cls: 'handok', lines: ['Same box,', 'same message.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['One payload,', 'its own triples.'] }),
});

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
