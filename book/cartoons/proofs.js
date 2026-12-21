// The book's proofs cartoons, written to assets/book/proofs/ by:
// node book/cartoons/proofs.js
import { fileURLToPath } from 'node:url';
import { GROUND, bubble, character, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/book/proofs/', import.meta.url));

// A card of monospaced lines at x, y; marked lines get a highlight. SVG
// collapses spaces, so a line's indentation moves it right instead.
const indent = (line) => Math.round((line.length - line.trimStart().length) * 7.2);
const card = (x, y, w, lines, { cls = 'paperf', marked = [] } = {}) =>
  `        <rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${lines.length * 18 + 14}" rx="4"/>\n` +
  lines.map((line, i) => (marked.includes(i) ? `        <rect fill="#ffd43b" x="${x + 6}" y="${y + 6 + i * 18}" width="${w - 12}" height="17" rx="2"/>\n` : '') +
    `        <text class="mono" x="${x + 10 + indent(line)}" y="${y + 20 + i * 18}" font-size="12">${line.trimStart()}</text>\n`).join('');

// Mind hands over a proof; Checker reads it against the program.
writeFrame(OUT, '01-check.svg', {
  title: 'Mind hands Checker a proof card. Checker compares it with the program card, not with anything Mind says, and says: I check it against the program, not against you.',
  body: GROUND + character('mind', 10, 70) +
    '        <g transform="translate(150 112) rotate(-5)"><rect class="paperf" width="120" height="80" rx="5"/>\n' +
    '          <text class="hand" x="12" y="24" font-size="18">proof.js</text>\n' +
    '          <path class="ln thin" d="M13 36 H100 M13 48 H88 M13 60 H96"/></g>\n' +
    '        <path class="ln" d="M278 150 L304 150 M294 142 L304 150 L294 158"/>\n' +
    card(310, 104, 186, ["fact(human('socrates'))", 'implies(human(X),', '        mortal(X))'], { cls: 'skyf' }) +
    '        <text class="hand" x="403" y="190" font-size="15" text-anchor="middle">the program</text>\n' +
    character('checker', 500, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 90, lines: ['Here is', 'my proof.'] }) +
    bubble({ x: 360, y: 14, w: 270, h: 56, tx: 560, size: 18, lines: ['I check it against the', 'program, not against you.'] }),
});

// A forged claim with no step behind it fails the check.
writeFrame(OUT, '02-forged.svg', {
  title: 'Quill slips an extra line, plato is mortal, into a proof. Checker marks that line with a red cross and says: no step supports this claim, failed.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 10, 70) +
    card(170, 96, 250, ['mortal(socrates)', 'mortal(plato)', 'step(mortal(socrates), ...)'], { marked: [1] }) +
    '        <path class="nol" d="M396 120 L410 134 M410 120 L396 134"/>\n' +
    '        <text class="handno" x="295" y="190" font-size="22" text-anchor="middle">failed</text>\n' +
    character('checker', 470, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 90, lines: ['Just one', 'more answer…'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 540, cls: 'handno', lines: ['No step supports', 'this claim.'] }),
});

// --unused points at the clauses no conclusion needs.
writeFrame(OUT, '03-unused.svg', {
  title: 'Quill asks which rules do nothing. Checker points at a program with three highlighted clauses and says: these three change no conclusion.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 10, 70) +
    card(170, 84, 270, ["fact(p('a'))", "fact(q('b'))", 'implied_by(s(X), q(X))', "fact(z('c'))", "implies([p('a'), not(s('a'))], ok)"], { marked: [1, 2, 3] }) +
    '        <path class="ln" d="M470 140 L450 140 M458 132 L450 140 L458 148"/>\n' +
    character('checker', 470, 70) +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 90, lines: ['Which rules', 'do nothing?'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 540, lines: ['These three change', 'no conclusion.'] }),
});

// A model proposes the rules; people review them, Checker the proof.
writeFrame(OUT, '04-review.svg', {
  title: 'Quill compares a regulation with the rules a model proposed from it and asks: is this rule what the law says? Below the rules, the proof is marked checked, and Checker says: yours to review; I check the proof.',
  cast: ['quill', 'checker'],
  body: GROUND + character('quill', 10, 70) +
    '        <g transform="translate(160 100) rotate(-4)"><rect class="paperf" width="104" height="96" rx="5"/>\n' +
    '          <text class="hand" x="52" y="24" font-size="15" text-anchor="middle">regulation</text>\n' +
    '          <path class="ln thin" d="M12 40 H92 M12 54 H84 M12 68 H90 M12 82 H70"/></g>\n' +
    '        <path class="ln" d="M272 148 L292 148 M284 140 L292 148 L284 156"/>\n' +
    card(298, 100, 150, ['eligible(P) :-', '  income(P, I),', '  lt(I, 35000).'], { cls: 'peachf' }) +
    '        <text class="hand" x="373" y="186" font-size="14" text-anchor="middle">a model proposed</text>\n' +
    '        <text class="handok" x="373" y="214" font-size="18" text-anchor="middle">proof checked</text>\n' +
    character('checker', 470, 70) +
    bubble({ x: 20, y: 14, w: 250, h: 56, tx: 90, size: 16, lines: ['Is this rule what', 'the law says?'] }) +
    bubble({ x: 370, y: 14, w: 260, h: 56, tx: 540, size: 16, cls: 'handok', lines: ['Yours to review.', 'I check the proof.'] }),
});
