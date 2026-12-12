// The cartoons of the JSON-LD Rules guide, written to assets/guides/jsonld-rules/.
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/jsonld-rules/', import.meta.url));

writeFrame(OUT, '01-socrates.svg', {
  title: 'Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 2, 95, 0.8) + character('mind', 340, 82, 0.9) +
    '        <rect class="mintf" x="108" y="89" width="230" height="46" rx="6"/>\n' +
    '        <rect class="skyf" x="108" y="153" width="230" height="46" rx="6"/>\n' +
    '        <rect class="hif" x="259" y="99" width="66" height="26" rx="4"/>\n' +
    '        <rect class="hif" x="119" y="163" width="66" height="26" rx="4"/>\n' +
    '        <text class="mono" x="120" y="117" font-size="14">Socrates type</text>\n' +
    '        <text class="mono" x="270" y="117" font-size="14">Human</text>\n' +
    '        <text class="mono" x="130" y="181" font-size="14">Human</text>\n' +
    '        <text class="mono" x="193" y="181" font-size="13">subClassOf Mortal</text>\n' +
    '        <path class="ln thin" d="M292 136 C292 147 152 140 152 152"/>\n' +
    '        <path class="ln" d="M447 168 H467 M459 160 L467 168 L459 176"/>\n' +
    '        <rect class="paperf" x="474" y="133" width="143" height="66" rx="6"/>\n' +
    '        <text class="mono" x="546" y="157" font-size="15" text-anchor="middle">Socrates</text>\n' +
    '        <text class="mono" x="546" y="180" font-size="15" text-anchor="middle">type Mortal</text>\n' +
    bubble({ x: 16, y: 17, w: 231, h: 48, tx: 59, lines: ['Two facts in the data.'] }) +
    bubble({ x: 330, y: 17, w: 292, h: 48, tx: 405, size: 17, lines: ['Human links the two premises.'] }),
});

writeFrame(OUT, '02-ancestry.svg', {
  title: 'Mind follows the parent links from Alice through Bob to Carol. Checker traces the inferred ancestor link back to both parent facts.',
  body: GROUND + character('mind', 3, 92, 0.8) + character('checker', 521, 87, 0.83) +
    '        <path class="ln" d="M213 150 H275 M266 143 L275 150 L266 157 M359 150 H421 M412 143 L421 150 L412 157"/>\n' +
    '        <path class="ln" d="M173 179 C173 224 465 224 465 179 M458 189 L465 179 L472 189" stroke-dasharray="5 5"/>\n' +
    '        <rect class="skyf" x="131" y="127" width="82" height="47" rx="6"/>\n' +
    '        <rect class="paperf" x="277" y="127" width="82" height="47" rx="6"/>\n' +
    '        <rect class="mintf" x="424" y="127" width="82" height="47" rx="6"/>\n' +
    '        <text class="mono" x="172" y="156" font-size="16" text-anchor="middle">Alice</text>\n' +
    '        <text class="mono" x="318" y="156" font-size="16" text-anchor="middle">Bob</text>\n' +
    '        <text class="mono" x="465" y="156" font-size="16" text-anchor="middle">Carol</text>\n' +
    '        <text class="hand" x="245" y="139" font-size="16" text-anchor="middle">parent</text>\n' +
    '        <text class="hand" x="390" y="139" font-size="16" text-anchor="middle">parent</text>\n' +
    '        <text class="hand" x="319" y="202" font-size="18" text-anchor="middle">ancestor</text>\n' +
    bubble({ x: 16, y: 17, w: 271, h: 48, tx: 60, size: 17, lines: ['A second link reaches Carol.'] }) +
    bubble({ x: 341, y: 17, w: 281, h: 48, tx: 565, size: 17, lines: ['I can trace both parent facts.'] }),
});

writeFrame(OUT, '03-export.svg', {
  title: 'Notation3, SPARQL, Prolog and Logical English programs flow into one JSON-LD Rules document, whose if, and and then make an RDF dataset. Quill says every language exports to it, and Mind says its rules are RDF data too.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 2, 95, 0.8) + character('mind', 480, 82, 0.9) +
    ['N3', 'SPARQL', 'Prolog', 'LE'].map((name, i) =>
      `        <rect class="${i % 2 ? 'skyf' : 'mintf'}" x="120" y="${88 + 30 * i}" width="86" height="24" rx="4"/>\n` +
      `        <text class="mono" x="163" y="${105 + 30 * i}" font-size="13" text-anchor="middle">${name}</text>\n` +
      `        <path class="ln thin" d="M208 ${100 + 30 * i} C236 ${100 + 30 * i} 236 150 260 150"/>\n`).join('') +
    '        <path class="ln" d="M253 143 L261 150 L253 157"/>\n' +
    '        <rect class="paperf" x="268" y="92" width="190" height="116" rx="6"/>\n' +
    '        <text class="mono" x="280" y="120" font-size="14">{ "if": {...},</text>\n' +
    '        <text class="mono" x="297" y="142" font-size="14">"and": [...],</text>\n' +
    '        <text class="mono" x="297" y="164" font-size="14">"then": {...} }</text>\n' +
    '        <rect class="hif" x="295" y="176" width="136" height="24" rx="4"/>\n' +
    '        <text class="mono" x="363" y="193" font-size="14" text-anchor="middle">= RDF dataset</text>\n' +
    bubble({ x: 16, y: 17, w: 280, h: 48, tx: 59, size: 17, lines: ['Every language exports to it.'] }) +
    bubble({ x: 330, y: 17, w: 292, h: 48, tx: 540, size: 17, lines: ['And its rules are RDF data too.'] }),
});
