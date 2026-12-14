// The book's JSON-LD Rules cartoons, written to assets/book/jsonld-rules/.
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/jsonld-rules/', import.meta.url));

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
