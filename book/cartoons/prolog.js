// The book's Prolog cartoons, written to assets/book/prolog/ by:
// node book/cartoons/prolog.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/prolog/', import.meta.url));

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
