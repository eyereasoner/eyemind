// The cartoons of the SPARQL guide, written to assets/guides/sparql/ by:
// node guides/cartoons/sparql.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/sparql/', import.meta.url));

// Quill's SELECT gets rows from Mind, and Checker checks them.
writeFrame(OUT, '01-select.svg', {
  title: 'Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 10, 70) +
    '        <g transform="translate(150 100) rotate(-4)"><rect class="mintf" width="150" height="56" rx="5"/>\n' +
    '          <text class="mono" x="10" y="24" font-size="13">SELECT ?person</text>\n' +
    '          <text class="mono" x="26" y="42" font-size="13">?team WHERE</text></g>\n' +
    '        <path class="ln" d="M306 140 L332 140 M322 132 L332 140 L322 148"/>\n' +
    '        <rect class="paperf" x="340" y="104" width="146" height="80" rx="4"/>\n' +
    '        <path class="ln thin" d="M340 130 L486 130 M398 104 L398 184"/>\n' +
    '        <text class="mono" x="350" y="122" font-size="12">person</text><text class="mono" x="408" y="122" font-size="12">team</text>\n' +
    '        <text class="mono" x="350" y="150" font-size="12">ada</text><text class="mono" x="408" y="150" font-size="12">platform</text>\n' +
    '        <text class="mono" x="350" y="172" font-size="12">linus</text><text class="mono" x="408" y="172" font-size="12">tools</text>\n' +
    character('mind', 490, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 80, lines: ['Who knows Rust,', 'and on which team?'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, lines: ['Two rows, with', 'a checked proof.'] }),
});

// An update corrects a reading and keeps the old one in a history graph.
writeFrame(OUT, '02-update.svg', {
  title: 'Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.',
  cast: ['mind'],
  body: GROUND +
    '        <rect class="skyf" x="40" y="96" width="150" height="70" rx="5"/><text class="hand" x="115" y="118" font-size="16" text-anchor="middle">current</text>\n' +
    '        <text class="mono" x="115" y="148" font-size="14" text-anchor="middle">north 18</text>\n' +
    '        <rect class="peachf" x="250" y="150" width="150" height="62" rx="5"/><text class="hand" x="325" y="172" font-size="16" text-anchor="middle">history</text>\n' +
    '        <text class="mono" x="325" y="198" font-size="14" text-anchor="middle">north 19</text>\n' +
    '        <path class="ln" d="M192 140 Q232 150 246 172 M234 168 L246 172 L244 160"/>\n' +
    character('mind', 450, 70) +
    bubble({ x: 360, y: 14, w: 270, h: 56, tx: 520, lines: ['One operation', 'after another.'] }),
});
