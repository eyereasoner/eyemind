// The cartoon kit of the books and the guides: their style, the characters
// Mind, Checker and Quill as SVG symbols, speech bubbles, and a writer for one
// frame. A guide's scene script (guides/cartoons/TOPIC.js) draws its frames
// with it, so every guide keeps the look of The Art of eyemind.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const STYLE = `<style>
  .ln { fill: none; stroke: #1d2a44; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .thin { stroke-width: 2; }
  .inkf { fill: #1d2a44; }
  .paperf { fill: #ffffff; stroke: #1d2a44; stroke-width: 3; stroke-linejoin: round; }
  .skyf { fill: #c7dbff; stroke: #1d2a44; stroke-width: 3; stroke-linejoin: round; }
  .hif { fill: #ffd43b; stroke: #1d2a44; stroke-width: 3; stroke-linejoin: round; }
  .peachf { fill: #f7c5a9; stroke: #1d2a44; stroke-width: 3; stroke-linejoin: round; }
  .mintf { fill: #b8e3c9; stroke: #1d2a44; stroke-width: 3; stroke-linejoin: round; }
  .okl { fill: none; stroke: #16a34a; stroke-width: 4; stroke-linejoin: round; }
  .nol { fill: none; stroke: #dc2626; stroke-width: 4; stroke-linejoin: round; }
  .hand { font-family: "Patrick Hand", "Comic Neue", "Comic Sans MS", "Chalkboard SE", cursive; fill: #1d2a44; }
  .handok { font-family: "Patrick Hand", "Comic Neue", "Comic Sans MS", "Chalkboard SE", cursive; fill: #16a34a; }
  .handno { font-family: "Patrick Hand", "Comic Neue", "Comic Sans MS", "Chalkboard SE", cursive; fill: #dc2626; }
  .mono { font-family: "JetBrains Mono", Menlo, Consolas, monospace; fill: #1d2a44; }
</style>`;

export const CHARACTERS = {
  mind: `    <symbol id="mind" viewBox="0 0 120 140">
      <path class="skyf" d="M18 70 C14 34 40 12 62 12 C88 12 106 34 102 70 C100 98 86 112 60 112 C34 112 20 98 18 70 Z"/>
      <ellipse class="paperf" cx="60" cy="58" rx="24" ry="20"/>
      <g class="blink"><circle class="inkf" cx="64" cy="58" r="9"/><circle fill="#ffffff" cx="67" cy="55" r="3"/></g>
      <path class="ln thin" d="M50 90 Q60 97 72 90"/>
      <path class="ln" d="M40 112 L36 132 M80 112 L84 132 M28 132 L44 132 M76 132 L92 132"/>
      <path class="ln" d="M60 12 L60 2"/><circle class="hif" cx="60" cy="2" r="4"/>
    </symbol>`,
  checker: `    <symbol id="checker" viewBox="0 0 120 140">
      <rect fill="#f3d697" stroke="#1d2a44" stroke-width="3" stroke-linejoin="round" x="28" y="30" width="64" height="82" rx="6"/>
      <path class="ln thin" d="M38 48 L82 48 M38 60 L82 60 M38 72 L70 72"/>
      <path class="ln" d="M44 112 L40 132 M76 112 L80 132 M32 132 L48 132 M72 132 L88 132"/>
      <circle class="inkf" cx="48" cy="88" r="4"/><circle class="inkf" cx="72" cy="88" r="4"/>
      <path class="ln thin" d="M50 102 L70 102"/>
      <path class="ln" d="M44 80 L54 78 M66 78 L76 80"/>
    </symbol>`,
  quill: `    <symbol id="quill" viewBox="0 0 120 140">
      <g transform="translate(0 14)">
        <rect fill="#b8e3c9" stroke="#1d2a44" stroke-width="3" stroke-linejoin="round" x="40" y="8" width="40" height="80" rx="16"/>
        <path class="ln thin" d="M40 32 L80 32 M74 12 L74 44"/>
        <circle class="inkf" cx="52" cy="54" r="4"/><circle class="inkf" cx="68" cy="54" r="4"/>
        <path class="ln thin" d="M52 68 Q60 75 68 68"/>
        <path class="paperf" d="M44 88 L76 88 L60 118 Z"/>
        <path class="ln thin" d="M60 96 L60 110"/><circle class="inkf" cx="60" cy="96" r="2.5"/>
      </g>
    </symbol>`,
};

// A character standing at x, y; scale 1 is the books' size, 140 by 163.
export const character = (name, x, y, scale = 1) => `        <use href="#${name}" x="${x}" y="${y}" width="${140 * scale}" height="${163 * scale}"/>\n`;

// The dotted ground line the characters stand on.
export const GROUND = '        <path class="ln thin" d="M20 230 L620 230" stroke-dasharray="2 9"/>\n';

// A speech bubble x, y, w, h whose tail points at tx, below it or above it,
// with its lines of text centred.
export function bubble({ x, y, w, h, tx, lines, cls = 'hand', size = 20, tail = 'down' }) {
  const r = 12;
  const d = tail === 'down'
    ? `M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} ` +
      `L${tx + 10} ${y + h} L${tx} ${y + h + 18} L${tx - 6} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z`
    : `M${x + r} ${y} L${tx - 6} ${y} L${tx} ${y - 18} L${tx + 10} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} ` +
      `Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z`;
  const step = size + 4, first = y + h / 2 + size / 3 - ((lines.length - 1) * step) / 2;
  return `        <path class="paperf" d="${d}"/>\n` + lines.map((line, i) =>
    `        <text class="${cls}" x="${x + w / 2}" y="${Math.round(first + i * step)}" font-size="${size}" text-anchor="middle">${line}</text>\n`).join('');
}

// Write one frame: its title is the image's description, and cast the
// characters whose symbols it uses.
export function writeFrame(directory, name, { title, body, cast = ['mind', 'checker'], height = 284 }) {
  mkdirSync(directory, { recursive: true });
  const text = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 664 ${height}" width="664" height="${height}" role="img">\n${STYLE}\n<defs>\n` +
    `${cast.map((c) => CHARACTERS[c]).join('\n')}\n  </defs>\n` +
    `<rect x="-10" y="-10" width="660" height="${height - 4}" rx="6" fill="#ffffff" stroke="#1d2a44" stroke-width="2.5"/>\n` +
    `        <title>${title}</title>\n${body}      </svg>\n`;
  writeFileSync(join(directory, name), text);
}
