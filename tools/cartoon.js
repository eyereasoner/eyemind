// The book's cartoons share Mind, Checker and Quill as SVG symbols, speech bubbles,
// and a frame writer for the scene scripts in book/cartoons/.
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

// A character standing at x, y; scale 1 is 140 by 163.
export const character = (name, x, y, scale = 1) => `        <use href="#${name}" x="${x}" y="${y}" width="${140 * scale}" height="${163 * scale}"/>\n`;

// The dotted ground line the characters stand on.
export const GROUND = '        <path class="ln thin" d="M20 230 L620 230" stroke-dasharray="2 9"/>\n';

// A speech bubble x, y, w, h whose tail points at tx, below it or above it,
// with its lines of text centred. Its place is settled when the frame is
// written: a tail pointing down then reaches the head of the character it
// points at, and the bubble keeps clear of the frame's edges.
export const bubble = (spec) => `\u0001${encodeURIComponent(JSON.stringify(spec))}\u0001`;

// The top of each character's head in its symbol's units, and the symbols'
// scale: a 120 by 140 view box drawn 140 by 163 at scale 1.
const HEAD_TOP = { mind: -1, checker: 29, quill: 21 };
const UNIT = 163 / 140;

// The characters a frame's body places, with the centre and top of each head.
function charactersIn(body) {
  return [...body.matchAll(/<use href="#(\w+)" x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"\/>/g)]
    .map(([, name, x, y, width]) => {
      const scale = Number(width) / 140;
      return { cx: Number(x) + 70 * scale, top: Number(y) + HEAD_TOP[name] * UNIT * scale };
    });
}

const clamp = (value, low, high) => Math.min(Math.max(value, low), high);

// Draw a bubble at its settled place. A tail pointing down runs from the
// bubble to the head of the nearest character below it; without one it keeps
// its own length.
function drawBubble({ x, y, w, h, tx, lines, cls = 'hand', size = 20, tail = 'down' }, characters) {
  const r = 12;
  let tip = tail === 'down' ? y + h + 18 : y - 18;
  if (tail === 'down') {
    const [speaker] = characters.filter((c) => c.top > y + h - 4 && Math.abs(c.cx - tx) <= 90)
      .sort((a, b) => Math.abs(a.cx - tx) - Math.abs(b.cx - tx));
    if (speaker) {
      tx = Math.round(speaker.cx);
      tip = Math.round(speaker.top);
      // A bubble too close to the head moves up, as far as the frame allows.
      if (tip - (y + h) < 10) y = Math.max(-2, tip - 10 - h);
    }
  }
  // Keep the bubble clear of the frame, whose inner edges are at -10 and 650.
  x = clamp(x, 4, 636 - w);
  // The tail leaves the flat part of the bubble's edge, nearest the speaker.
  const base = clamp(tx, x + r + 8, x + w - r - 12);
  const d = tail === 'down'
    ? `M${x + r} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} ` +
      `L${base + 10} ${y + h} L${tx} ${tip} L${base - 6} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z`
    : `M${x + r} ${y} L${base - 6} ${y} L${tx} ${tip} L${base + 10} ${y} L${x + w - r} ${y} Q${x + w} ${y} ${x + w} ${y + r} L${x + w} ${y + h - r} ` +
      `Q${x + w} ${y + h} ${x + w - r} ${y + h} L${x + r} ${y + h} Q${x} ${y + h} ${x} ${y + h - r} L${x} ${y + r} Q${x} ${y} ${x + r} ${y} Z`;
  const step = size + 4, first = y + h / 2 + size / 3 - ((lines.length - 1) * step) / 2;
  return `        <path class="paperf" d="${d}"/>\n` + lines.map((line, i) =>
    `        <text class="${cls}" x="${x + w / 2}" y="${Math.round(first + i * step)}" font-size="${size}" text-anchor="middle">${line}</text>\n`).join('');
}

// Write one frame: its title is the image's description, and cast the
// characters whose symbols it uses.
export function writeFrame(directory, name, { title, body, cast = ['mind', 'checker'], height = 284 }) {
  mkdirSync(directory, { recursive: true });
  const characters = charactersIn(body);
  body = body.replace(/\u0001([^\u0001]*)\u0001/g, (_, spec) => drawBubble(JSON.parse(decodeURIComponent(spec)), characters));
  const text = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -12 664 ${height}" width="664" height="${height}" role="img">\n${STYLE}\n<defs>\n` +
    `${cast.map((c) => CHARACTERS[c]).join('\n')}\n  </defs>\n` +
    `<rect x="-10" y="-10" width="660" height="${height - 4}" rx="6" fill="#ffffff" stroke="#1d2a44" stroke-width="2.5"/>\n` +
    `        <title>${title}</title>\n${body}      </svg>\n`;
  writeFileSync(join(directory, name), text);
}
