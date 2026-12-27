// Unknown amounts in Logic Markdown, against an exact calculation that shares
// nothing with the rules: it tries every truth value of the atoms and every
// choice of literals, and looks for the corners of the area that remains.
import assert from 'node:assert/strict';
import { checkProof, readTerm, run } from '../src/index.js';
import { compileMd, explainMd, writeMd } from '../src/md.js';
import { properListItems } from '../src/terms.js';

const scale = Number(process.env.EYEMIND_PROPERTY_SCALE ?? 1);
const LIMITS = { maxInferences: 100_000_000 };

function random(seed) {
  let state = seed;
  return (n) => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0;
    return (state >>> 16) % n;
  };
}

// Exact fractions [numerator, denominator > 0].
const gcd = (a, b) => (b ? gcd(b, a % b) : a < 0n ? -a : a);
const fraction = (n, d = 1n) => {
  const g = gcd(n, d) || 1n, sign = d < 0n ? -1n : 1n;
  return [sign * n / g, sign * d / g];
};
const add = ([a, b], [c, d]) => fraction(a * d + c * b, b * d);
const mul = ([a, b], [c, d]) => fraction(a * c, b * d);

// A comparison is { a, b, k, strict } for a * x + b * y + k >= 0, or > 0.
const at = ({ a, b, k }, [x, y]) => add(add(mul(fraction(a), x), mul(fraction(b), y)), fraction(k));
const holds = (row, point) => {
  const [value] = at(row, point);
  return row.strict ? value > 0n : value >= 0n;
};
const denial = ({ a, b, k, strict }) => ({ a: -a, b: -b, k: -k, strict: !strict });

// Whether a bounded area has a point: the middle of its corners is one, as
// a strict comparison fails there only when it fails everywhere.
function feasible(rows) {
  const corners = [];
  for (const [i, p] of rows.entries()) {
    for (const q of rows.slice(i + 1)) {
      const determinant = p.a * q.b - p.b * q.a;
      if (!determinant) continue;
      const point = [fraction(p.b * q.k - q.b * p.k, determinant), fraction(q.a * p.k - p.a * q.k, determinant)];
      if (rows.every((row) => at(row, point)[0] >= 0n)) corners.push(point);
    }
  }
  if (!corners.length) return false;
  const middle = [0, 1].map((i) => mul(corners.reduce((total, point) => add(total, point[i]), [0n, 1n]), [1n, BigInt(corners.length)]));
  return rows.every((row) => holds(row, middle));
}

const ATOMS = ['p', 'q', 'r'];
const BOX = [{ a: 1n, b: 0n, k: 0n }, { a: 0n, b: 1n, k: 0n }, { a: -1n, b: 0n, k: 4n }, { a: 0n, b: -1n, k: 4n }];

// Whether some amounts agree with every clause under these truth values.
function possible(clauses, truth, rows = BOX) {
  const open = clauses.filter((clause) => !clause.some(({ atom, never }) => atom && truth[atom] !== never)).map((clause) => clause.filter(({ row }) => row));
  const search = (index, chosen) => {
    if (!feasible(chosen)) return false;
    return index === open.length || open[index].some(({ row }) => search(index + 1, [...chosen, row]));
  };
  return search(0, rows);
}
const WORLDS = [0, 1, 2, 3, 4, 5, 6, 7].map((n) => Object.fromEntries(ATOMS.map((atom, i) => [atom, Boolean(n >> i & 1)])));

function comparison(next) {
  const a = BigInt(next(5) - 2), b = BigInt(next(5) - 2), k = next(13) - 6;
  if (!a && !b) return comparison(next);
  const symbol = ['>=', '<=', '>', '<'][next(4)], half = next(3) === 0;
  // The constant can be a decimal; the oracle doubles the comparison then.
  const text = `${a} * x(it) + ${b} * y(it) ${symbol} ${half ? `${k < 0 ? '-' : ''}${Math.abs(k)}.5` : k}`;
  const constant = half ? BigInt(k < 0 ? 2 * k - 1 : 2 * k + 1) : BigInt(2 * k);
  const row = { a: 2n * a, b: 2n * b, k: -constant, strict: symbol === '>' };
  if (symbol === '>=' || symbol === '>') return { text, row };
  return { text, row: { a: -row.a, b: -row.b, k: constant, strict: symbol === '<' } };
}

function program(next) {
  const clauses = [], rules = [];
  for (let n = 2 + next(4); n > 0; n--) {
    const literal = () => {
      if (next(2)) return comparison(next);
      const atom = ATOMS[next(3)], never = next(3) === 0;
      return { text: `${never ? 'never ' : ''}${atom}(it)`, atom, never };
    };
    const heads = Array.from({ length: 1 + next(2) }, literal), body = Array.from({ length: next(3) }, literal);
    rules.push(`### ${heads.map(({ text }) => text).join(' or ')}\n\n- thing(it)\n${body.map(({ text }) => `- ${text}\n`).join('')}`);
    clauses.push([...heads, ...body.map(({ atom, never, row }) => (atom ? { atom, never: !never } : { row: denial(row) }))]);
  }
  // Every atom can hold, so each question has an answer.
  rules.push(...ATOMS.map((atom) => `### ${atom}(it) or never ${atom}(it)\n`));
  for (const amount of ['x', 'y']) rules.push(`### ${amount}(it) >= 0\n`, `### ${amount}(it) <= 4\n`);
  const questions = ATOMS.flatMap((atom) => [`certain ${atom}(it)`, `certain never ${atom}(it)`, `open ${atom}(it)`, `open never ${atom}(it)`]);
  return { clauses, text: `## Facts\n\n### thing\n\n| T |\n| --- |\n| it |\n\n## Rules\n\n${rules.join('\n')}\n## Questions\n\n${questions.map((q) => `- ${q}\n`).join('')}` };
}

const document = (rules, questions) =>
  `## Facts\n### parent\n| P | N |\n| --- | --- |\n| Ann | 2 |\n| Bob | 0.5 |\n## Rules\n### income(?p) >= 0\n- parent(?p, ?n)\n${rules}\n## Questions\n${questions}`;
const compiled = (text) => compileMd([[text, 'page.md']]);
const answers = (text) => {
  const loaded = compiled(text);
  return writeMd(run(loaded.program, LIMITS), loaded);
};

export const tests = {
  'answers about unknown amounts agree with an exact calculation'() {
    const next = random(Number(process.env.EYEMIND_PROPERTY_SEED ?? 5)), seen = { certain: 0, open: 0, contradiction: 0 };
    for (let round = 0; round < 40 * scale; round++) {
      const { clauses, text } = program(next), loaded = compiled(text);
      const worlds = WORLDS.filter((truth) => possible(clauses, truth));
      const result = run(loaded.program, { ...LIMITS, proof: round % 4 === 0 });
      if (result.proof) assert.ok(checkProof(loaded.program, result.proof).valid, text);
      const halted = result.answers.includes("'false'");
      assert.equal(halted, worlds.length === 0, text);
      if (halted) {
        seen.contradiction++;
        continue;
      }
      const found = new Map(result.answers.map((answer) => readTerm(answer)).map((answer) => [answer.name ?? answer, answer]));
      ATOMS.forEach((atom, i) => {
        for (const [offset, value] of [[0, true], [1, false]]) {
          const certain = worlds.every((truth) => truth[atom] === value);
          assert.equal(found.has(`$answer:${4 * i + offset}`), certain, `certain ${value ? '' : 'never '}${atom}\n${text}`);
          const open = found.get(`$answer:${4 * i + offset + 2}`);
          assert.equal(open !== undefined, !certain, `open ${value ? '' : 'never '}${atom}\n${text}`);
          seen[certain ? 'certain' : 'open']++;
          if (!open) continue;
          // The case it gives is one: what it leaves out can go some way.
          const rows = [...BOX], fixed = {};
          for (const item of properListItems(open.args[0])) {
            if (item.name === '$equals') {
              const [n, d] = item.args[1].args, x = item.args[0].name === '$amount:x';
              const row = { a: x ? d : 0n, b: x ? 0n : d, k: -n, strict: false };
              rows.push(row, { a: -row.a, b: -row.b, k: n, strict: false });
            } else fixed[(item.name === 'never' ? item.args[0] : item).name.slice(4)] = item.name !== 'never';
          }
          assert.ok(WORLDS.some((truth) => truth[atom] !== value && Object.entries(fixed).every(([name, is]) => truth[name] === is) &&
            possible(clauses, truth, rows)), `case of ${atom}\n${text}`);
        }
      });
    }
    assert.ok(seen.certain > 20 && seen.open > 20 && seen.contradiction > 0, JSON.stringify(seen));
  },

  'refusals about unknown amounts say what to write instead'() {
    const ok = (condition) => `### ok(?p)\n- parent(?p, ?n)\n- ${condition}`;
    for (const [rules, message] of [
      [ok('income(?p) * income(?p) > 1'), /multiplied only by a known number/],
      [ok('income(?p) / 2 > 1'), /multiply the other side instead/],
      [ok('sqrt(income(?p)) > 1'), /and nothing else/],
      [ok('income(?p) != 3'), /one rule with < and one with >/],
      [ok('income(?p, 3) > 1'), /inconsistent arity for income/],
      [ok('income(?p) > 1.5e0'), /needs integers or decimals/],
      ['### never income(Ann) > 3\n' + ok('?n > 0'), /turn the comparison around/],
      ['### income(?p) = 3 or ok(?p)\n- parent(?p, ?n)', /one rule with >= and one with <=/],
      ['### ?n > 3\n- parent(?p, ?n)\n' + ok('?n > 0'), /is about an unknown amount/],
      ['### parent(?p) >= 1\n- parent(?p, ?n)\n' + ok('?n > 0'), /parent is a relation/],
      [ok('income(?p) > 1') + '\n### tax(?p) > 1\n- parent(?p, ?n)\n- certain ok(?p)', /cannot lead to a comparison of unknown amounts/],
    ]) assert.throws(() => answers(document(rules, '- certain ok(?p)')), message, rules);
    assert.throws(() => answers(document(ok('income(?p) > 1'), '- certain income(Ann) > 1')), /asks about a relation/);
  },

  'an explanation writes the comparisons as a reader would'() {
    const loaded = compiled(document('### 2 * income(?p) <= 0.5 * ?n\n- parent(?p, ?n)\n### low(?p)\n- parent(?p, ?n)\n- income(?p) < 0.51', '- certain low(?p)'));
    const { proof } = run(loaded.program, { ...LIMITS, proof: true });
    const text = explainMd(loaded, proof).replaceAll('\\', '');
    for (const part of ['certain low(Ann) in every case', 'low(Ann) or income(Ann) >= 0.51', 'income(Ann) <= 0.5', 'income(Ann) >= 0']) assert.ok(text.includes(part), `${part}\n${text}`);
    assert.ok(!/\$|cases:|amounts:/.test(text), text);
  },

  'a proof about other amounts is rejected'() {
    const text = (limit) => document(`### income(?p) <= ${limit}\n- parent(?p, ?n)\n### low(all)\n- income(Ann) + income(Bob) <= 100`, '- certain low(?x)');
    const right = compiled(text(50)), wrong = compiled(text(51)), { proof } = run(right.program, { ...LIMITS, proof: true });
    assert.ok(checkProof(right.program, proof).valid);
    assert.ok(!checkProof(wrong.program, proof).valid);
    // A changed number in any table of the arithmetic is found.
    let forged = 0;
    for (const match of [...proof.matchAll(/struct\('cases:(?:pivot|run|exist|rows)'[^\n]*?(-?\b\d+)(?=[,)])/g)].slice(0, 40)) {
      const at = match.index + match[0].length;
      const changed = proof.slice(0, at - match[1].length) + (BigInt(match[1]) + 7n) + proof.slice(at);
      assert.ok(!checkProof(right.program, changed).valid, match[0].slice(0, 120));
      forged++;
    }
    assert.ok(forged > 5, String(forged));
  },
};
