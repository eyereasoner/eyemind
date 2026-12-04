// The weekend edition's four cartoons, with the books' characters.
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/blog/2026-12-04/', import.meta.url));

writeFrame(OUT, '01-prolog.svg', {
  title: 'Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.',
  cast: ['quill', 'mind', 'checker'],
  body: GROUND + character('quill', 8, 92, 0.88) + character('mind', 257, 73) + character('checker', 511, 73) +
    '        <g transform="translate(113 87) rotate(-6)"><rect class="mintf" width="137" height="66" rx="5"/>\n' +
    '          <text class="hand" x="12" y="24" font-size="18">socrates.pl</text>\n' +
    '          <text class="mono" x="12" y="48" font-size="12">?- mortal(Who).</text></g>\n' +
    '        <path class="ln" d="M225 172 H273 M263 165 L273 172 L263 179"/>\n' +
    '        <g transform="translate(391 100) rotate(5)"><rect class="paperf" width="128" height="82" rx="5"/>\n' +
    '          <text class="hand" x="11" y="24" font-size="18">proof.js</text>\n' +
    '          <path class="ln thin" d="M13 34 H78 M13 43 H90 M13 52 H66"/>\n' +
    '          <text class="handok" x="66" y="73" font-size="19" text-anchor="middle">checked</text></g>\n' +
    bubble({ x: 16, y: 19, w: 206, h: 48, tx: 79, lines: ['Who is mortal?'] }) +
    bubble({ x: 236, y: 16, w: 225, h: 48, tx: 331, size: 17, lines: ['Socrates, with a proof.'] }) +
    bubble({ x: 475, y: 19, w: 148, h: 48, tx: 579, lines: ['It checks.'] }),
});

writeFrame(OUT, '02-crossing.svg', {
  title: 'Mind pilots a boat with the goat aboard. On the far bank, Checker holds two route cards, one with the wolf first and the other with the cabbage first. Both plans take seven crossings.',
  body:
    '        <path fill="#dbeafe" d="M56 147 Q179 133 257 145 T490 153 L452 239 H23 Z"/>\n' +
    '        <path class="ln thin" d="M20 241 Q112 232 184 242 T354 246 T620 234 M51 186 Q76 179 102 186 M373 203 Q396 196 420 203 M92 221 Q129 213 161 222"/>\n' +
    character('mind', 139, 66, 0.86) +
    '        <path class="peachf" d="M131 171 H363 L332 211 H164 Z"/>\n' +
    '        <path class="ln" d="M212 163 L179 221 M173 216 L186 224 L177 238 L166 230 Z"/>\n' +
    '        <path class="paperf" d="M251 157 Q254 139 284 140 L302 119 L319 124 L323 141 L308 147 L304 167 H293 L287 156 L278 156 L276 169 H263 L263 155 Z"/>\n' +
    '        <path class="ln thin" d="M304 121 L300 110 M311 121 L311 109 M322 140 L324 151"/>\n' +
    '        <circle class="inkf" cx="313" cy="132" r="2"/>\n' +
    '        <path class="ln" d="M370 139 Q399 128 424 141 M413 130 L424 141 L409 145"/>\n' +
    character('checker', 526, 106, 0.86) +
    '        <g transform="translate(418 141) rotate(-6)"><rect class="mintf" width="130" height="43" rx="5"/>\n' +
    '          <text class="hand" font-size="15" text-anchor="middle"><tspan x="65" y="18">Wolf before</tspan> <tspan x="65" y="34">cabbage</tspan></text></g>\n' +
    '        <g transform="translate(425 185) rotate(6)"><rect class="hif" width="147" height="43" rx="5"/>\n' +
    '          <text class="hand" font-size="15" text-anchor="middle"><tspan x="73.5" y="18">Cabbage</tspan> <tspan x="73.5" y="34">before wolf</tspan></text></g>\n' +
    bubble({ x: 33, y: 17, w: 243, h: 50, tx: 194, lines: ['The goat goes first.'] }) +
    bubble({ x: 367, y: 17, w: 251, h: 67, tx: 550, lines: ['Two plans.', 'Seven crossings each.'] }),
});

writeFrame(OUT, '03-fibonacci.svg', {
  title: 'Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.',
  body: GROUND + character('mind', 12, 73) + character('checker', 490, 73) +
    '        <path class="ln" d="M319 112 H365 M354 105 L365 112 L354 119 M254 138 Q255 176 311 175 M300 168 L311 175 L302 182 M412 138 L395 154 M398 143 L395 154 L406 150"/>\n' +
    '        <rect class="skyf" x="207" y="90" width="112" height="45" rx="5"/>\n' +
    '        <rect class="paperf" x="366" y="90" width="112" height="45" rx="5"/>\n' +
    '        <rect class="hif" x="312" y="155" width="112" height="48" rx="5"/>\n' +
    '        <text class="mono" x="263" y="118" font-size="16" text-anchor="middle">F(300)</text>\n' +
    '        <text class="mono" x="422" y="118" font-size="16" text-anchor="middle">F(299)</text>\n' +
    '        <text class="mono" x="368" y="185" font-size="16" text-anchor="middle">F(298)</text>\n' +
    '        <path class="okl" d="M439 181 L447 190 L464 170"/>\n' +
    bubble({ x: 21, y: 17, w: 223, h: 49, tx: 83, lines: ['Compute it once.'] }) +
    bubble({ x: 397, y: 17, w: 224, h: 49, tx: 559, size: 17, lines: ['I can follow both links.'] }),
});

writeFrame(OUT, '04-trains.svg', {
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
