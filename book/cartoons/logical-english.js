// The book's Logical English cartoons, written to
// assets/book/logical-english/ by: node book/cartoons/logical-english.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/logical-english/', import.meta.url));

// Quill writes the conclusion in all ten languages.
const slips = [['Socrates is mortal.', 'paperf'], ['Socrates is sterfelijk.', 'mintf'], ['Sócrates é mortal.', 'peachf'],
  ['Sócrates es mortal.', 'skyf'], ['Socrate est mortel.', 'hif'], ['Socrate è mortale.', 'mintf'],
  ['Sokrates ist sterblich.', 'peachf'], ['Sokrates är dödlig.', 'paperf'], ['Sokrates er dødelig.', 'skyf'],
  ['Sokrates jest śmiertelny.', 'peachf']];
writeFrame(OUT, '01-languages.svg', {
  title: 'Quill shows ten slips that say Socrates is mortal. Mind checks the proofs.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 10, 70) +
    slips.map(([text, cls], i) => {
      const x = 132 + Math.floor(i / 5) * 195;
      const y = 89 + i % 5 * 24;
      return `        <rect class="${cls}" x="${x}" y="${y}" width="184" height="21" rx="3"/>` +
        `<text class="mono" x="${x + 8}" y="${y + 14}" font-size="11">${text}</text>\n`;
    }).join('') +
    character('mind', 520, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 80, lines: ['Ten ways', 'to say it.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 565, lines: ['Same reasoning,', 'checked proofs.'] }),
});

// Mind explains a French answer from its proof; Checker has checked it.
writeFrame(OUT, '02-explain.svg', {
  title: 'Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.',
  body: GROUND + character('mind', 20, 70) +
    '        <g transform="translate(176 104) rotate(-3)"><rect class="paperf" width="236" height="78" rx="5"/>\n' +
    '          <text class="mono" x="12" y="26" font-size="13">Socrate est mortel</text>\n' +
    '          <text class="mono" x="32" y="46" font-size="13">car Socrate est</text>\n' +
    '          <text class="mono" x="32" y="66" font-size="13">un être humain.</text></g>\n' +
    character('checker', 470, 70) +
    '        <path class="okl" d="M432 150 L442 162 L462 136"/>\n' +
    bubble({ x: 20, y: 14, w: 250, h: 56, tx: 90, lines: ['Here is why,', 'in French.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 540, cls: 'handok', lines: ['And every reason', 'is checked.'] }),
});
