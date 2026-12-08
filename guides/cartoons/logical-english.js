// The cartoons of the Logical English guide, written to
// assets/guides/logical-english/ by: node guides/cartoons/logical-english.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/logical-english/', import.meta.url));

// Quill writes the conclusion in all twelve languages.
const slips = [['Socrates is mortal.', 'paperf'], ['Socrates is sterfelijk.', 'mintf'], ['Sócrates é mortal.', 'peachf'],
  ['Sócrates es mortal.', 'skyf'], ['Socrate est mortel.', 'hif'], ['Socrate è mortale.', 'mintf'],
  ['Sokrates ist sterblich.', 'peachf'], ['Sokrates är dödlig.', 'paperf'], ['Sokrates er dødelig.', 'skyf'],
  ['Sokrates er dødelig.', 'hif'], ['Ο Σωκράτης είναι θνητός.', 'mintf'], ['Sokrates jest śmiertelny.', 'peachf']];
writeFrame(OUT, '01-languages.svg', {
  title: 'Quill shows twelve slips that say Socrates is mortal. Mind checks the proofs.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 10, 70) +
    slips.map(([text, cls], i) => {
      const x = 132 + Math.floor(i / 6) * 195;
      const y = 78 + i % 6 * 24;
      return `        <rect class="${cls}" x="${x}" y="${y}" width="184" height="21" rx="3"/>` +
        `<text class="mono" x="${x + 8}" y="${y + 14}" font-size="11">${text}</text>\n`;
    }).join('') +
    character('mind', 520, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 80, lines: ['Twelve ways', 'to say it.'] }) +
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

// Quill gives the Dutch train example its history; Mind follows the route.
writeFrame(OUT, '03-trains.svg', {
  title: 'Quill adds a history page to a Dutch train example while Mind traces the route from Amsterdam through Brussels and Paris to Lyon. London has an arrow to Paris.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 16, 77) + character('mind', 502, 77) +
    '        <g transform="translate(115 120) rotate(-8)"><rect class="paperf" width="128" height="91" rx="5"/>\n' +
    '          <text class="hand" x="64" y="26" font-size="15" text-anchor="middle">Trein-netwerk</text>\n' +
    '          <path class="ln thin" d="M13 35 H115"/>\n' +
    '          <text class="hand" x="12" y="58" font-size="14">Historische</text>\n' +
    '          <text class="hand" x="12" y="75" font-size="14">achtergrond</text></g>\n' +
    '        <path class="ln" d="M272 125 H350 M365 125 L420 157 M430 164 L478 203 M333 199 L418 165"/>\n' +
    '        <path class="ln thin" d="M293 118 L301 125 L293 132 M326 118 L318 125 L326 132 M386 131 L391 140 L381 144 M405 141 L400 145 L403 153 M457 178 L463 190 L451 190 M394 166 L406 170 L401 181"/>\n' +
    '        <circle class="mintf" cx="266" cy="125" r="7"/><circle class="mintf" cx="357" cy="125" r="7"/>\n' +
    '        <circle class="mintf" cx="424" cy="161" r="7"/><circle class="mintf" cx="483" cy="207" r="7"/>\n' +
    '        <circle class="paperf" cx="326" cy="201" r="7"/>\n' +
    '        <text class="hand" x="269" y="101" font-size="16" text-anchor="middle">Amsterdam</text>\n' +
    '        <text class="hand" x="357" y="108" font-size="16" text-anchor="middle">Brussels</text>\n' +
    '        <text class="hand" x="439" y="147" font-size="16">Paris</text>\n' +
    '        <text class="hand" x="464" y="224" font-size="16">Lyon</text>\n' +
    '        <text class="hand" x="326" y="222" font-size="16" text-anchor="middle">London</text>\n' +
    bubble({ x: 21, y: 17, w: 246, h: 49, tx: 82, size: 17, lines: ['Every deck has a history.'] }) +
    bubble({ x: 366, y: 17, w: 254, h: 49, tx: 569, size: 17, lines: ['Amsterdam reaches Lyon.'] }),
});
