// An independent oracle for examples/shared/binary-cases.jsonld. Enumerate
// valuations only for tiny test inputs, never for the fleet example.
import { readFileSync } from 'node:fs';
import { loadInputs } from '../src/formats.js';
import { checkProof, readTerm, run, write } from '../src/index.js';
import { assert, random } from './helpers.js';

const read = (file) => readFileSync(new URL('../examples/' + file, import.meta.url), 'utf8');
const theory = read('shared/binary-cases.jsonld');
const coverage = read('shared/covered-cases.jsonld');
const literal = (call, ...args) => ({ call, args });
const denied = (p) => literal('denied', p);
const given = (name, ...args) => literal(name, 'beetle', ...args);
const facts = (name) => JSON.parse(read(`beetle-${name}.jsonld`)).statements
  .filter((s) => s['@type'] === 'Fact').map((s) => s.then);

function compile(input, covered = false) {
  const variable = (name) => ({ '@id': 'var:' + name });
  const [s, x, y] = ['S', 'X', 'Y'].map(variable);
  const queries = [literal('holds', s, x), literal('either', s, x, y), literal('conflict', s, x)];
  const program = { '@context': JSON.parse(theory)['@context'], '@type': 'Program', statements: [
    ...input.map((then) => ({ '@type': 'Fact', then })),
    ...queries.map((then) => ({ '@type': 'Query', and: [then], then })),
  ] };
  const files = [[JSON.stringify(program), 'input.jsonld'], [theory, 'binary-cases.jsonld']];
  if (covered) files.push([coverage, 'covered-cases.jsonld']);
  return loadInputs(files).program;
}

function models(input) {
  const names = [...new Set(input.flatMap((f) => f.args.slice(1).map((p) => p.args?.[0] ?? p)))];
  const result = [];
  for (let bits = 0; bits < 2 ** names.length; bits++) {
    const value = (p) => typeof p === 'string' ? Boolean(bits & (1 << names.indexOf(p))) : !value(p.args[0]);
    const satisfies = ({ call, args }) => {
      const [a, b, c] = args.slice(1).map(value);
      switch (call) {
        case 'holds': return a;
        case 'either': return a || b;
        case 'leads': return !a || b;
        case 'fork': return !a || b || c;
        case 'joint': return !a || !b || c;
        default: throw new Error(call);
      }
    };
    if (input.every(satisfies)) result.push(value);
  }
  return result;
}

export const tests = {
  'binary cases establish only consequences true in every model of small theories'() {
    const { pick } = random(731);
    const atom = () => pick(['a', 'b', 'c', 'd']);
    const signed = () => pick([atom(), denied(atom())]);
    const inputs = ['general', 'propagation', 'resolution', 'cycle', 'interaction', 'limit', 'conditional'].map(facts);
    for (let i = 0; i < 50; i++) inputs.push([
      given('either', signed(), signed()), given('either', signed(), signed()),
      given('leads', atom(), atom()), given('fork', atom(), atom(), atom()),
      given('joint', atom(), atom(), atom()), given('holds', signed()),
    ]);
    for (const input of inputs) for (const covered of [false, true]) {
      const answers = run(compile(input, covered)).answers.map(readTerm);
      for (const value of models(input)) for (const answer of answers) {
        assert.notEqual(answer.name, 'conflict');
        assert.ok(answer.args.slice(1).some(value), JSON.stringify([input, write(answer)]));
      }
    }
  },

  'four combinations entail inspection even though the bounded rules leave it open'() {
    const input = facts('limit');
    const worlds = models(input);
    assert.equal(worlds.length, 9);
    assert.ok(worlds.every((value) => value('inspect')));
    for (const joint of input.filter((f) => f.call === 'joint')) {
      assert.ok(models(input.filter((f) => f !== joint)).some((value) => !value('inspect')));
    }
    const result = run(compile(input), { proof: true });
    assert.ok(result.proofReport.valid);
    assert.ok(!result.answers.some((answer) => answer.startsWith('holds(')));
  },

  'the same inspection question goes from unresolved to checked with the extra rules'() {
    const source = read('beetle-limit.jsonld');
    assert.deepEqual(JSON.parse(source).statements, JSON.parse(read('beetle-covered.jsonld')).statements);
    const files = [[source, 'beetle-limit.jsonld'], [theory, 'binary-cases.jsonld']];
    const base = loadInputs(files).program;
    const extended = loadInputs([...files, [coverage, 'covered-cases.jsonld']]).program;
    const open = run(base, { proof: true });
    const solved = run(extended, { proof: true });
    assert.deepEqual(open.answers, ["ls_result(unresolved('beetle', 'inspect'))"]);
    assert.deepEqual(solved.answers, ["holds('beetle', 'inspect')"]);
    assert.equal(checkProof(base, solved.proof).valid, false);
    assert.equal(checkProof(extended, open.proof).valid, false);
  },

  'inspection needs all four combinations even when the premises change order'() {
    const [colour, finish, ...cells] = facts('covered');
    for (let mask = 0; mask < 16; mask++) {
      const input = [colour, finish, ...cells.filter((_, i) => mask & (1 << i))];
      const required = models(input).every((value) => value('inspect'));
      assert.equal(required, mask === 15);
      const result = run(compile(input, true), { proof: true });
      assert.equal(result.answers.includes("holds('beetle', 'inspect')"), required);
    }
    for (let mask = 0; mask < 16; mask++) {
      const oriented = cells.map((cell, i) => {
        const [, a, b, d] = cell.args;
        return mask & (1 << i) ? given('joint', b, a, d) : cell;
      });
      const result = run(compile([colour, finish, ...oriented], true), { proof: true });
      assert.deepEqual(result.answers.filter((a) => a.startsWith('holds(')), ["holds('beetle', 'inspect')"]);
    }
    const proof = run(compile(facts('covered'), true), { proof: true }).proof;
    for (const cell of cells) {
      const reduced = compile([colour, finish, ...cells.filter((item) => item !== cell)], true);
      assert.equal(checkProof(reduced, proof).valid, false);
    }
  },

  'conditional choices preserve the subject and never assert a branch'() {
    const input = facts('conditional').map(({ call, args }) => literal(call, 'van', ...args.slice(1)));
    const singles = (items) => run(compile(items, true), { proof: true }).answers.filter((a) => a.startsWith('holds('));
    assert.deepEqual(singles(input), ["holds('van', 'inspect')"]);
    for (const cell of input.filter((f) => f.call === 'joint')) {
      const mixed = input.map((f) => f === cell ? given('joint', ...cell.args.slice(1)) : f);
      assert.deepEqual(singles(mixed), []);
    }
  },

  'alternating intermediate tests still leave an inspection gap'() {
    // Every row and column has two different results. Neither colour
    // nor finish alone has a common immediate consequence in the table.
    const input = facts('covered').map((f) => {
      if (f.call !== 'joint') return f;
      const [, colour, finish] = f.args;
      const paint = (colour === 'green') === (finish === 'matte');
      return given('joint', colour, finish, paint ? 'paint_test' : 'coating_test');
    });
    input.push(given('leads', 'paint_test', 'inspect'), given('leads', 'coating_test', 'inspect'));
    const worlds = models(input);
    assert.ok(worlds.length && worlds.every((value) => value('inspect')));
    const result = run(compile(input, true), { proof: true });
    assert.ok(!result.answers.some((a) => a.startsWith('holds(')));
  },

  'nested forks need every leaf and a forged guarantee fails'() {
    const input = [given('either', 'blue', 'green'), given('fork', 'green', 'nice', 'pretty'),
      given('fork', 'nice', 'bright', 'shiny'),
      ...['blue', 'pretty', 'bright', 'shiny'].map((p) => given('leads', p, 'beautiful'))];
    const program = compile(input);
    const result = run(program, { proof: true });
    const answer = "holds('beetle', 'beautiful')";
    assert.ok(result.answers.includes(answer));
    for (const leaf of input.slice(3)) {
      const reduced = compile(input.filter((f) => f !== leaf));
      assert.ok(!run(reduced).answers.includes(answer));
      assert.ok(!checkProof(reduced, result.proof).valid);
    }
  },

  'explicit conflicts remain local and separate subjects cannot resolve each other’s pairs'() {
    const input = [given('holds', 'red'), given('holds', denied('red')), given('either', 'a', 'b'),
      literal('either', 'other', denied('a'), 'c')];
    const answers = run(compile(input), { proof: true }).answers;
    assert.ok(answers.includes("conflict('beetle', 'red')"));
    assert.equal(answers.filter((a) => a.startsWith('holds(')).length, 2);
    assert.ok(!answers.some((a) => a.includes("'b'") && a.includes("'c'")));
  },

  'the independent fleet establishes exactly one inspection per car and no colour'() {
    const { answers, steps } = JSON.parse(read('check/beetle-independent.jsonld'));
    // A car shares no premise with another car except the numbering rule.
    // Check growth against the saved proof, which the corpus replays.
    for (const n of [1, 8, 16, 32, 64, 128]) {
      const fleet = JSON.parse(read('beetle-independent.jsonld'));
      const limit = fleet.statements.flatMap((s) => s.and ?? []).find((g) => g.call === 'lt');
      limit.args[1] = n;
      const { program } = loadInputs([[JSON.stringify(fleet), 'fleet.jsonld'], [theory, 'binary-cases.jsonld']]);
      const result = run(program, { proof: true });
      assert.equal(result.answers.length, n);
      assert.equal(result.proofReport.steps, n * steps / answers.length);
    }
    assert.equal(answers.length, 256);
    assert.deepEqual(new Set(answers), new Set(Array.from({ length: 256 }, (_, i) => `holds(${i + 1}, 'inspect')`)));
  },
};
