// The cartoons of the post of 2 December 2026, "A week of eyemind", written
// to assets/blog/2026-12-02/ by: node blog/cartoons/2026-12-02.js
import { fileURLToPath } from 'node:url';
import { bubble, character, GROUND, writeFrame } from '../../tools/cartoon.js';

const OUT = fileURLToPath(new URL('../../assets/blog/2026-12-02/', import.meta.url));

// Mind unrolls the week's release tags; Checker ticks off the tests.
writeFrame(OUT, '01-week.svg', {
  title: 'Mind unrolls a long strip of release tags from v0.9.1 to v0.9.49 and says: 48 releases in one week. Checker holds a checklist with three green ticks and says: 14,113 tests, all passed.',
  body: GROUND + character('mind', 10, 70) +
    '        <path class="paperf" d="M140 150 L420 138 L422 178 L142 190 Z"/>\n' +
    [['v0.9.1', 160], ['v0.9.25', 254], ['v0.9.49', 348]].map(([tag, x], i) =>
      `        <text class="mono" x="${x}" y="${172 - i * 4}" font-size="13" transform="rotate(-2.5 ${x} ${172 - i * 4})">${tag}</text>\n`).join('') +
    '        <text class="hand" x="236" y="172" font-size="16">…</text><text class="hand" x="330" y="168" font-size="16">…</text>\n' +
    character('checker', 480, 70) +
    '        <rect class="paperf" x="446" y="112" width="58" height="72" rx="4"/>\n' +
    '        <path class="okl" d="M456 130 L462 137 L474 124 M456 152 L462 159 L474 146 M456 174 L462 181 L474 168"/>\n' +
    '        <path class="ln thin" d="M480 132 L496 132 M480 154 L496 154 M480 176 L496 176"/>\n' +
    bubble({ x: 20, y: 14, w: 230, h: 56, tx: 90, lines: ['48 releases', 'in one week.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 560, cls: 'handok', lines: ['14,113 tests,', 'all passed!'] }),
});

// Mind runs past a stopwatch; Checker finds the answers unchanged.
writeFrame(OUT, '02-speed.svg', {
  title: 'Mind runs past a stopwatch showing 2.4 times, calling: forward rules, Jelly and SPARQL. Checker compares the pages from before and after and says: faster, and the same answers.',
  body: GROUND + '        <path class="ln thin" d="M30 120 L80 120 M20 145 L76 145 M34 170 L80 170"/>\n' +
    `        <g transform="rotate(8 160 150)">\n${character('mind', 90, 70)}        </g>\n` +
    '        <circle class="paperf" cx="300" cy="150" r="40"/>\n' +
    '        <path class="ln" d="M300 110 L300 100 M290 98 L310 98 M300 150 L322 132"/>\n' +
    '        <text class="hand" x="300" y="175" font-size="16" text-anchor="middle">2.4×</text>\n' +
    [[380, 'before'], [480, 'after']].map(([x, label]) =>
      `        <rect class="peachf" x="${x}" y="120" width="56" height="70" rx="4"/><path class="ln thin" d="M${x + 10} 136 L${x + 46} 136 M${x + 10} 150 L${x + 46} 150 M${x + 10} 164 L${x + 34} 164"/>\n` +
      `        <text class="hand" x="${x + 28}" y="210" font-size="15" text-anchor="middle">${label}</text>\n`).join('') +
    '        <text class="hand" x="458" y="160" font-size="26" text-anchor="middle">=</text>\n' +
    character('checker', 530, 70, 0.8) +
    bubble({ x: 40, y: 14, w: 250, h: 56, tx: 150, lines: ['Forward rules,', 'Jelly and SPARQL!'] }) +
    bubble({ x: 390, y: 14, w: 240, h: 56, tx: 570, cls: 'handok', lines: ['Faster, and the', 'same answers.'] }),
});

// Quill writes one rule in English and in Dutch; Mind runs both.
writeFrame(OUT, '03-languages.svg', {
  title: 'Quill writes the same rule twice, once in Logical English and once in Logisch Nederlands, and asks: English or Nederlands? An arrow leads to Mind, who says: both run, and both explain themselves.',
  cast: ['mind', 'quill'],
  body: GROUND + character('quill', 10, 70) +
    '        <g transform="translate(150 98) rotate(-4)"><rect class="paperf" x="0" y="0" width="176" height="54" rx="4"/>\n' +
    '          <text class="mono" x="10" y="22" font-size="12">a person is eligible</text><text class="mono" x="10" y="40" font-size="12">  if the person ...</text></g>\n' +
    '        <g transform="translate(160 164) rotate(3)"><rect class="mintf" x="0" y="0" width="176" height="54" rx="4"/>\n' +
    '          <text class="mono" x="10" y="22" font-size="12">een persoon komt in</text><text class="mono" x="10" y="40" font-size="12">  aanmerking als ...</text></g>\n' +
    '        <path class="ln" d="M352 160 L402 160 M390 150 L402 160 L390 170"/>\n' +
    character('mind', 430, 70) +
    bubble({ x: 20, y: 14, w: 250, h: 56, tx: 80, lines: ['English or', 'Nederlands?'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 500, lines: ['Both run, and both', 'explain themselves.'] }),
});

// Mind juggles the formats and languages of the week.
const balls = [['RDF/XML', 140, 150, '#c7dbff'], ['JSON-LD', 168, 84, '#f7c5a9'], ['Jelly', 240, 40, '#ffd43b'], ['SPARQL', 330, 26, '#b8e3c9'],
  ['SPARQL Update', 420, 42, '#f3d697'], ['SHACL', 492, 86, '#c7dbff'], ['CDTs', 510, 152, '#f7c5a9']];
writeFrame(OUT, '04-formats.svg', {
  title: 'Mind juggles seven balls labelled RDF/XML, JSON-LD, Jelly, SPARQL, SPARQL Update, SHACL and CDTs, while Checker watches and a bubble says: not one dropped.',
  body: GROUND + character('mind', 250, 70) +
    balls.map(([label, x, y, fill]) => {
      const words = label.split(' ');
      const text = words.map((word, i) => `<tspan x="${x}" y="${y + 5 + (i - (words.length - 1) / 2) * 15}">${word}</tspan>`).join(' ');
      return `        <circle cx="${x}" cy="${y}" r="36" fill="${fill}" stroke="#1d2a44" stroke-width="3"/>\n` +
        `        <text class="hand" font-size="${label.length > 5 ? 13 : 16}" text-anchor="middle">${text}</text>\n`;
    }).join('') +
    '        <path class="ln thin" d="M196 180 Q214 200 236 196 M444 196 Q466 200 486 182"/>\n' +
    character('checker', 550, 110, 0.7) +
    bubble({ x: 20, y: 204, w: 190, h: 40, tx: 120, lines: ['Not one dropped.'], size: 18, tail: 'up' }),
});

// The W3C suites pass, and their EARL reports are ready to send.
const rows = [['RDF', '1421'], ['SPARQL', '1106'], ['SPARQL Update', '172'], ['SHACL', '609'], ['RL', '367']];
writeFrame(OUT, '05-reports.svg', {
  title: 'Mind stands by a table of W3C suites with green ticks, RDF 1421, SPARQL 1106, SPARQL Update 172, SHACL 609 and RL 367, and says: every suite passes. Checker holds an envelope addressed to the W3C and says: EARL reports, ready to send.',
  body: GROUND + character('mind', 20, 70) +
    '        <rect class="paperf" x="170" y="96" width="210" height="110" rx="4"/>\n' +
    rows.map(([name, count], i) => {
      const y = 116 + i * 19;
      return `        <text class="mono" x="184" y="${y}" font-size="13">${name}</text><text class="mono" x="327" y="${y}" font-size="13" text-anchor="end">${count}</text>\n` +
        `        <path class="okl" d="M345 ${y - 6} L351 ${y} L363 ${y - 12}"/>\n`;
    }).join('') +
    character('checker', 400, 70) +
    '        <path class="paperf" d="M520 110 L600 110 L600 160 L520 160 Z"/><path class="ln thin" d="M520 110 L560 138 L600 110"/>\n' +
    '        <text class="hand" x="560" y="182" font-size="16" text-anchor="middle">to the W3C</text>\n' +
    bubble({ x: 20, y: 14, w: 270, h: 56, tx: 90, lines: ['Every suite passes.'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 470, cls: 'handok', lines: ['EARL reports,', 'ready to send.'] }),
});

// Two namings of one dataset become one canonical card.
writeFrame(OUT, '06-canonical.svg', {
  title: 'Two cards say the same thing with different blank node names, _:x and _:y on one, _:n and _:m on the other, and ask: different names, same data? Mind turns both into one card with _:c14n0 and _:c14n1, and a bubble says: one canonical form.',
  body: GROUND +
    '        <g transform="translate(26 92) rotate(-6)"><rect class="peachf" x="0" y="0" width="150" height="56" rx="4"/>\n' +
    '          <text class="mono" x="10" y="22" font-size="12">_:x :knows _:y .</text><text class="mono" x="10" y="42" font-size="12">_:y :knows _:x .</text></g>\n' +
    '        <g transform="translate(36 168) rotate(5)"><rect class="mintf" x="0" y="0" width="150" height="56" rx="4"/>\n' +
    '          <text class="mono" x="10" y="22" font-size="12">_:n :knows _:m .</text><text class="mono" x="10" y="42" font-size="12">_:m :knows _:n .</text></g>\n' +
    '        <path class="ln" d="M196 130 Q230 150 250 158 M200 192 Q230 176 250 166 M240 152 L252 160 L240 170"/>\n' +
    character('mind', 250, 70) +
    '        <path class="ln" d="M392 160 L428 160 M416 150 L428 160 L416 170"/>\n' +
    '        <rect class="paperf" x="434" y="124" width="196" height="64" rx="4"/>\n' +
    '        <text class="mono" x="444" y="150" font-size="12">_:c14n0 :knows _:c14n1 .</text><text class="mono" x="444" y="172" font-size="12">_:c14n1 :knows _:c14n0 .</text>\n' +
    bubble({ x: 20, y: 14, w: 260, h: 56, tx: 110, lines: ['Different names,', 'same data?'] }) +
    bubble({ x: 380, y: 14, w: 250, h: 56, tx: 520, cls: 'handok', lines: ['One canonical form.'] }),
});
