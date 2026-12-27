// An independent oracle for examples/shared/binary-cases.jsonld. Enumerate
// valuations only for tiny test inputs, never for the fleet example.
import { readFileSync } from 'node:fs';
import { loadInputs } from '../src/formats.js';
import { checkProof, readTerm, run, write } from '../src/index.js';
import { assert, random } from './helpers.js';

const read = (file) => readFileSync(new URL('../examples/' + file, import.meta.url), 'utf8');
const theory = read('shared/binary-cases.jsonld');
const coverage = read('shared/covered-cases.jsonld');
const effects = read('shared/joint-effects.jsonld');
const literal = (call, ...args) => ({ call, args });
const denied = (p) => literal('denied', p);
const given = (name, ...args) => literal(name, 'beetle', ...args);
const facts = (name, subject = 'beetle') => JSON.parse(read(`beetle-${name}.jsonld`)).statements
  .filter((s) => s['@type'] === 'Fact' && s.then.args[0] === subject).map((s) => s.then);

function compile(input, covered = false, targets = []) {
  const variable = (name) => ({ '@id': 'var:' + name });
  const [s, x, y] = ['S', 'X', 'Y'].map(variable);
  const queries = [literal('holds', s, x), literal('either', s, x, y), literal('conflict', s, x)];
  if (covered) queries.push(literal('joint', s, x, y, variable('D')));
  const program = { '@context': JSON.parse(theory)['@context'], '@type': 'Program', statements: [
    ...[...input, ...targets].map((then) => ({ '@type': 'Fact', then })),
    ...queries.map((then) => ({ '@type': 'Query', and: [then], then })),
  ] };
  const files = [[JSON.stringify(program), 'input.jsonld'], [theory, 'binary-cases.jsonld']];
  if (covered) files.push([coverage, 'covered-cases.jsonld']);
  if (targets.length) files.push([effects, 'joint-effects.jsonld']);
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

// Compare the saved answers independently of proof layout and answer order.
// The example corpus also reproduces each output and rechecks its proof.
function n3Answer(answer) {
  const term = readTerm(answer);
  const claim = term.name === 'ls_result' ? term.args[0] : term;
  const [subject, ...properties] = claim.args;
  const car = typeof subject === 'bigint' ? `(:car ${subject})` : ':' + subject;
  const values = properties.map((p) => p.name === 'denied' ? `(:denied :${p.args[0]})` : ':' + p);
  const object = values.length === 1 ? values[0] : '(' + values.join(' ') + ')';
  return `${car} :${claim.name} ${object} .`;
}

export const tests = {
  'all Beetle Logic Markdown answers list the properties that Notation3 establishes'() {
    const ports = JSON.parse(read('manifest.json')).filter(({ name }) => /^beetle.*-md$/.test(name));
    assert.equal(ports.length, 12);
    for (const { name } of ports) {
      const [, table = ''] = read(`output/${name}.md`).split('### holds(?vehicle, ?property)\n');
      const actual = [...table.split('###')[0].matchAll(/^\| (\w+) \| ([\w ]+) \|$/gm)].slice(1)
        .map(([, car, property]) => `${/^\d/.test(car) ? `(:car ${car})` : ':' + car} :holds :${property} .`);
      const expected = read(`output/${name.slice(0, -3)}-n3.n3`).split('\n').filter((line) => / :holds :\w+ \.$/.test(line));
      assert.deepEqual(actual.sort(), expected.sort(), name);
    }
  },

  'all Beetle N3 answers match their Logic Script or Logical English counterparts'() {
    const originals = JSON.parse(read('manifest.json')).filter(({ name, translation_of }) =>
      name.startsWith('beetle') && !translation_of && !/-(n3|md)$/.test(name));
    for (const { name } of originals) {
      const stem = name.replace(/-en-le$/, '');
      const actual = read(`output/${stem}-n3.n3`).trim().split('\n');
      assert.equal(actual.shift(), '@prefix : <https://example.org/beetle#> .');
      assert.equal(actual.shift(), '');
      const expected = name.endsWith('-en-le')
        ? read(`output/${stem}-en.le`).split('\n').filter((s) => s.startsWith('beetle ')).map((s) =>
          s === 'beetle is nice.' ? ':beetle :nice true .' : ':beetle :holds :' + s.split(' ').at(-1).slice(0, -1) + ' .')
        : JSON.parse(read(`check/${name}.jsonld`)).answers.map(n3Answer);
      assert.deepEqual(actual.sort(), expected.sort(), name);
    }
  },

  'the nested N3 proof loses its guarantee if any terminal link is missing'() {
    const source = read('beetle12-n3.n3');
    const compileN3 = (text) => loadInputs([[text, 'beetle12-n3.n3'], [read('shared/binary-cases.n3'), 'binary-cases.n3']]).program;
    const complete = run(compileN3(source), { proof: true });
    assert.equal(complete.answers.length, 1);
    const links = source.match(/^:beetle :leads .*$/gm);
    assert.equal(links.length, 9);
    for (const link of links) {
      const reduced = compileN3(source.replace(link, ''));
      assert.deepEqual(run(reduced).answers, []);
      assert.equal(checkProof(reduced, complete.proof).valid, false);
    }
  },

  'binary cases establish only consequences true in every model of small theories'() {
    const { pick } = random(731);
    const atom = () => pick(['a', 'b', 'c', 'd']);
    const signed = () => pick([atom(), denied(atom())]);
    const inputs = ['general', 'propagation', 'resolution', 'cycle', 'interaction', 'limit', 'conditional'].map((name) => facts(name));
    for (let i = 0; i < 50; i++) inputs.push([
      given('either', signed(), signed()), given('either', signed(), signed()),
      given('leads', atom(), atom()), given('fork', atom(), atom(), atom()),
      given('joint', atom(), atom(), atom()), given('holds', signed()),
    ]);
    for (let i = 0; i < 50; i++) {
      const [a, b, x, y] = [atom(), atom(), atom(), atom()];
      inputs.push([given('joint', a, b, x), given('joint', b, a, y), given('joint', x, y, pick(['a', 'b']))]);
    }
    const variants = [[false], [true], [true, [given('case_target', 'a'), given('case_target', 'b')]]];
    for (const input of inputs) for (const variant of variants) {
      const answers = run(compile(input, ...variant)).answers.map(readTerm);
      for (const value of models(input)) for (const answer of answers) {
        assert.notEqual(answer.name, 'conflict');
        const [a, b, d] = answer.args.slice(1);
        const trueInModel = answer.name === 'joint' ? !value(a) || !value(b) || value(d) : answer.args.slice(1).some(value);
        assert.ok(trueInModel, JSON.stringify([input, write(answer)]));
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

  'each vehicle needs its own evidence to establish the target'() {
    for (const subject of ['van', 'truck']) {
      const vehicle = facts('conditional', subject);
      const targets = vehicle.filter((f) => f.call === 'case_target');
      const input = vehicle.filter((f) => f.call !== 'case_target');
      const worlds = models(input);
      assert.ok(worlds.length && worlds.every((value) => value('inspect')));
      const singles = (result) => result.answers.filter((a) => a.startsWith('holds('));
      const solved = run(compile(input, true, targets), { proof: true });
      assert.ok(solved.proofReport.valid);
      assert.deepEqual(singles(solved), [`holds('${subject}', 'inspect')`]);
      for (const other of [[], [given('case_target', 'inspect')], [literal('case_target', subject, 'paint_test')]]) {
        assert.deepEqual(singles(run(compile(input, true, other))), []);
      }
      for (const link of input.filter((f) => f.call === 'joint' || f.call === 'leads')) {
        const remaining = input.filter((f) => f !== link);
        assert.ok(models(remaining).some((value) => !value('inspect')));
        const mixed = compile([...remaining, given(link.call, ...link.args.slice(1))], true, targets);
        assert.deepEqual(singles(run(mixed)), []);
        assert.equal(checkProof(mixed, solved.proof).valid, false);
      }
    }
  },

  'conditional branches can reach the same target directly and through a chain'() {
    const input = [given('either', 'blue', 'green'), given('leads', 'blue', 'inspect'),
      given('fork', 'green', 'matte', 'glossy'), given('joint', 'green', 'matte', 'inspect'),
      given('joint', 'green', 'glossy', 'test'), given('leads', 'test', 'review'),
      given('leads', 'review', 'inspect')];
    const targets = [given('case_target', 'inspect')];
    const result = run(compile(input, true, targets), { proof: true });
    assert.deepEqual(result.answers.filter((a) => a.startsWith('holds(')), ["holds('beetle', 'inspect')"]);
    assert.ok(!run(compile(input.slice(0, -1), true, targets)).answers.some((a) => a.startsWith('holds(')));
  },

  'checks from different finishes never combine into one guarantee'() {
    const truck = facts('conditional', 'truck');
    const targets = truck.filter((f) => f.call === 'case_target');
    const input = truck.filter((f) => f.call !== 'case_target');
    // Exchange any subset of the four checks between matte and glossy.
    // The two complete pairs can also trade places.
    for (let mask = 0; mask < 16; mask++) {
      let i = 0;
      const swapped = input.map(({ call, args }) => {
        if (call !== 'joint' || args[3] === 'inspect') return literal(call, ...args);
        const exchange = mask & (1 << i++);
        if (!exchange) return literal(call, ...args);
        return literal(call, ...args.map((p) => p === 'matte' ? 'glossy' : p === 'glossy' ? 'matte' : p));
      });
      const worlds = models(swapped);
      const required = worlds.length > 0 && worlds.every((value) => value('inspect'));
      assert.equal(required, mask === 0 || mask === 15);
      const result = run(compile(swapped, true, targets), { proof: true });
      assert.deepEqual(result.answers.filter((a) => a.startsWith('holds(')), required ? ["holds('truck', 'inspect')"] : []);
    }
  },

  'a third check needs an explicit intermediate target and cycles cannot supply missing evidence'() {
    const truck = facts('conditional', 'truck');
    const input = truck.filter((f) => f.call !== 'case_target' && f.args[1] !== 'texture');
    const joint = (...args) => literal('joint', 'truck', ...args);
    input.push(joint('texture', 'thickness', 'surface'), joint('green', 'matte', 'density'),
      joint('surface', 'density', 'inspect'));
    const worlds = models(input);
    assert.ok(worlds.length && worlds.every((value) => value('inspect')));
    const targets = [literal('case_target', 'truck', 'inspect')];
    const singles = () => run(compile(input, true, targets), { proof: true }).answers.filter((a) => a.startsWith('holds('));
    assert.deepEqual(singles(), []);
    targets.push(literal('case_target', 'truck', 'surface'));
    assert.deepEqual(singles(), ["holds('truck', 'inspect')"]);
    input.pop();
    input.push(joint('inspect', 'density', 'inspect'));
    assert.deepEqual(singles(), []);
  },

  'independent trucks add the same number of proof steps per vehicle'() {
    const truck = facts('conditional', 'truck');
    let perTruck;
    for (const n of [1, 4, 16, 32]) {
      const fleet = Array.from({ length: n }, (_, i) =>
        truck.map(({ call, args }) => literal(call, 'truck' + i, ...args.slice(1)))).flat();
      const program = compile(fleet.filter((f) => f.call !== 'case_target'), true,
        fleet.filter((f) => f.call === 'case_target'));
      const result = run(program, { proof: true });
      assert.ok(result.proofReport.valid);
      assert.equal(result.answers.filter((a) => a.startsWith('holds(')).length, n);
      perTruck ??= result.proofReport.steps;
      assert.equal(result.proofReport.steps, n * perTruck);
    }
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
