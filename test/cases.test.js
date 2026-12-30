// Alternatives in conclusions, never, certain and open_case (LS-SPEC Section
// 6.5), against an oracle that enumerates every assignment.
import { readFileSync } from 'node:fs';
import { loadInputs } from '../src/formats.js';
import { HELPERS } from '../src/cases.js';
import { checkProof, loadText, readTerm, run, write } from '../src/index.js';
import { unusedClauses } from '../src/engine.js';
import { Struct, Var, flattenConjunction, properListItems } from '../src/terms.js';
import { explainLsJson } from '../src/ls-jsonld-explain.js';
import { assert, random, throwsMatching } from './helpers.js';

const read = (file) => readFileSync(new URL('../examples/' + file, import.meta.url), 'utf8');

// Run a program, checking its proof against it.
function proven(text) {
  const program = loadText(text);
  const result = run(program, { proof: true });
  assert.ok(checkProof(program, result.proof).valid);
  assert.deepEqual(result.answers, run(program).answers);
  return result;
}
const answers = (text) => proven(text).answers;

// A clause is a list of literals, each an atom's name or its denial '-name'.
const holds = (literal, model) => (literal[0] === '-' ? !model.has(literal.slice(1)) : model.has(literal));
const opposite = (literal) => (literal[0] === '-' ? literal.slice(1) : '-' + literal);

function models(clauses) {
  const names = [...new Set(clauses.flat().map((l) => l.replace('-', '')))];
  const found = [];
  for (let bits = 0; bits < 2 ** names.length; bits++) {
    const model = new Set(names.filter((_, i) => bits & (1 << i)));
    if (clauses.every((clause) => clause.some((l) => holds(l, model)))) found.push(model);
  }
  return found;
}

const term = (literal) => (literal[0] === '-' ? `never(${literal.slice(1)}(X))` : `${literal}(X)`);

// A clause as a statement: its first literals the opposites of a rule's
// premises, and the others its alternatives.
function statement(clause, premises) {
  const body = ['car(X)', ...clause.slice(0, premises).map((l) => term(opposite(l)))].join(', ');
  const heads = clause.slice(premises).map(term);
  return heads.length ? `implies([${body}], ${heads.length > 1 ? `or(${heads.join(', ')})` : heads[0]})` : `contradiction([${body}])`;
}

function compare(clauses, premises, label) {
  // The atoms the rules can mention: an atom only premises need, which no
  // rule can reach, is false in some case and asked about in vain.
  const reached = new Set();
  for (let size = -1; size !== reached.size;) {
    size = reached.size;
    clauses.forEach((clause, i) => {
      if (clause.slice(0, premises[i]).every((l) => l[0] !== '-' || reached.has(l.slice(1)))) for (const l of clause) reached.add(l.replace('-', ''));
    });
  }
  const names = [...reached].sort();
  const literals = names.flatMap((name) => [name, '-' + name]);
  const text = ["fact(car('b'))", ...clauses.map((clause, i) => statement(clause, premises[i])),
    ...literals.flatMap((l) => [`query(certain(${term(l)}))`, `query(open_case(${term(l)}, C))`])].join('\n');
  const possible = models(clauses);
  let result;
  try {
    result = proven(text);
  } catch (error) {
    throw new Error(`${label}: ${error.message}\n${text}`);
  }
  if (!possible.length) {
    assert.equal(result.haltCode, 65, `${label} has no case\n${text}`);
    return;
  }
  assert.equal(result.haltCode, null, `${label} has a case\n${text}`);
  const at = (l) => term(l).replace('(X)', "('b')");
  const certain = literals.filter((l) => possible.every((model) => holds(l, model))).map((l) => `certain(${at(l)})`);
  assert.deepEqual(result.answers.filter((a) => a.startsWith('certain')).sort(), certain.sort(), `${label}\n${text}`);
  const open = result.answers.filter((a) => a.startsWith('open_case')).map((a) => readTerm(a).args);
  assert.deepEqual(open.map(([l]) => write(l)).sort(), literals.map(at).filter((l) => !certain.includes(`certain(${l})`)).sort(), `${label}\n${text}`);
  // Each open case extends to an assignment that has it and not the literal.
  for (const [asked, list] of open) {
    const decided = [];
    for (let rest = list; rest.args; rest = rest.args[1]) decided.push(write(rest.args[0]));
    assert.ok(!decided.includes(write(asked)));
    const named = (model) => (l) => holds(literals.find((x) => at(x) === l), model);
    assert.ok(possible.some((model) => decided.every(named(model)) && !named(model)(write(asked))), `${label}: ${decided}\n${text}`);
  }
}

// What an example says of one vehicle, read from the statements of its Logic
// Script or Logic Markdown program: each as a clause of literals, with the
// number of its premises that a case decides.
const atomOf = (term) => (term.name === 'never' ? term.args[0] : term);
const relation = (term) => term.name.replace('$md:', '');
const literalOf = (term) => (term.name === 'never' ? '-' + relation(term.args[0]) : relation(term));

// A Notation3 term as the other languages state it: the class or property of a
// triple is its relation, and result/3 answers what log:query asks.
const local = (term) => (term instanceof Var ? term : term.args[0].split('#')[1]);
const named = (term) => (term instanceof Var ? term : /^car\d+$/.test(local(term)) ? BigInt(local(term).slice(3)) : local(term));
const native = (term) => {
  if (!(term instanceof Struct)) return term;
  if (term.name !== 'rdf') return new Struct(term.name, term.args.map(native));
  const [s, p, o] = term.args;
  if (local(p) === 'never') return new Struct('never', [native(properListItems(s.args[0])[0])]);
  if (local(p) !== 'type') return new Struct(local(p), [named(s), named(o)]);
  return new Struct(local(o).replace(/(?!^)[A-Z]/g, '_$&').toLowerCase(), [named(s)]);
};
// The relations of a Logical English program, by the names the others use.
const LE_NAMES = { is_a_vehicle: 'car', needs_an_inspection: 'inspect', is_accounted_for: 'accounted_for' };
const fromLe = (term) => {
  if (!(term instanceof Struct)) return term;
  const kind = { is_compact: 'compact', is_a_van: 'van', is_a_truck: 'truck' }[term.name];
  if (kind) return new Struct('kind', [...term.args, kind]);
  const name = LE_NAMES[term.name] ?? term.name.replace(/^(is|needs)_(an?_(?=\w+_(test|check)$))?/, '').replace(/_check$/, '');
  return new Struct(name, term.args.map(fromLe));
};
const answerOf = ({ args: [s, p, o] }) => {
  if (local(p) !== 'openCase') return { asks: 'certain', about: native(new Struct('rdf', [s, p, o])) };
  return { asks: 'open_case', about: native(properListItems(s.args[0])[0]), given: properListItems(o.args[0]).map(native) };
};

function clausesOf(sources, vehicle) {
  const settled = new Set(['car', 'kind']);
  const facts = sources.filter(({ kind, head }) => kind === 'fact' && settled.has(relation(head))).map(({ head }) => head);
  const about = (term) => (term.name === 'or' ? about(term.args[0]) : term.name === 'never' ? about(term.args[0]) : term.args[0]);
  const matches = (goal) => !settled.has(relation(goal)) || relation(goal) === 'car' ||
    facts.some(({ args }) => args[0] === vehicle && (goal.args[1] instanceof Var || goal.args[1] === args[1]));
  return sources.filter(({ kind, head }) => (kind === 'fact' || kind === 'forward') && !String(head.name ?? head).startsWith('$answer:') &&
    !settled.has(relation(head)) && (about(head) instanceof Var || about(head) === vehicle))
    .map(({ head, body }) => ({ head, body: body.flatMap(flattenConjunction) }))
    .filter(({ body }) => body.every(matches)).map(({ head, body }) => ({
      premises: body.filter((goal) => !settled.has(relation(goal))).map(literalOf),
      heads: (head.name === 'or' ? head.args : [head]).map(literalOf),
    }));
}

export const tests = {
  'the Beetle examples answer in each language as every assignment does'() {
    const names = JSON.parse(read('manifest.json')).filter(({ name }) => /^beetle/.test(name) && !/(?<!-en)-le$/.test(name))
      .map(({ name }) => (name.endsWith('-le') ? `${name.slice(0, -3)}.le` : name.endsWith('-md') ? `${name}.md` : name.endsWith('-n3') ? `${name}.n3` : `${name}.jsonld`));
    assert.equal(names.length, 49);
    const stated = new Map();
    for (const name of names) {
      // The checks of a page are no rules, and the other languages have none.
      const { program } = loadInputs([[read(name).replace(/^## Checks\n[^]*?(?=^## )/m, ''), name]]);
      const n3 = name.endsWith('.n3'), le = name.endsWith('.le');
      const sources = program.sources.filter(({ head }) => !n3 || head.name !== 'result').map((source) => (n3 && source.kind !== 'backward' ?
        { ...source, head: native(source.head), body: source.body.map(native) } : le && source.head.name !== 'le:answer' ?
        { ...source, head: fromLe(source.head), body: source.body.map(fromLe) } : source));
      // Every question, and each answer as a question about one vehicle.
      const asked = n3 ? program.sources.filter(({ kind, head }) => kind === 'forward' && head.name === 'result')
        .map(({ body }) => native(body.flatMap(flattenConjunction)[0])) : sources.flatMap(({ kind, head, body }) => {
        const goal = le ? head.name === 'le:answer' && kind === 'backward' && fromLe(body[0]) : kind === 'query' ? body[0] : String(head.name).startsWith('$answer:') ? body[0] : null;
        return ['certain', 'open_case'].includes(goal?.name) ? [goal] : [];
      });
      assert.ok(asked.length, name);
      const answered = run(program).answers.map(readTerm).map((term) => {
        if (n3) {
          const { asks, about, given } = answerOf(term);
          return { asks, literal: literalOf(about), vehicle: atomOf(about).args[0], given };
        }
        if (le) {
          const goal = fromLe(program.sources.find(({ kind, head }) => kind === 'backward' && head.name === 'le:answer' && head.args[0] === term.args[0]).body[0]);
          return { asks: goal.name, literal: literalOf(goal.args[0]), vehicle: term.args[1], given: term.args[2] && properListItems(term.args[2]).map(fromLe) };
        }
        const goal = term.name.startsWith('$answer:') ? asked[Number(term.name.slice(8))] : term;
        return { asks: goal.name, literal: literalOf(goal.args[0]), vehicle: term === goal ? atomOf(goal.args[0]).args[0] : term.args[0], given: term.args[1] };
      }).filter(({ literal }) => literal !== 'car');
      const vehicles = new Set(sources.filter(({ kind, head }) => kind === 'fact' && ['car', 'kind'].includes(relation(head))).map(({ head }) => head.args[0]));
      for (const vehicle of vehicles) {
        const rules = clausesOf(sources, vehicle), label = `${name} ${vehicle}`;
        const possible = models(rules.map(({ premises, heads }) => [...premises.map(opposite), ...heads]));
        assert.ok(possible.length, label);
        const reached = new Set();
        for (let size = -1; size < reached.size;) {
          size = reached.size;
          for (const { premises, heads } of rules) if (premises.every((p) => reached.has(p))) heads.forEach((head) => reached.add(head.replace('-', '')));
        }
        const literals = [...reached].flatMap((atom) => [atom, '-' + atom]);
        for (const { name: asks, args: [about] } of asked) {
          const wanted = about instanceof Var ? literals : literals.filter((literal) => literal === literalOf(about));
          const expected = wanted.filter((literal) => possible.every((model) => holds(literal, model)) === (asks === 'certain'));
          const found = answered.filter((answer) => answer.asks === asks && answer.vehicle === vehicle && (about instanceof Var || answer.literal === literalOf(about)));
          assert.deepEqual([...new Set(found.map(({ literal }) => literal))].sort(), expected.sort(), label);
          for (const { literal, given } of asks === 'certain' ? [] : found) {
            const decided = (Array.isArray(given) ? given : properListItems(given)).map(literalOf);
            assert.ok(possible.some((model) => !holds(literal, model) && decided.every((l) => holds(l, model))), label);
          }
        }
        const text = JSON.stringify(rules.map((rule) => JSON.stringify(rule)).sort());
        const key = `${name.replace(/(-md|-n3|-en)?\.\w+$/, '')} ${vehicle}`;
        assert.equal(stated.get(key) ?? text, text, `${key} says the same in each language`);
        stated.set(key, text);
      }
    }
  },

  'cases agree with every assignment on random programs'() {
    const { next, below } = random(Number(process.env.EYEMIND_PROPERTY_SEED ?? 20261227));
    const scale = Number(process.env.EYEMIND_PROPERTY_SCALE ?? 1);
    for (let round = 0; round < 20 * scale; round++) {
      const clauses = [], premises = [];
      for (let k = 3 + below(5); k > 0; k--) {
        const names = ['p', 'q', 'r', 's'].sort(() => next() - 0.5).slice(0, 1 + below(3));
        clauses.push(names.map((name) => (below(2) ? name : '-' + name)));
        premises.push(below(names.length + 1));
      }
      compare(clauses, premises, `round ${round}`);
    }
  },

  'never denies, not finds absence, and both can be asked'() {
    assert.deepEqual(answers(`
fact(car('a'), car('b'), never(old('a')))
implies(car(X), or(old(X), fresh(X)))
implies([car(X), not(certain(fresh(X)))], unsure(X))
query(certain(never(old(X))))
query(unsure(X))`), ["certain(never(old('a')))", "unsure('b')"]);
  },

  'a relation no case decides is certain where it holds'() {
    assert.deepEqual(answers("fact(car('a'), or(p('a'), q('a')))\nquery(certain(car(X)))\nquery(open_case(car(X), C))"), ["certain(car('a'))"]);
  },

  'a contradiction in one car halts, and says nothing before'() {
    const result = proven("fact(or(p('a'), q('a')), never(p('a')), never(q('a')))\nquery(certain(p(X)))");
    assert.equal(result.haltCode, 65);
    assert.deepEqual(result.answers.at(-1), "'false'");
    assert.ok(result.answers.every((answer) => !answer.includes('cases:')));
    assert.equal(proven("fact(p('a'), never(p('a')))").haltCode, 65);
  },

  'the derived facts leave out the work on cases'() {
    assert.deepEqual(answers("fact(car('a'))\nimplies(car(X), or(p(X), q(X)))\nimplies(car(X), vehicle(X))\nimplies(certain(car(X)), sure(X))"), ["vehicle('a')", "sure('a')"]);
  },

  'cars are decided apart'() {
    const text = `${Array.from({ length: 40 }, (_, i) => `fact(car(${i}))`).join('\n')}
implies(car(X), or(p(X), q(X)))
implies(p(X), r(X))
implies(q(X), r(X))
query(certain(r(X)))`;
    assert.equal(run(loadText(text), { maxInferences: 80000 }).answers.length, 40);
  },

  'a bound stops the split with an error, never with an answer'() {
    const pigeons = `${[0, 1, 2, 3].map((p) => `fact(or(${[0, 1, 2].map((h) => `at(${p}, ${h})`).join(', ')}))`).join('\n')}
implies([at(P, H), at(Q, H), lt(P, Q)], clash('yes'))
query(certain(clash(X)))`;
    throwsMatching(() => run(loadText(pigeons), { maxInferences: 1000 }), /exceeded max_inferences/);
  },

  'what cases cannot decide is refused with what to write instead'() {
    const car = "fact(car('a'))\nimplies(car(X), or(p(X), q(X)))\n";
    for (const [text, message] of [
      ['query(p(X))', /ask certain\(p\(X\)\)/],
      ['implies([car(X), not(p(X))], r(X))', /inside a control/],
      ['implied_by(r(X), p(X))', /only a fact, implies\(\) or contradiction\(\)/],
      ['restricted(p(X), r(X))', /only a fact, implies\(\) or contradiction\(\)/],
      ['implies(p(X), part(X, Y))', /variable Y .* must occur in the premise/],
      ['implies(car(X), or(p(X), Y))', /an alternative is an atom/],
      ['implies(car(X), [or(p(X), q(X)), r(X)])', /a rule of their own/],
      ['implied_by(or(p(X), q(X)), car(X))', /only a fact or an implies\(\) rule/],
      ['implies(car(X), certain(p(X)))', /no rule can conclude/],
      ['implies(car(X), never(never(p(X))))', /an alternative is an atom/],
      ['implies([car(X), never(Y)], r(X))', /must name the relation/],
      ['implies(certain(p(X)), q(X))', /unstratified/],
    ]) throwsMatching(() => loadText(car + text), message);
  },

  'other languages keep their own never and certain'() {
    const load = (text) => run(loadInputs([[text, 'p.pl']]).program).answers;
    assert.deepEqual(load("p(a). never(p(a)). q(X) :- certain(X).\n?- q(X).\n").filter((a) => /'false'|q\(/.test(a)), []);
    assert.deepEqual(answers("fact(certain('x'))\nquery(certain(X))"), ["certain('x')"]);
  },

  'the specification gives the helper clauses of the translation'() {
    const spec = readFileSync(new URL('../LS-SPEC.md', import.meta.url), 'utf8');
    assert.ok(spec.includes('```js\n' + HELPERS.trim() + '\n```'));
  },

  'a forged certainty is rejected'() {
    const base = "fact(car('a'))\nimplies(car(X), or(p(X), q(X)))\nimplies(p(X), r(X))\n";
    const both = loadText(base + 'implies(q(X), r(X))\nquery(certain(r(X)))');
    const one = loadText(base + 'implies(q(X), s(X))\nquery(certain(r(X)))');
    const { proof } = run(both, { proof: true });
    assert.ok(checkProof(both, proof).valid);
    assert.ok(!checkProof(one, proof).valid);
    const none = run(one, { proof: true }).proof;
    assert.ok(checkProof(one, none).valid);
    assert.ok(!checkProof(both, none).valid);
    // Every single change of an answer, a case or a clause in the document.
    let forged = 0;
    for (const [from, to] of [["certain(r('a'))", "certain(p('a'))"], ["never(r('a'))", "never(q('a'))"], ["'none'", "struct('cases:open', [])"]]) {
      for (let at = proof.indexOf(from); at >= 0; at = proof.indexOf(from, at + 1)) {
        assert.ok(!checkProof(both, proof.slice(0, at) + to + proof.slice(at + from.length)).valid, `${from} at ${at}`);
        forged++;
      }
    }
    assert.ok(forged > 10);
  },

  'unused clauses and explanations name the statements, not the work'() {
    const loaded = loadInputs([[read('beetle-corners.jsonld'), 'beetle-corners.jsonld']]);
    assert.ok(!unusedClauses(loaded.program).includes('cases:'));
    const program = loadText("fact(car('a'))\nimplies(car(X), or(p(X), q(X)))\nimplies(p(X), r(X))\nimplies(q(X), r(X))\nimplies(car(X), idle(X))\nquery(certain(r(X)))");
    assert.equal(unusedClauses(program), 'unused(line(5), implies(car(X), idle(X)))\n');
    const text = explainLsJson(loaded, run(loaded.program, { proof: true }).proof);
    assert.ok(text.includes('by considering every case'));
    assert.ok(text.includes("because green('beetle') or blue('beetle')"));
    assert.ok(!text.includes('cases:'));
    // A contradiction between the statements is explained by them as well.
    const statement = (type, name, ...args) => ({ '@type': type, then: { call: name, args } });
    const p = { call: 'p', args: ['a'] }, q = { call: 'q', args: ['a'] };
    const clash = loadInputs([[JSON.stringify({
      '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program',
      statements: [statement('Fact', 'or', p, q), statement('Fact', 'never', p), statement('Fact', 'never', q)],
    }), 'clash.jsonld']]);
    const reasons = explainLsJson(clash, run(clash.program, { proof: true }).proof);
    assert.match(reasons, /^Answer 'false' \[1\]\n {2}by considering every case\n/);
    for (const reason of ["p('a') or q('a')", "never(p('a'))", "never(q('a'))"]) assert.ok(reasons.includes(`because ${reason} [`), reason);
    assert.ok(!reasons.includes('cases:'));
  },
};
