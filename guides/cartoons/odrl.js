// The cartoons of the ODRL guide, written to assets/guides/odrl/ by:
// node guides/cartoons/odrl.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/odrl/', import.meta.url));

// A request card with a name and a decision stamped across it.
const request = (x, y, name, decision, cls) =>
  `        <rect class="paperf" x="${x}" y="${y}" width="132" height="76" rx="5"/>\n` +
  `        <text class="hand" x="${x + 66}" y="${y + 26}" font-size="17" text-anchor="middle">${name}</text>\n` +
  `        <text class="${cls}" x="${x + 66}" y="${y + 60}" font-size="15" text-anchor="middle">${decision}</text>\n`;

// The handicap card: allowed for Alice, a conflict for Bob.
writeFrame(OUT, '01-decisions.svg', {
  title: 'Checker holds two request cards, Alice stamped Allowed in green and Bob stamped Prohibited in red, and says: allowed for Alice, a conflict for Bob. Mind says: every decision has its reason.',
  body: GROUND + character('mind', 10, 70) +
    request(170, 120, 'Alice', 'Allowed', 'handok') + request(320, 120, 'Bob', 'Prohibited', 'handno') +
    character('checker', 480, 70) +
    bubble({ x: 20, y: 14, w: 250, h: 56, tx: 90, lines: ['Every decision', 'has its reason.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['Allowed for Alice,', 'a conflict for Bob.'] }),
});

// Streamed requests each get a report; one waits for its duty.
writeFrame(OUT, '02-duties.svg', {
  title: 'Three streamed requests arrive: ready is Allowed, pending is Undetermined and marketing is NotApplicable. Mind says: pending still waits for its duty evidence.',
  cast: ['mind'],
  body: GROUND +
    request(20, 130, 'ready', 'Allowed', 'handok') + request(160, 130, 'pending', 'Undetermined', 'hand') +
    request(300, 130, 'marketing', 'NotApplicable', 'hand') +
    character('mind', 470, 70) +
    bubble({ x: 360, y: 14, w: 270, h: 56, tx: 540, lines: ['Pending still waits', 'for its duty evidence.'] }),
});
