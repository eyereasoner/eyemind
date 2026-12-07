import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/checked-decisions/', import.meta.url));

writeFrame(OUT, '01-review.svg', {
  title: 'Quill compares two reports. The corrected report changes from unclear to cooling, and Checker checks the new assessment.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 16, 70) + character('checker', 490, 70) +
    bubble({ x: 8, y: 12, w: 226, h: 56, tx: 80, lines: ['The replication', 'was corrected.'], size: 16 }) +
    bubble({ x: 418, y: 12, w: 212, h: 56, tx: 558, lines: ['The proof cites', 'the new report.'], size: 16 }) +
    '        <rect class="paperf" x="142" y="112" width="152" height="71" rx="6"/>\n' +
    '        <text class="hand" x="218" y="137" text-anchor="middle">March report</text>\n' +
    '        <text class="mono" x="218" y="160" font-size="13" text-anchor="middle">unclear effect</text>\n' +
    '        <path class="ln" d="M302 146 H332 L323 138 M332 146 L323 154"/>\n' +
    '        <rect class="mintf" x="340" y="112" width="152" height="71" rx="6"/>\n' +
    '        <text class="hand" x="416" y="137" text-anchor="middle">April correction</text>\n' +
    '        <text class="mono" x="416" y="160" font-size="13" text-anchor="middle">cooling</text>\n',
});
