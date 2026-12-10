// The cartoons for the introduction to JSON-LD and JSON-LD Rules.
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/jsonld-intro/', import.meta.url));

writeFrame(OUT, '01-links.svg', {
  title: 'Quill shows two arrows from Alice’s identifier. The name arrow points to the text Alice, and the parentOf arrow points to Bob’s identifier.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 84, 0.9) +
    '        <rect class="skyf" x="143" y="126" width="120" height="50" rx="6"/>\n' +
    '        <rect class="paperf" x="456" y="77" width="155" height="54" rx="6"/>\n' +
    '        <rect class="skyf" x="456" y="170" width="155" height="54" rx="6"/>\n' +
    '        <text class="mono" x="203" y="157" font-size="18" text-anchor="middle">ex:alice</text>\n' +
    '        <text class="mono" x="533" y="101" font-size="18" text-anchor="middle">"Alice"</text>\n' +
    '        <text class="hand" x="533" y="121" font-size="16" text-anchor="middle">text</text>\n' +
    '        <text class="mono" x="533" y="194" font-size="18" text-anchor="middle">ex:bob</text>\n' +
    '        <text class="hand" x="533" y="214" font-size="16" text-anchor="middle">identifier</text>\n' +
    '        <path class="ln" d="M263 139 C345 139 366 104 456 104 M446 96 L456 104 L446 112"/>\n' +
    '        <path class="ln" d="M263 163 C345 163 366 197 456 197 M446 189 L456 197 L446 205"/>\n' +
    '        <text class="mono" x="347" y="112" font-size="16" text-anchor="middle">name</text>\n' +
    '        <text class="mono" x="347" y="201" font-size="16" text-anchor="middle">parentOf</text>\n' +
    bubble({ x: 16, y: 17, w: 293, h: 48, tx: 70, lines: ['Two facts about Alice.'] }),
});

writeFrame(OUT, '02-ancestry.svg', {
  title: 'Quill shows a parent link from Alice to Bob. Mind adds an ancestor link between the same two people.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 8, 84, 0.9) + character('mind', 506, 84, 0.9) +
    '        <rect class="mintf" x="138" y="138" width="90" height="48" rx="6"/>\n' +
    '        <rect class="skyf" x="412" y="138" width="90" height="48" rx="6"/>\n' +
    '        <text class="hand" x="183" y="169" font-size="22" text-anchor="middle">Alice</text>\n' +
    '        <text class="hand" x="457" y="169" font-size="22" text-anchor="middle">Bob</text>\n' +
    '        <path class="ln" d="M228 153 C274 116 366 116 412 153 M400 150 L412 153 L406 143"/>\n' +
    '        <path class="ln" d="M228 172 C274 208 366 208 412 172" stroke-dasharray="5 5"/>\n' +
    '        <path class="ln" d="M400 175 L412 172 L406 182"/>\n' +
    '        <text class="mono" x="320" y="111" font-size="17" text-anchor="middle">parentOf</text>\n' +
    '        <text class="mono" x="320" y="220" font-size="17" text-anchor="middle">ancestorOf</text>\n' +
    bubble({ x: 16, y: 17, w: 240, h: 48, tx: 70, lines: ['Alice is Bob’s parent.'] }) +
    bubble({ x: 365, y: 17, w: 260, h: 48, tx: 570, lines: ['So she’s his ancestor.'] }),
});

writeFrame(OUT, '03-check-children.svg', {
  title: 'Quill lists Bob as Alice’s expected child. Mind follows the parentOf arrow from Alice to Bob and confirms the list.',
  cast: ['quill', 'mind'],
  body: GROUND + character('quill', 8, 84, 0.9) + character('mind', 506, 84, 0.9) +
    '        <text class="mono" x="204" y="111" font-size="17" text-anchor="middle">list</text>\n' +
    '        <path class="ln" d="M153 132 H142 V190 H153 M255 132 H266 V190 H255"/>\n' +
    '        <rect class="skyf" x="158" y="137" width="92" height="48" rx="6"/>\n' +
    '        <text class="hand" x="204" y="168" font-size="22" text-anchor="middle">Bob</text>\n' +
    '        <text class="mono" x="404" y="111" font-size="17" text-anchor="middle">@graph</text>\n' +
    '        <rect class="mintf" x="306" y="137" width="73" height="48" rx="6"/>\n' +
    '        <rect class="skyf" x="429" y="137" width="73" height="48" rx="6"/>\n' +
    '        <text class="hand" x="342" y="168" font-size="22" text-anchor="middle">Alice</text>\n' +
    '        <text class="hand" x="465" y="168" font-size="22" text-anchor="middle">Bob</text>\n' +
    '        <path class="ln" d="M379 161 H429 M419 154 L429 161 L419 168"/>\n' +
    '        <text class="mono" x="404" y="207" font-size="15" text-anchor="middle">parentOf</text>\n' +
    bubble({ x: 16, y: 17, w: 240, h: 48, tx: 70, lines: ['I expect Bob.'] }) +
    bubble({ x: 355, y: 17, w: 270, h: 48, tx: 570, lines: ['The family data agrees.'] }),
});
