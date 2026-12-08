import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/incomplete-records/', import.meta.url));

function card(x, y, w, heading, detail, fill = 'paperf') {
  const center = x + w / 2;
  return `        <g>
          <rect class="${fill}" x="${x}" y="${y}" width="${w}" height="55" rx="8"/>
          <text class="hand" x="${center}" y="${y + 23}" text-anchor="middle" font-size="17">${heading}</text>
          <text class="hand" x="${center}" y="${y + 42}" text-anchor="middle" font-size="14">${detail}</text>
        </g>\n`;
}

writeFrame(OUT, '01-register.svg', {
  title: 'Quill compares an absent decision with an empty rent field. Checker asks what the register actually confirms.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 8, 86, 0.88) + character('checker', 513, 86, 0.88) +
    bubble({ x: 14, y: 12, w: 227, h: 58, tx: 69, lines: ['Two spaces', 'without a value?'], size: 17 }) +
    bubble({ x: 365, y: 12, w: 260, h: 58, tx: 574, lines: ['What does the', 'register confirm?'], size: 17 }) +
    `        <path class="ln" d="M132 123 H505 M146 123 V217 M491 123 V217 M132 217 H505"/>
        <path class="ln thin" d="M320 123 V217"/>
        <path class="paperf" d="M195 93 H224 L235 104 V143 H195 Z"/>
        <path class="ln thin" d="M224 93 V105 H235"/>
        <path class="okl" d="M204 119 L212 127 L225 111"/>
        <rect class="paperf" x="398" y="93" width="40" height="50" rx="3" stroke-dasharray="4 4"/>
        <text class="hand" x="418" y="128" text-anchor="middle" font-size="25">?</text>
` +
    card(156, 149, 153, 'Decision', 'Confirmed absent', 'mintf') +
    card(331, 149, 150, 'Rent', 'Still unknown', 'skyf'),
});

writeFrame(OUT, '02-known-test.svg', {
  title: 'Mind uses a known false test to settle an AND question and a known true test to settle an OR question, with rent still unknown.',
  cast: ['mind'],
  body: GROUND + character('mind', 8, 91, 0.88) +
    bubble({ x: 14, y: 12, w: 243, h: 58, tx: 69, lines: ['These questions', 'are already settled.'], size: 17 }) +
    card(144, 86, 129, 'Rent high?', 'Unknown', 'skyf') +
    card(144, 158, 129, 'Rent high?', 'Unknown', 'skyf') +
    card(298, 86, 165, 'AND', 'Known false test') +
    card(298, 158, 165, 'OR', 'Known true test') +
    card(491, 86, 133, 'Answer', 'False', 'peachf') +
    card(491, 158, 133, 'Answer', 'True', 'mintf') +
    `        <path class="ln" d="M273 113 H291 M283 107 L291 113 L283 119 M463 113 H484 M476 107 L484 113 L476 119
          M273 185 H291 M283 179 L291 185 L283 191 M463 185 H484 M476 179 L484 185 L476 191"/>\n`,
});

writeFrame(OUT, '03-one-fact.svg', {
  title: "Quill enters the applicant's rent. The increase can now be calculated, and the comparison still needs the partner's rent.",
  cast: ['quill'],
  body: GROUND + character('quill', 8, 88, 0.88) +
    bubble({ x: 14, y: 12, w: 250, h: 58, tx: 69, lines: ['I have the applicant’s', 'rent now.'], size: 17 }) +
    card(151, 123, 184, 'Applicant’s rent', 'Now on record', 'mintf') +
    card(420, 83, 203, 'Rent increase', 'Amount calculated', 'mintf') +
    card(420, 157, 203, 'Compare rents', 'Need partner’s rent', 'skyf') +
    `        <path class="ln" d="M335 150 H373 V110 H413 M406 104 L413 110 L406 116
          M373 150 V184 H413 M406 178 L413 184 L406 190"/>\n`,
});
