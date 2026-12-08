import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/message-windows/', import.meta.url));

function reading(x, state, priority = 'Regular') {
  const isOpen = state === 'Open';
  return `        <g transform="translate(${x} 94)">
          <rect class="${isOpen ? 'skyf' : 'mintf'}" width="141" height="73" rx="8"/>
          <path class="ln thin" d="M16 58 V16 H41 V58 Z"/>
          ${isOpen ? '<path class="paperf" d="M16 16 L33 22 V63 L16 58 Z"/>' : '<circle class="inkf" cx="34" cy="38" r="2"/>'}
          <text class="hand" x="93" y="31" font-size="18" text-anchor="middle">${state}</text>
          <text class="hand" x="93" y="51" font-size="14" text-anchor="middle">${priority}</text>
        </g>\n`;
}

function board(states, conflict, verdict) {
  return `        <text class="hand" x="385" y="76" font-size="18" text-anchor="middle">Current window</text>
        <rect x="141" y="85" width="487" height="91" rx="12" fill="none" stroke="#1d2a44" stroke-width="2" stroke-dasharray="4 5"/>
` + states.map(([state, priority], index) => reading(151 + index * 159, state, priority)).join('') +
    `        <g>
          <rect class="${conflict ? 'peachf' : 'paperf'}" x="151" y="186" width="216" height="31" rx="7"/>
          <text class="hand" x="259" y="207" font-size="16" text-anchor="middle">${conflict ? 'Raw conflict present' : 'Raw readings agree'}</text>
        </g>
        <g>
          <rect class="${verdict === 'Closed' ? 'mintf' : 'hif'}" x="382" y="186" width="228" height="31" rx="7"/>
          <text class="hand" x="496" y="207" font-size="16" text-anchor="middle">Verdict · ${verdict}</text>
        </g>\n`;
}

function windowFrame(name, title, speaker, lines, states, conflict, verdict) {
  writeFrame(OUT, name, {
    title,
    cast: [speaker],
    body: GROUND + character(speaker, 8, 92, 0.88) +
      bubble({ x: 14, y: 12, w: 253, h: 58, tx: 69, lines, size: 17 }) + board(states, conflict, verdict),
  });
}

windowFrame('01-tie.svg',
  'Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.',
  'mind', ['Open and closed', 'tie for priority.'],
  [['Closed'], ['Open'], ['Closed']], true, 'Unresolved');

windowFrame('02-priority.svg',
  'Checker sees a stronger closed reading enter. The verdict becomes closed while the earlier open reading still causes a raw conflict.',
  'checker', ['Keep the conflict', 'beside the verdict.'],
  [['Open'], ['Closed'], ['Closed', 'Stronger']], true, 'Closed');

windowFrame('03-expiry.svg',
  'Quill watches the open reading leave the window. The readings now agree and the verdict remains closed.',
  'quill', ['The open reading', 'has left the window.'],
  [['Closed'], ['Closed', 'Stronger'], ['Closed']], false, 'Closed');
