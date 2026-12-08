import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/guides/reading-logic-programs/', import.meta.url));
const DECK = fileURLToPath(new URL('../../assets/cartoons/', import.meta.url));

function node(x, y, width, label, fill = 'paperf') {
  return `        <rect class="${fill}" x="${x - width / 2}" y="${y - 14}" width="${width}" height="28" rx="6"/>
        <text class="mono" x="${x}" y="${y + 5}" text-anchor="middle" font-size="15">${label}</text>\n`;
}

writeFrame(DECK, 'field-note-binoculars.svg', {
  title: 'Quill reads a field note saying the ranger spots the child with the binoculars and asks who has the binoculars.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 94, 0.88) +
    bubble({ x: 14, y: 12, w: 214, h: 58, tx: 68, lines: ['Who has', 'the binoculars?'], size: 18 }) +
    `        <rect class="paperf" x="159" y="98" width="310" height="104" rx="12"/>
        <text class="hand" x="314" y="140" text-anchor="middle" font-size="23">The ranger spots the child</text>
        <text class="hand" x="314" y="171" text-anchor="middle" font-size="23">with the binoculars.</text>
        <path class="ln thin" d="M224 179 H406"/>
        <path class="skyf" d="M498 158 L516 112 H538 L548 158 Z M553 158 L564 112 H586 L604 158 Z"/>
        <path class="ln" d="M537 134 H565"/>
        <ellipse class="mintf" cx="523" cy="158" rx="25" ry="17"/>
        <ellipse class="mintf" cx="579" cy="158" rx="25" ry="17"/>
        <ellipse class="ln thin" cx="523" cy="158" rx="16" ry="10"/>
        <ellipse class="ln thin" cx="579" cy="158" rx="16" ry="10"/>
`,
});

writeFrame(OUT, '01-attachments.svg', {
  title: 'Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.',
  cast: ['mind'],
  body: GROUND + character('mind', 0, 101, 0.83) +
    bubble({ x: 9, y: 12, w: 190, h: 58, tx: 55, lines: ['The words fit', 'in two places.'], size: 18 }) +
    `        <path class="ln thin" d="M256 65 V120 L200 176 M256 120 L317 176 M491 65 L441 120 V176 M491 65 L557 120"/>
` +
    node(256, 65, 78, 'spots') + node(256, 120, 74, 'with', 'hif') +
    node(200, 176, 76, 'child') + node(317, 176, 116, 'binoculars', 'skyf') +
    node(491, 65, 78, 'using', 'hif') + node(441, 120, 76, 'spots') +
    node(441, 176, 76, 'child') + node(557, 120, 116, 'binoculars', 'skyf'),
});

writeFrame(DECK, 'orchard-tree.svg', {
  title: 'Quill reads three fruit labels from left to right on a branching orchard map. The left branch holds pear and quince, and the right branch holds plum.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 94, 0.88) +
    bubble({ x: 16, y: 12, w: 240, h: 58, tx: 70, lines: ['Pear, quince, plum.', 'That is the order on the map.'], size: 17 }) +
    `        <path class="ln" d="M413 58 L306 110 L235 167 M306 110 L371 167 M413 58 L529 167"/>
        <circle class="mintf" cx="413" cy="58" r="13"/>
        <circle class="mintf" cx="306" cy="110" r="13"/>
        <rect class="hif" x="183" y="166" width="104" height="38" rx="8"/>
        <rect class="peachf" x="319" y="166" width="104" height="38" rx="8"/>
        <rect class="skyf" x="477" y="166" width="104" height="38" rx="8"/>
        <text class="mono" x="235" y="191" text-anchor="middle" font-size="17">pear</text>
        <text class="mono" x="371" y="191" text-anchor="middle" font-size="17">quince</text>
        <text class="mono" x="529" y="191" text-anchor="middle" font-size="17">plum</text>
`,
});

writeFrame(OUT, '02-tree-tail.svg', {
  title: 'Mind starts with an empty tail. The right branch puts plum before it, and the left branch puts pear and quince before that same middle list.',
  cast: ['mind'],
  body: GROUND + character('mind', 513, 94, 0.88) +
    bubble({ x: 406, y: 12, w: 222, h: 58, tx: 574, lines: ['The right branch gives', 'the left branch its tail.'], size: 17 }) +
    `        <rect class="paperf" x="20" y="50" width="360" height="162" rx="10"/>
        <path class="ln thin" d="M20 104 H380 M20 158 H380 M118 50 V212"/>
        <text class="hand" x="36" y="83" font-size="19">Tail</text>
        <text class="hand" x="36" y="137" font-size="19">Middle</text>
        <text class="hand" x="36" y="191" font-size="19">Whole</text>
        <text class="mono" x="142" y="83" font-size="17">[]</text>
        <text class="mono" x="142" y="137" font-size="17">[plum]</text>
        <text class="mono" x="142" y="191" font-size="17">[pear, quince, plum]</text>
        <path class="ln thin" d="M397 80 V135 M391 129 L397 135 L403 129 M397 144 V189 M391 183 L397 189 L403 183"/>
`,
});

function tile(x, y, width, label, fill) {
  return `        <rect class="${fill}" x="${x}" y="${y}" width="${width}" height="35" rx="6"/>
        <text class="mono" x="${x + width / 2}" y="${y + 23}" text-anchor="middle" font-size="15">${label}</text>\n`;
}

writeFrame(OUT, '03-sensor-samples.svg', {
  title: 'Quill groups six sensor samples into three runs. Three idle samples come first, then two busy samples, then one idle sample.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 94, 0.88) +
    bubble({ x: 14, y: 12, w: 230, h: 58, tx: 70, lines: ['I keep the order and', 'count each stretch.'], size: 18 }) +
    ['idle', 'idle', 'idle', 'busy', 'busy', 'idle'].map((state, index) =>
      tile(142 + index * 75, 96, 65, state, state === 'idle' ? 'skyf' : 'peachf')).join('') +
    `        <path class="ln thin" d="M174 131 V145 H324 V131 M249 145 V168 M399 131 V145 H474 V131 M436 145 V168 M549 131 V168"/>
` +
    tile(185, 168, 128, 'idle × 3', 'skyf') + tile(379, 168, 114, 'busy × 2', 'peachf') + tile(500, 168, 98, 'idle × 1', 'skyf'),
});

writeFrame(DECK, 'sensor-run-boundary.svg', {
  title: 'Mind sees the first busy sample and closes the run of three idle samples. A new busy run starts at one.',
  cast: ['mind'],
  body: GROUND + character('mind', 513, 94, 0.88) +
    bubble({ x: 402, y: 12, w: 220, h: 58, tx: 572, lines: ['A different state', 'starts a fresh run.'], size: 18 }) +
    `        <text class="hand" x="100" y="90" text-anchor="middle" font-size="18">Current run</text>
        <text class="hand" x="99" y="163" text-anchor="middle" font-size="18">Next sample</text>
        <text class="hand" x="355" y="90" text-anchor="middle" font-size="18">Emit</text>
        <text class="hand" x="355" y="163" text-anchor="middle" font-size="18">Start</text>
        <path class="ln" d="M176 116 H265 M257 109 L265 116 L257 123 M176 188 H265 M257 181 L265 188 L257 195"/>
` +
    tile(32, 99, 135, 'idle × 3', 'skyf') + tile(32, 171, 135, 'busy', 'peachf') +
    tile(286, 99, 138, 'run(idle, 3)', 'skyf') + tile(286, 171, 138, 'busy × 1', 'peachf'),
});

function expressionNode(x, y, label, fill = 'paperf') {
  const width = label.length * 9 + 20;
  return `        <rect class="${fill}" x="${x - width / 2}" y="${y - 16}" width="${width}" height="32" rx="7"/>
        <text class="mono" x="${x}" y="${y + 5}" text-anchor="middle" font-size="15">${label}</text>\n`;
}

writeFrame(OUT, '04-fold.svg', {
  title: 'Mind folds the multiplication of two and three into six. The branch multiplying a sensor reading by four stays on the expression tree.',
  cast: ['mind'],
  body: GROUND + character('mind', 6, 105, 0.78) +
    bubble({ x: 11, y: 12, w: 199, h: 58, tx: 59, lines: ['I can do this part', 'before the reading arrives.'], size: 16 }) +
    `        <path class="ln thin" d="M271 75 L200 127 L165 180 M200 127 L234 180 M271 75 L341 127 L304 180 M341 127 L397 180"/>
        <path class="ln thin" d="M520 75 L461 127 M520 75 L565 127 L505 180 M565 127 L604 180"/>
        <path class="ln" d="M382 113 H436 M427 105 L436 113 L427 121"/>
` +
    expressionNode(271, 75, 'add') + expressionNode(200, 127, 'mul', 'hif') + expressionNode(341, 127, 'mul') +
    expressionNode(165, 180, '2', 'hif') + expressionNode(234, 180, '3', 'hif') + expressionNode(304, 180, 'reading', 'skyf') + expressionNode(397, 180, '4') +
    expressionNode(520, 75, 'add') + expressionNode(461, 127, '6', 'hif') + expressionNode(565, 127, 'mul') +
    expressionNode(505, 180, 'reading', 'skyf') + expressionNode(604, 180, '4'),
});

writeFrame(DECK, 'folded-formula-values.svg', {
  title: 'Checker compares the original and folded formulas. Both give twenty-six for a reading of five and forty-two for a reading of nine.',
  cast: ['checker'],
  body: GROUND + character('checker', 513, 94, 0.88) +
    bubble({ x: 397, y: 12, w: 228, h: 58, tx: 574, lines: ['Both formulas agree', 'for each reading we tried.'], size: 17 }) +
    `        <rect class="mintf" x="26" y="52" width="356" height="157" rx="10"/>
        <path class="ln thin" d="M26 101 H382 M26 155 H382 M145 52 V209 M263 52 V209"/>
        <text class="hand" x="85" y="82" text-anchor="middle" font-size="19">Reading</text>
        <text class="hand" x="204" y="82" text-anchor="middle" font-size="19">Original</text>
        <text class="hand" x="323" y="82" text-anchor="middle" font-size="19">Folded</text>
        <text class="mono" x="85" y="135" text-anchor="middle" font-size="18">5</text>
        <text class="mono" x="204" y="135" text-anchor="middle" font-size="18">26</text>
        <text class="mono" x="323" y="135" text-anchor="middle" font-size="18">26</text>
        <text class="mono" x="85" y="189" text-anchor="middle" font-size="18">9</text>
        <text class="mono" x="204" y="189" text-anchor="middle" font-size="18">42</text>
        <text class="mono" x="323" y="189" text-anchor="middle" font-size="18">42</text>
`,
});

function table(x, label, center) {
  const rows = ['×eab', 'eeab', `aa${center}e`, 'bbea'];
  const cells = rows.map((row, i) => [...row].map((letter, j) =>
    `        <text class="mono" x="${x + j * 38 + 19}" y="${106 + i * 32}" text-anchor="middle" font-size="17">${letter}</text>\n`).join('')).join('');
  return `        <text class="hand" x="${x + 76}" y="70" text-anchor="middle" font-size="20">${label}</text>
        <rect class="paperf" x="${x}" y="84" width="152" height="128" rx="6"/>
        <rect class="${center === 'a' ? 'peachf' : 'mintf'}" x="${x + 76}" y="148" width="38" height="32"/>
        <path class="ln thin" d="M${x} 116 h152 M${x} 148 h152 M${x} 180 h152 M${x + 38} 84 v128 M${x + 76} 84 v128 M${x + 114} 84 v128"/>
` + cells;
}

writeFrame(DECK, 'operation-table-change.svg', {
  title: 'Quill compares two operation tables. The cell in row a and column a changes from b to a, while the other entries stay the same.',
  cast: ['quill'],
  body: GROUND + character('quill', 8, 94, 0.88) +
    bubble({ x: 10, y: 12, w: 166, h: 58, tx: 69, lines: ['I changed', 'one cell.'], size: 18 }) +
    table(202, 'Cyclic', 'b') + table(436, 'Changed', 'a') +
    `        <path class="ln" d="M373 164 H416 M408 157 L416 164 L408 171"/>\n`,
});

writeFrame(OUT, '05-counterexample.svg', {
  title: 'Checker uses the changed table to group a, a and b in two ways. Grouping the first two gives e, and grouping the last two gives a.',
  cast: ['checker'],
  body: GROUND + character('checker', 513, 94, 0.88) +
    bubble({ x: 390, y: 12, w: 234, h: 58, tx: 573, lines: ['Same three inputs.', 'Two different results.'], size: 18 }) +
    `        <rect class="paperf" x="30" y="73" width="320" height="51" rx="9"/>
        <rect class="paperf" x="30" y="151" width="320" height="51" rx="9"/>
        <text class="mono" x="190" y="105" text-anchor="middle" font-size="22">(a × a) × b = a × b = e</text>
        <text class="mono" x="190" y="183" text-anchor="middle" font-size="22">a × (a × b) = a × e = a</text>
        <path class="ln thin" d="M370 100 H391 V176 H370"/>
        <text class="mono" x="411" y="145" font-size="24">≠</text>
`,
});
