// Deck claims are checked against the saved artifacts; the corpus tests
// independently reproduce those artifacts and check their proofs.
import { executeMemory } from '../ls-conformance/memory.js';
import { readFileSync } from 'node:fs';
import { basename, isAbsolute, join } from 'node:path';
import { checkProof, explainMd, lsJsonToProof, readGoal, readTerm, readTerms, run, write } from '../src/index.js';
import { documentTerms } from '../src/ls-jsonld-proofs.js';
import { main } from '../src/cli.js';
import { explainLe } from '../src/le-explain.js';
import { leLanguage } from '../src/le-languages.js';
import { RDF_PROFILES, loadInputs } from '../src/formats.js';
import { nodeIO } from '../src/node.js';
import { Env, properListItems, unify } from '../src/terms.js';
import { shellSplit } from '../ls-conformance/run.js';
import { parseN3 } from '../src/n3-parser.js';
import { tripleToEyemind } from '../src/n3-writer.js';
import { parseRdfMessages } from '../src/messages.js';
import { parseRdf, writeRdf } from '../src/rdf.js';
import { isomorphic } from './helpers.js';
import { artifactKinds, artifactPath, loadExample, loadExampleInputs, proofFormat, readManifest, savedProof, sourceFiles } from '../tools/corpus.js';
import { ROOT, assert, cli } from './helpers.js';

const MANIFEST = readManifest();
const PROSE_GOALS = new Set(['gcd-bezout-identity', 'pell-equation', 'binomial-vandermonde', 'hamming-code']);
const read = (path) => readFileSync(join(ROOT, 'examples', path), 'utf8');
const deck = (name) => read(`deck/${name}.md`);
const terms = (text) => readTerms(text).map(([term]) => term);
// The answers of a check report: what comes before its final verdict.
const before = (text) => text.slice(0, text.lastIndexOf('\nverdict('));
function report(name) {
  const entry = MANIFEST.find((item) => item.name === name);
  if (proofFormat(entry) !== 'md') return documentTerms(read(`check/${name}.jsonld`));
  // A Logic Markdown report shows its verdict in its first sentence.
  return `\nverdict('${/^# Proof check\n\nThe proof is \*\*(\w+)\*\*/.exec(read(`check/${name}.md`))[1]}')\n`;
}
const output = (name) => terms(before(report(name)));
// A streamed example's saved output as Turtle, message after message; a
// Jelly output is decoded first.
function savedTurtle(entry) {
  const path = artifactPath('output', entry);
  if (!path.endsWith('.jelly')) return readFileSync(path, 'utf8');
  return parseRdfMessages(readFileSync(path, 'latin1'), { format: 'jelly' }).messages
    .map((message) => writeRdf(message.quads, { prefixes: message.prefixes })).join('');
}
const answers = (name) => output(name).map((term) => write(term));

// A deck for a localized LE program uses its language for the section titles.
const HEADINGS = {
  en: ['The question', 'Intuitive answer', 'Historical background', 'What we tell eyemind', 'What eyemind concludes', 'What the proof establishes', 'Try it'],
  nl: ['De vraag', 'Intuïtief antwoord', 'Historische achtergrond', 'Wat we eyemind vertellen', 'Wat eyemind besluit', 'Wat het bewijs vaststelt', 'Probeer het'],
  pt: ['A pergunta', 'Resposta intuitiva', 'Contexto histórico', 'O que dizemos ao eyemind', 'O que o eyemind conclui', 'O que a prova estabelece', 'Experimente'],
  es: ['La pregunta', 'Respuesta intuitiva', 'Contexto histórico', 'Qué le decimos a eyemind', 'Qué concluye eyemind', 'Qué establece la prueba', 'Pruébalo'],
  fr: ['La question', 'Réponse intuitive', 'Contexte historique', 'Ce que nous indiquons à eyemind', 'Ce qu’eyemind conclut', 'Ce que la preuve établit', 'Essayez'],
  it: ['La domanda', 'Risposta intuitiva', 'Contesto storico', 'Che cosa diciamo a eyemind', 'Che cosa conclude eyemind', 'Che cosa stabilisce la prova', 'Provalo'],
  de: ['Die Frage', 'Intuitive Antwort', 'Historischer Hintergrund', 'Was wir eyemind mitteilen', 'Was eyemind folgert', 'Was der Beweis zeigt', 'Ausprobieren'],
  sv: ['Frågan', 'Intuitivt svar', 'Historisk bakgrund', 'Vad vi berättar för eyemind', 'Vad eyemind drar för slutsats', 'Vad beviset visar', 'Prova själv'],
  da: ['Spørgsmålet', 'Intuitivt svar', 'Historisk baggrund', 'Hvad vi fortæller eyemind', 'Hvad eyemind konkluderer', 'Hvad beviset viser', 'Prøv selv'],
  pl: ['Pytanie', 'Intuicyjna odpowiedź', 'Tło historyczne', 'Co mówimy eyemind', 'Co wnioskuje eyemind', 'Co ustala dowód', 'Wypróbuj'],
};
const headingsFor = (heading) => Object.values(HEADINGS).map((headings) => headings[HEADINGS.en.indexOf(heading)]).filter(Boolean);
const languageOf = (entry) => {
  const file = sourceFiles(entry).find((name) => name.endsWith('.le'));
  return file ? leLanguage(read(file)) ?? 'en' : 'en';
};

function section(text, heading) {
  if (!text.includes(`## ${heading}\n`)) heading = headingsFor(heading).find((title) => text.includes(`## ${title}\n`)) ?? heading;
  const marker = `## ${heading}\n`;
  assert.ok(text.includes(marker), `missing deck section: ${heading}`);
  return text.split(marker)[1].split(/\n## /)[0];
}

function blocks(text, language) {
  return [...text.matchAll(new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)^\`\`\``, 'gm'))].map((match) => match[1]);
}

function checkSnippets(name, snippets) {
  const actual = new Set(answers(name));
  let count = 0;
  for (const snippet of snippets) {
    const clean = snippet.replace(/^\s*\/\/[^\n]*$/gm, '')
      .replace(/[ \t]+\/\/[^\n]*/g, (comment) => /…|\.\.\./.test(comment) ? ' …' : '').trim();
    if (/…|\.\.\.(?![A-Za-z_])/.test(clean)) {
      // Explicit ellipses abbreviate a displayed term. Every visible part
      // must still match one whole conclusion, including its prefix and end.
      for (const claim of clean.split(/\n(?=[a-z_][a-z0-9_]*\()/)) {
        const pattern = claim.replace(/\n\s*/g, ' ').trim().split(/…|\.\.\.(?![A-Za-z_])/)
          .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('.*');
        assert.ok([...actual].some((answer) => new RegExp(`^${pattern}$`).test(answer)), `${name}: ${claim}`);
        count++;
      }
    } else {
      for (const claim of terms(clean)) {
        assert.ok(actual.has(write(claim)), `${name}: ${write(claim)} is not a conclusion`);
        count++;
      }
    }
  }
  assert.ok(count, `${name}: no displayed conclusions checked`);
}

function proofCard(text) {
  const proofHeadings = headingsFor('What the proof establishes');
  const heading = [...text.matchAll(/^## (.+)\n/gm)].find((match) => /^Checked\b/.test(match[1]) || proofHeadings.includes(match[1]));
  assert.ok(heading, 'missing proof-checking card');
  const next = [...text.matchAll(/^## (.+)\n/gm)].find((match) => match.index > heading.index && headingsFor('Try it').includes(match[1]));
  return text.slice(heading.index, next?.index);
}

// Interpret only the commands the decks document, with redirected files
// held in memory. Never run the Markdown as a shell script.
function deckCommand(args, files) {
  const out = [], err = [];
  const code = main(args, {
    ...nodeIO,
    readFile: (path) => files.get(path) ?? readFileSync(isAbsolute(path) ? path : join(ROOT, path), 'utf8'),
    stdin: () => '', stdout: (text) => out.push(text), stderr: (text) => err.push(text),
  });
  return { code, stdout: out.join(''), stderr: err.join('') };
}

// What --explain writes for an example, from its saved proof: the tests of the
// examples check that proof, and that the program makes it again. The first
// example of each language goes through the command, and so does one whose run
// reports more than its explanation.
const explained = new Set();
function explanation(entry, args) {
  const loaded = loadExampleInputs(entry), describe = { md: explainMd, le: explainLe }[loaded.kind];
  if (!describe || !explained.has(loaded.kind) || entry.halt_code || /^eyemind: /m.test(deck(entry.name))) {
    explained.add(loaded.kind);
    return cli(args);
  }
  return { code: 0, stdout: describe(loaded, savedProof(entry, loaded)).replaceAll(ROOT + '/', ''), stderr: '' };
}

// Option order is immaterial for the standard commands, but input order and
// the proof file matter. Keep option values with their option.
function commandKey(args) {
  const flags = [], files = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--check-proof') flags.push(JSON.stringify([arg, args[++i]]));
    else if (arg.startsWith('-')) flags.push(JSON.stringify([arg]));
    else files.push(arg);
  }
  return JSON.stringify([flags.sort(), files]);
}

function rows(text) {
  return text.split('\n').filter((line) => line.startsWith('|')).slice(2)
    .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim().replaceAll('−', '-')));
}

// Load a Logic Script file as the command line loads it.
const program = (text, name) => loadInputs([[text, `${name}.jsonld`]]).program;

function changed(name, edit, goal) {
  const source = read(`${name}.jsonld`);
  const edited = edit(source);
  assert.notEqual(edited, source, `${name}: the suggested edit changed nothing`);
  return run(program(edited, name), { goal }).answers;
}

// A program with the arguments of its calls of name changed: change edits
// the arguments of a call in place, as JSON values, and says whether it did.
function editCalls(source, name, change) {
  const document = JSON.parse(source);
  let edited = false;
  const walk = (value) => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value !== null && typeof value === 'object') {
      if (value.call === name && Array.isArray(value.args) && change(value.args)) edited = true;
      Object.values(value).forEach(walk);
    }
  };
  walk(document);
  return edited ? JSON.stringify(document) : source;
}

// The JSON blocks of a deck quote its program: each, with any … standing
// for what it leaves out, occurs in the program, whitespace aside.
function checkQuotes(name, text, source) {
  const squeeze = (value) => value.replace(/\s+/g, '');
  const program = squeeze(source);
  const quotes = blocks(text, 'json');
  for (const quote of quotes) {
    const parts = squeeze(quote).split('…').filter(Boolean);
    let at = 0;
    for (const part of parts) {
      const found = program.indexOf(part, at);
      assert.ok(found >= 0, `${name}: the deck quotes what its program does not say: ${part.slice(0, 120)}`);
      at = found + part.length;
    }
  }
  return quotes.length;
}

// The four extra goals have answers described in the following prose.
// Read the numbers from that prose so a stale explanation fails too.
function goalAnswer(name, goal, text) {
  if (name === 'gcd-bezout-identity') {
    const [, g, s, t] = text.match(/gives G = (\d+), S = (−?\d+) and T = (−?\d+)/) ?? [];
    assert.ok(g, 'missing Bezout coefficients');
    return `bezout(${goal.args[0]}, ${goal.args[1]}, ${g}, ${s.replace('−', '-')}, ${t.replace('−', '-')})`;
  }
  if (name === 'pell-equation') {
    const [, x, y] = text.match(/The answer is \((\d+), (\d+)\)/) ?? [];
    assert.ok(x, 'missing Pell solution');
    return `pell(${goal.args[0]}, ${x}, ${y})`;
  }
  if (name === 'binomial-vandermonde') {
    const [, sum] = text.match(/The sum is (\d+)/) ?? [];
    assert.ok(sum, 'missing Vandermonde sum');
    return `vandermonde(${goal.args.slice(0, 3).join(', ')}, ${sum})`;
  }
  assert.equal(name, 'hamming-code', 'a new goal needs its documented answer checked');
  const [, syndrome] = text.match(/The syndrome is (\d+)/) ?? [];
  assert.ok(syndrome, 'missing Hamming syndrome');
  assert.match(text, /all-zero word and payload/);
  return `decode(${write(goal.args[0])}, ${syndrome}, [0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0])`;
}

function checkAssessmentTable(name, text) {
  const portal = name === 'research-portal';
  const table = rows(section(text, portal ? 'The eleven sessions' : 'The eight cancellations'));
  const assessments = output(name).filter((term) => term.name === 'assessment');
  assert.equal(table.length * 2, assessments.length);
  const modes = portal ? ['in_force', 'omnibus_proposal'] : ['directive_2015', 'revised_2026'];
  const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const label = (result) => {
    if (portal) {
      if (result.name === 'permit') return 'go ahead';
      if (result.name === 'await_device_consent') return 'wait for consent';
      if (result.name === 'deny_device') return 'blocked';
      assert.equal(result.name, 'deny_policy');
      if (result.args[0]?.name === 'prohibited_by') return 'refused (forbidden)';
      return result.args[0] === 'no_matching_permission' ? 'refused (no permission)' : 'refused';
    }
    if (result.name === 'pay_fee') {
      const refund = result.args[2].args[0];
      return `fee €${money(result.args[1].args[0])}, ${refund ? `€${money(refund)} back` : 'nothing back'}`;
    }
    if (result.name === 'refund') return `free, €${money(result.args[0])} back`;
    if (result.name === 'voucher') return result.args[1].name === 'terms' ? 'voucher, on agreed terms' : 'voucher with guarantees';
    assert.equal(result.name, 'refused_by_terms');
    return 'refused by the terms';
  };
  for (const [id, , before, after] of table) {
    const cases = modes.map((mode) => assessments.find((term) => term.args[0] === mode && term.args[1] === `${portal ? 'ex:' : ''}${id}`));
    assert.ok(cases.every(Boolean), id);
    assert.equal(before.replaceAll('**', ''), label(cases[0].args[2]), id);
    if (after === 'the same') assert.equal(write(cases[1].args[2]), write(cases[0].args[2]), id);
    else assert.equal(after.replaceAll('**', ''), label(cases[1].args[2]), id);
  }
}

function checkRouteLabels(text) {
  const label = (airport) => airport === 'Václav Havel Airport Prague' ? 'Prague'
    : airport === 'Diagoras Airport' ? 'Diagoras Airport (Rhodes)' : airport.replace(/(?: International)? Airport$/, '');
  const expected = output('path-discovery').map((term) => properListItems(term.args[3], new Env()).map(label).join(' → '));
  assert.deepEqual(blocks(text, 'text')[0].trim().split('\n'), expected);
}

function checkQueenBoard(text) {
  const columns = properListItems(output('queens')[0].args[0].args[1], new Env());
  const board = columns.map((column) => columns.map((_, i) => BigInt(i + 1) === column ? 'Q' : '.').join(' '));
  assert.deepEqual(blocks(text, 'text')[0].trim().split('\n'), board);
}

export const tests = {
  'abbreviated conclusions still reject incorrect visible terms and digits'() {
    checkSnippets('ackermann', ['ackermann([4, 2], 2003529930406846464979072351560255750447825475569751419265016973710894…)']);
    assert.throws(() => checkSnippets('ackermann', ['ackermann([4, 2], 999999…)']), /ackermann/);
    assert.throws(() => checkSnippets('data-value-right', ["evaluation('autonomous_right', [...], [unaddressed('value_share')])"]),
      /data-value-right/);
    assert.throws(() => checkSnippets('symbolic-derivative', ["derivative('square', sub(…, …))"]), /symbolic-derivative/);
  },

  'every deck gives an intuitive answer right after its question, and then its historical background, with sources'() {
    const unanswered = [];
    const missing = [];
    const unsourced = [];
    for (const entry of MANIFEST) {
      const { name } = entry;
      const text = deck(name);
      const headings = [...text.matchAll(/^## (.+)$/gm)];
      const language = languageOf(entry);
      if (language !== 'en') {
        const titles = HEADINGS[language].filter((_, index) => index !== 5 || artifactKinds(entry).includes('proof'));
        for (const title of titles) assert.ok(headings.some((m) => m[1] === title), `${name}: missing ${title}`);
      }
      const at = headings.findIndex((match) => match[1] === HEADINGS[language][2]);
      const answer = text.slice(headings[1].index + headings[1][0].length, headings[2].index).replace(/^---$/gm, '').trim();
      if (headings[1][1] !== HEADINGS[language][1] || !answer) unanswered.push(name);
      if (at !== 2) {
        missing.push(name);
        continue;
      }
      const section = text.slice(headings[at].index, headings[at + 1]?.index ?? text.length);
      if (!/\]\(https?:\/\/[^)]+\)/.test(section)) unsourced.push(name);
    }
    assert.deepEqual(unanswered, [], 'decks without an intuitive answer right after their question');
    assert.deepEqual(missing, [], 'decks without a historical background section right after their intuitive answer');
    assert.deepEqual(unsourced, [], 'decks whose historical background links no source');
  },

  'every deck links its own program artifacts and playground example'() {
    for (const entry of readManifest()) {
      const { name } = entry;
      const links = new Set([...deck(name).matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]));
      for (const file of [...sourceFiles(entry), ...artifactKinds(entry).map((kind) => `${kind}/${basename(artifactPath(kind, entry))}`)]) {
        assert.ok(links.has(`https://github.com/eyereasoner/eyemind/blob/main/examples/${file}`), `${name}: ${file}`);
      }
      assert.ok(links.has(`https://eyereasoner.github.io/eyemind/playground/#example=${name}`), name);
    }
  },

  'every deck cartoon has a visible caption directly below it'() {
    for (const { name } of MANIFEST) {
      const text = deck(name);
      for (const image of text.matchAll(/!\[[^\]]+\]\(([^)]+\/assets\/cartoons\/[^)]+\.svg)\)/g)) {
        const below = text.slice(image.index + image[0].length);
        assert.match(below, /^\n\n<p aria-hidden="true"><em>[^\n]+<\/em><\/p>\n/, `${name}: caption for ${image[1]}`);
      }
    }
  },

  'the battery deck table is a feasible optimum with the stated per-slot costs'() {
    const text = deck('battery-dispatch');
    const table = rows(section(text, 'What eyemind concludes'));
    assert.equal(table.length, 4);
    const battery = program(read('battery-dispatch.jsonld'), 'battery-dispatch');
    const [, initial] = text.match(/starts with (\d+) kWh/) ?? [];
    assert.ok(initial);
    assert.deepEqual(run(battery, { goal: `initial_charge_kwh(${initial})` }).answers, [`initial_charge_kwh(${initial})`]);
    let charge = initial;
    let total = 0n;
    const dispatches = [];
    for (const [time, power, grid, next, cost] of table) {
      const goal = `transition(${time}, ${charge}, ${power}, ${next}, ${grid}, ${cost})`;
      assert.deepEqual(run(battery, { goal }).answers, [goal]);
      dispatches.push(`dispatch(${time}, ${power}, ${grid}, ${next})`);
      total += BigInt(cost);
      charge = next;
    }
    assert.deepEqual(answers('battery-dispatch'), [`best_dispatch([${dispatches.join(', ')}], ${total})`]);
    const [, cents] = text.match(/costs \*\*(\d+) cents\*\*/) ?? [];
    assert.equal(cents, String(total));
  },

  'the school deck table and named audit flags match the conclusions'() {
    const text = deck('school-placement-audit');
    const table = rows(section(text, 'What eyemind concludes'));
    const actual = output('school-placement-audit');
    assert.deepEqual(table.map(([student, school]) => `provisional('${student.toLowerCase()}', '${school.toLowerCase()}')`).sort(),
      actual.filter((term) => term.name === 'provisional').map((term) => write(term)).sort());
    assert.deepEqual(table.map(([student, , school, score]) => `recommended('${student.toLowerCase()}', '${school.toLowerCase()}', ${score})`).sort(),
      actual.filter((term) => term.name === 'recommended').map((term) => write(term)).sort());
    const [, named] = text.match(/\n([A-Z][a-z]+, [A-Z][a-z]+ and [A-Z][a-z]+) each receive both audit flags/) ?? [];
    assert.ok(named);
    const expected = named.split(/, | and /).flatMap((name) => ['walking_limit_exceeded', 'assignment_differs']
      .map((reason) => `audit_flag('${name.toLowerCase()}', '${reason}')`));
    assert.deepEqual(actual.filter((term) => term.name === 'audit_flag').map((term) => write(term)).sort(), expected.sort());
    const [, unflagged] = text.match(/([A-Z][a-z]+) receives neither/) ?? [];
    assert.ok(unflagged);
    assert.ok(!actual.some((term) => term.name === 'audit_flag' && term.args[0] === unflagged.toLowerCase()));
  },

  'the Pell deck preserves every digit of its large solution'() {
    const text = section(deck('pell-equation'), 'What eyemind concludes');
    const [, step] = text.match(/At step (\d+):/) ?? [];
    const [, x, y] = blocks(text, 'text')[0].match(/^x = (\d+)\ny = (\d+)\n$/) ?? [];
    assert.ok(step && x && y);
    assert.ok(answers('pell-equation').includes(`solution(${step}, ${x}, ${y})`));
  },

  'the outage deck edit removes the independent support for its dependency cycle'() {
    const text = section(deck('service-outage-recovery'), 'Try it');
    const [, from, to] = text.match(/state from `'(\w+)'` to `'(\w+)'`/) ?? [];
    assert.ok(from && to);
    assert.deepEqual(changed('service-outage-recovery',
      (source) => editCalls(source, 'node', (args) => args[0] === 'risk_cache' && args[1] === from && Boolean(args[1] = to)),
      'best_repair(Plan, Cost)'), []);
  },

  'the critical-path deck edit keeps the finish time and adds the tied branch'() {
    const text = section(deck('critical-path-schedule'), 'Try it');
    const [, from, to] = text.match(/duration from (\d+) to (\d+)/) ?? [];
    assert.ok(from && to);
    const edit = (source) => editCalls(source, 'task', (args) => args[0] === 'frontend' && args[1] === Number(from) && Boolean(args[1] = Number(to)));
    const [, finish] = text.match(/finish time remains (\d+)/) ?? [];
    assert.ok(finish);
    assert.deepEqual(changed('critical-path-schedule', edit, 'project_finish(Finish)'), [`project_finish(${finish})`]);
    assert.match(text, /nine critical tasks/);
    assert.equal(changed('critical-path-schedule', edit, 'critical_task(Task)').length, 9);
  },

  'the battery deck edits change the optimum in the stated directions'() {
    const text = section(deck('battery-dispatch'), 'Try it');
    const [, from, raised] = text.match(/charge from (\d+) to (\d+) kWh/) ?? [];
    const [, lowered] = text.match(/Lowering that requirement to (\d+)/) ?? [];
    assert.ok(from && raised && lowered);
    const cost = (charge) => {
      const result = changed('battery-dispatch',
        (source) => editCalls(source, 'final_charge_kwh', (args) => args[0] === Number(from) && Boolean(args[0] = Number(charge))),
        'best_dispatch(Plan, Cost)');
      assert.equal(result.length, 1);
      return readTerm(result[0]).args[1];
    };
    const baseline = output('battery-dispatch')[0].args[1];
    assert.ok(cost(raised) > baseline);
    assert.ok(cost(lowered) < baseline);
  },

  'the observing-windows-srl deck edit ends access just as the second window starts'() {
    const name = 'observing-windows-srl';
    const path = `examples/${name}.srl`;
    const [, end, earlier] = section(deck(name), 'Try it').match(/from\s+`([^`]+)` to `([^`]+)`/) ?? [];
    assert.ok(end && earlier);
    const source = read(`${name}.srl`);
    for (const [input, expected] of [[source, ['2000', '2100']], [source.replace(end, earlier), ['2000']]]) {
      const { code, stdout, stderr } = deckCommand([path], new Map([[path, input]]));
      assert.equal(code, 0, stderr);
      assert.deepEqual([...stdout.matchAll(/^:at(\d+) :holds /gm)].map((match) => match[1]).sort(), expected);
      assert.equal((stdout.match(/ :observeFrom /g) ?? []).length, expected.length);
    }
  },

  'the cold-chain deck edit leaves only batch B in the uncommitted tail'() {
    const text = section(deck('cold-chain-recall'), 'Try it');
    const [, next] = text.match(/checkpoint to (\d+)/) ?? [];
    assert.ok(next);
    const edit = (source) => editCalls(source, 'checkpoint', (args) => typeof args[0] === 'number' && Boolean(args[0] = Number(next)));
    assert.deepEqual(changed('cold-chain-recall', edit, 'selected_reading(Id, Batch, Temperature)'),
      ["selected_reading('logger_b', 'batch_b', 75)"]);
    assert.deepEqual(changed('cold-chain-recall', edit, 'quarantine(Batch, Evidence)'), []);
    assert.deepEqual(changed('cold-chain-recall', edit, 'inspection_task(Batch, Evidence, Task)'), []);
  },

  'the school deck edit makes the provisional choice equally good'() {
    const text = section(deck('school-placement-audit'), 'Try it');
    const [, walk, rank] = text.match(/route to (\d+) m and preference rank (\d+)/) ?? [];
    assert.ok(walk && rank);
    const edit = (source) => editCalls(source, 'candidate', (args) => args.join() === 'ada,centrum,600,3600,2' &&
      Boolean(args.splice(3, 2, Number(walk), Number(rank))));
    assert.deepEqual(changed('school-placement-audit', edit, "recommended('ada', School, Score)"),
      [`recommended('ada', 'centrum', ${walk})`, `recommended('ada', 'lindholmen', ${walk})`]);
    assert.deepEqual(changed('school-placement-audit', edit, "audit_flag('ada', Reason)"), []);
  },

  'the regression deck edit produces a different fit'() {
    const text = section(deck('least-squares-regression'), 'Try it');
    const [, oldX, oldY, x, y] = text.match(/point from \((\d+), (\d+)\) to \((\d+), (\d+)\)/) ?? [];
    assert.ok(oldX && oldY && x && y);
    assert.deepEqual(changed('least-squares-regression',
      (source) => editCalls(source, 'point', (args) => args[0] === Number(oldX) && args[1] === Number(oldY) &&
        Boolean(args.splice(0, 2, Number(x), Number(y)))), "fit('demo', Slope, Intercept, R2)"),
    ["fit('demo', 1.4, 0.5, 0.98)"]);
  },

  'the discount-pass deck requires a matching confirmation for Bo'() {
    const name = 'partial-conditions-proof-nl.le';
    const path = `examples/${name}`;
    const source = read(name);
    const confirmation = 'de controleur bevestigt dat Bo bij aanvraag-Bo over 2025 minder verdient dan 2000000 eurocent.';
    const alternatives = ['', confirmation.replace('2025', '2024'),
      confirmation.replace('2000000', '2100000'), confirmation.replace('aanvraag-Bo', 'andere-aanvraag')];
    assert.ok(source.includes(confirmation));
    for (const alternative of alternatives) {
      const { code, stdout, stderr } = deckCommand([path], new Map([[path, source.replace(confirmation, alternative)]]));
      assert.equal(code, 0, stderr);
      assert.match(stdout, /^aanvraag-Ada van Ada voldoet aan de voorwaarden voor de kortingspas\.$/m);
      assert.doesNotMatch(stdout, /^aanvraag-Bo van Bo voldoet aan de voorwaarden voor de kortingspas\.$/m);
    }
  },
};

for (const entry of MANIFEST) {
  const { name } = entry;
  const hasProof = artifactKinds(entry).includes('proof');
  // The battery and school tables have their own tests above.
  if (!hasProof) {
    // Displayed lines of an output-only example come from its saved dataset or sentences.
    tests[`${name} deck displayed conclusions agree with its output`] = () => {
      const saved = new Set(savedTurtle(entry).split('\n'));
      const path = artifactPath('output', entry);
      const language = /\.(le|pl|dl|md)$/.test(path) ? 'text' : path.endsWith('.trig') ? 'trig' : path.endsWith('.json') ? 'json' : 'turtle';
      const lines = blocks(section(deck(name), 'What eyemind concludes'), language).flatMap((block) => block.split('\n')).filter(Boolean);
      assert.ok(lines.length, `${name}: no displayed conclusions checked`);
      for (const line of lines) assert.ok(saved.has(line), `${name}: ${line}`);
    };
  } else if (name !== 'battery-dispatch' && name !== 'school-placement-audit') {
    tests[`${name} deck displayed conclusions agree with its artifacts`] = () => {
      const text = deck(name);
      const heading = name === 'research-portal' ? 'What the proposal changes'
        : name === 'package-holiday' ? 'What the revision changes' : 'What eyemind concludes';
      const conclusions = section(text, heading);
      if (name === 'path-discovery') return checkRouteLabels(conclusions);
      const snippets = blocks(conclusions, 'js');
      const path = artifactPath('output', entry);
      if (!snippets.length && /\.(le|dl|md|n3)$/.test(path)) {
        const displayed = blocks(conclusions, path.endsWith('.n3') ? 'n3' : 'text').flatMap((block) => block.trim().split('\n'));
        const saved = new Set(readFileSync(path, 'utf8').split('\n'));
        assert.ok(displayed.length, `${name}: no displayed conclusions checked`);
        for (const line of displayed) assert.ok(saved.has(line), `${name}: ${line}`);
        return;
      }
      if (name === 'least-squares-regression') snippets.push(...blocks(section(text, 'Rejection is an answer too'), 'js'));
      checkSnippets(name, snippets);
      if (name === 'research-portal' || name === 'package-holiday') checkAssessmentTable(name, text);
      if (name === 'queens') checkQueenBoard(conclusions);
    };
  }

  if (/^beetle.*-n3$/.test(name)) tests[`${name} deck quotes its program as written`] = () => {
    assert.equal(blocks(section(deck(name), 'What we tell eyemind'), 'n3')[0], read(`${name}.n3`));
  };

  // A deck for a Logic Script file shows the answers the program writes.
  const jsonld = sourceFiles(entry).filter((file) => file.endsWith('.jsonld'));
  if (sourceFiles(entry).some((file) => /^[^/]+\.jsonld$/.test(file))) tests[`${name} deck quotes its program as written`] = () => {
    if (entry.output === 'json') {
      // A disclosure deck also quotes the programs that make its data, in the
      // order of its files, and after the holder's program the verifier's.
      const programs = blocks(deck(name), 'json').filter((block) => block.trim().startsWith('{')), data = sourceFiles(entry).slice(1);
      const verifier = programs.pop(), holder = programs.pop();
      assert.deepEqual(JSON.parse(holder), JSON.parse(read(jsonld[0])));
      assert.equal(programs.length, data.length);
      const files = { 'holder.jsonld': holder, 'verifier.jsonld': verifier };
      const run = (args) => {
        const [code, output, error] = executeMemory({ files, args });
        assert.equal(code, 0, error || output);
        return output;
      };
      programs.forEach((program, i) => {
        files['maker.jsonld'] = program;
        files[`input-${i}.json`] = run('maker.jsonld');
        assert.equal(files[`input-${i}.json`], read(data[i]));
      });
      files['presentation.json'] = run(`holder.jsonld ${data.map((_, i) => `input-${i}.json`).join(' ')}`);
      assert.equal(files['presentation.json'], read(`output/${name}.json`));
      assert.equal(run('--check-proof presentation.json verifier.jsonld').trim(), blocks(deck(name), 'text')[0].trim());
      return;
    }
    checkQuotes(name, deck(name), jsonld.map((file) => read(file)).join('\n'));
  };

  if (hasProof) tests[`${name} deck verdict agrees with its check report`] = () => {
    const text = proofCard(deck(name));
    // The report's own verdict is its last fact; a deck states it last, after
    // any verdicts its answers mention, as audited-grants does.
    const verdict = terms(report(name)).findLast((term) => term.name === 'verdict').args[0];
    const stated = [...text.matchAll(/\*\*(checked(?:_with_obligations| with obligations)?)\*\*/g)].at(-1)?.[1]
      ?? [...text.matchAll(/verdict\('(checked(?:_with_obligations)?)'\)/g)].at(-1)?.[1];
    assert.ok(stated, `${name}: no verdict stated`);
    assert.equal(stated.replaceAll(' ', '_'), verdict);
  };

  tests[`${name} deck commands reproduce their documented results`] = () => {
    const text = deck(name);
    const commands = blocks(text, 'sh').flatMap((block) => block.trim().split('\n'));
    assert.ok(commands.length, 'no runnable commands');
    const files = new Map();
    const inputs = sourceFiles(entry).map((file) => `examples/${file}`);
    const profiles = [...(entry.odrl ? ['--odrl'] : []), ...RDF_PROFILES.filter((p) => entry[p]).map((p) => '--' + p),
      ...(entry.tabling ? ['--tabling'] : [])];
    const standard = new Set([[], ['--stats'], ['--proof'], ['-p'], ['--prove-and-check'], ['-c'],
      ['--check-proof', `examples/proof/${name}.jsonld`],
      ...(proofFormat(entry) === 'md' ? [['--proof', '--to', 'md'], ['--prove-and-check', '--to', 'md'], ['--check-proof', `examples/proof/${name}.md`, '--to', 'md']] : [])].map((mode) => commandKey([...mode, ...profiles, ...inputs])));
    const compiled = new Set();
    for (const line of commands) {
      const clean = line.replace(/[ \t]+#.*$/, '').replace(/; echo "exit code: \$\?"$/, '').trim();
      if (!clean || clean.startsWith('#')) continue;
      for (const part of clean.split(' && ')) {
        let [command, ...args] = shellSplit(part);
        if (command === 'node') {
          assert.equal(args.shift(), 'bin/eyemind.js');
          command = 'eyemind';
        }
        assert.equal(command, 'eyemind');
        const redirect = args.indexOf('>');
        const target = redirect < 0 ? null : args[redirect + 1];
        if (redirect >= 0) {
          assert.equal(redirect, args.length - 2);
          assert.ok(target);
          args.splice(redirect);
        }
        assert.ok(inputs.every((file) => args.includes(file)) || args.some((arg) => compiled.has(arg)),
          'command must use all example inputs or the program compiled from them');
        // The corpus already checks this input's output, proof and check
        // report. The CLI tests cover the modes and statistics themselves.
        const readsRedirect = args.some((arg) => files.has(arg));
        if (target === null && !readsRedirect && standard.has(commandKey(args))) continue;
        const result = readsRedirect ? deckCommand(args, files) : args[0] === '--explain' && target === null ? explanation(entry, args) : cli(args);
        if (target) files.set(target, result.stdout);
        if (args.includes('--program')) {
          assert.equal(result.code, 0, result.stderr);
          assert.ok(result.stdout.trim() && target);
          compiled.add(target);
          continue;
        }
        if (args.includes('--test-checks')) {
          assert.match(result.stdout, /^# Test of the checks\n\nThe page notices (\d+) of \1 mistakes/, command);
          continue;
        }
        if (args.includes('--explain')) {
          // An explanation keeps the saved output's headings and answers, each
          // answer followed by what it rests on.
          assert.equal(result.code, entry.halt_code ?? 0, result.stderr);
          // A warning is one the deck shows.
          for (const line of result.stderr.split('\n').filter(Boolean)) assert.ok(deck(name).split('\n').includes(line), line);
          const lines = new Set(result.stdout.split('\n'));
          if (artifactPath('output', entry).endsWith('.jsonld')) {
            // Logic Script explains each answer term under a line of its own.
            const answers = readFileSync(artifactPath('output', entry), 'utf8').matchAll(/"@value": (".*")/g);
            for (const [, value] of answers) {
              const head = `Answer ${JSON.parse(value)} [`;
              assert.ok([...lines].some((line) => line.startsWith(head)), `${name}: the explanation leaves out ${head}`);
            }
            continue;
          }
          for (const line of readFileSync(artifactPath('output', entry), 'utf8').split('\n').filter(Boolean)) {
            if (line.startsWith('% not as expected')) continue;
            assert.ok(lines.has(line) || (line.endsWith('.') && lines.has(line.slice(0, -1))), `${name}: the explanation leaves out ${line}`);
          }
          continue;
        }
        const proofMode = args.some((arg) => ['--proof', '-p', '--check-proof', '--prove-and-check', '-c', '--unused'].includes(arg));
        const explicitFormat = args.includes('--to') ? args[args.indexOf('--to') + 1] : null;
        // With --goal, the loaded Logic Script program answers with terms.
        const program = args.some((arg) => /^examples\/[^/]+\.jsonld$/.test(arg));
        const native = args.some((arg) => /\.(n3|srl|ls-jsonld|rq|ru|le|pl|dl|md|ttl)$/.test(arg)) || (program && !args.includes('--goal'));
        if (!proofMode && (native || explicitFormat) && explicitFormat !== 'eyemind') {
          assert.equal(result.code, entry.halt_code ?? 0, result.stderr);
          const saved = explicitFormat === 'jelly' ? readFileSync(artifactPath('output', entry), 'latin1')
            : args.includes('--stream-messages') ? savedTurtle(entry) : readFileSync(artifactPath('output', entry), 'utf8');
          if (explicitFormat === 'jelly') assert.equal(result.stdout, saved);
          else if (args.includes('--stream-messages') && !/\.(?:le|md)$/.test(artifactPath('output', entry))) {
            const triples = (text) => parseN3(text).triples.map((t) => tripleToEyemind(t).map((term) => write(term)));
            assert.deepEqual(triples(result.stdout), triples(saved));
          } else if (explicitFormat === 'turtle' && args.some((arg) => compiled.has(arg))) {
            assert.ok(isomorphic(parseRdf(result.stdout).quads, parseRdf(saved).quads));
          } else assert.equal(result.stdout, saved);
          continue;
        }
        const goals = args.flatMap((arg, i) => arg === '--goal' ? [args[i + 1]] : []);
        const proof = args.includes('--proof') || args.includes('-p');
        const proveAndCheck = args.includes('--prove-and-check') || args.includes('-c');
        const check = args.includes('--check-proof') || proveAndCheck;
        if (args.includes('--stats')) {
          const stats = JSON.parse(result.stderr);
          for (const key of ['inferences', 'rounds', 'derived']) assert.ok(Number.isSafeInteger(stats[key]) && stats[key] >= 0);
        } else assert.equal(result.stderr, '');
        if (check) {
          assert.equal(result.code, proveAndCheck ? entry.halt_code ?? 0 : 0);
          assert.equal(result.stdout, report(name));
        } else {
          assert.equal(result.code, args.includes('--unused') ? 0 : entry.halt_code ?? 0, result.stderr);
          if (args.includes('--unused')) assert.equal(result.stdout, '');
          else if (goals.length) {
            if (proof) assert.ok(checkProof(loadExample(entry), result.stdout, { goals }).valid);
            else {
              const claims = terms(result.stdout);
              assert.ok(claims.length, 'documented goal has no answers');
              assert.ok(claims.every((claim) => goals.some((goal) => unify(readGoal(goal), claim, new Env()))));
              if (PROSE_GOALS.has(name)) {
                const answer = goalAnswer(name, readTerm(goals[0]), section(text, 'Try it'));
                assert.equal(result.stdout, `// Answers: each instance of a goal that holds.\n${answer}\n`);
              }
            }
          } else if (proof) {
            const saved = savedProof(entry);
            const records = (text) => readTerms(text).map(([term]) => write(term));
            assert.deepEqual(records(result.stdout), records(saved));
          }
          else assert.deepEqual(terms(result.stdout).map((term) => write(term)), answers(name));
        }
      }
    }
  };
}
