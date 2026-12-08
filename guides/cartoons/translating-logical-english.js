import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/translating-logical-english/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

writeFrame(OUT, '01-same-shape.svg', {
  title: 'Quill holds an English rule card and a Dutch rule card. Checker lays them over each other and says the shapes match.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 8, 86, 0.88) + character('checker', 513, 86, 0.88) +
    bubble({ x: 14, y: 12, w: 227, h: 58, tx: 69, lines: ['One rule,', 'two languages.'], size: 17 }) +
    bubble({ x: 390, y: 12, w: 235, h: 58, tx: 574, lines: ['Same shape,', 'same answers.'], size: 17 }) +
    card(140, 96, 160, 'is a citizen', 'if … and … or …', 'skyf') +
    card(140, 164, 160, 'is staatsburger', 'als … en … of …', 'mintf') +
    card(338, 130, 160, 'and · or · not', 'same rule shape', 'hif') +
    `        <path class="ln" d="M300 123 H318 V157 H331 M324 151 L331 157 L324 163 M300 191 H318 V157"/>\n`,
});

writeFrame(OUT, '02-letters.svg', {
  title: 'Mind points at a rule where the letters P, O and K connect the conditions, in German, Polish and Swedish alike.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 243, h: 58, tx: 69, lines: ['Letters refer back', 'in every language.'], size: 17 }) +
    card(150, 90, 150, 'Deutsch', 'eine Person P … P', 'skyf') +
    card(310, 90, 150, 'Polski', 'pewna osoba O … O', 'mintf') +
    card(470, 90, 150, 'Svenska', 'en person K … K', 'peachf') +
    card(270, 164, 230, 'One variable each', 'P · O · K', 'hif') +
    `        <path class="ln thin" d="M225 145 L330 164 M385 145 V164 M545 145 L440 164"/>\n`,
});

writeFrame(OUT, '03-compare.svg', {
  title: 'Checker compares two compiled programs line by line and finds one place where a name stands where a variable should be.',
  cast: ['checker'],
  body: GROUND + character('checker', 513, 86, 0.88) +
    bubble({ x: 360, y: 12, w: 265, h: 58, tx: 574, lines: ['A name where the', 'original has a variable.'], size: 17 }) +
    card(20, 86, 210, 'English program', 'schloss(Person, C, D)', 'skyf') +
    card(20, 160, 210, 'Translation', 'schloss(Person, "K C", D)', 'peachf') +
    card(270, 123, 200, 'Compare rules', 'one place differs') +
    `        <path class="ln" d="M230 113 H250 V150 H263 M256 144 L263 150 L256 156 M230 187 H250 V150"/>
        <path class="nol" d="M412 176 L430 194 M430 176 L412 194"/>\n`,
});
