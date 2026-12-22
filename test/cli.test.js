import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { executeMemory } from '../ls-conformance/memory.js';
import { EyemindError, VERSION, readTerm } from '../src/index.js';
import { main } from '../src/cli.js';
import { parseRdf } from '../src/rdf.js';
import { ROOT, assert, cli, command, isomorphic, jsonProgram } from './helpers.js';

const SOCRATES = "// Answers: each instance of a query() that holds.\ntype('socrates', 'mortal')\ntype('socrates', 'human')\n";


export const tests = {
  'the package exposes the eyemind command and error'() {
    const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
    assert.equal(pkg.name, 'eyemind');
    assert.deepEqual(pkg.bin, { eyemind: 'bin/eyemind.js' });
    assert.equal(command(['--help']).code, 0);
    assert.match(command(['--help']).stdout, /^Usage: eyemind /);
    assert.throws(() => readTerm('('), (error) => error instanceof EyemindError && error.name === 'EyemindError');
  },

  'runs files stdin multiple sources and goals'() {
    assert.equal(cli(['--to', 'eyemind', 'test/programs/socrates.jsonld']).stdout, SOCRATES);
    assert.equal(cli(['--to', 'eyemind'], jsonProgram("fact(p('a'))\nimplies(p(X), q(X))\n")).stdout,
      "// Conclusions: the facts the program derives, in the order derived.\nq('a')\n");
    const plato = JSON.stringify({ '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program',
      statements: [{ '@type': 'Fact', then: { call: 'type', args: ['plato', 'human'] } }] });
    const result = cli(['test/programs/socrates.jsonld', '-', '--goal', "type(X, 'mortal')"], plato);
    assert.equal(result.stdout,
      "// Answers: each instance of a goal that holds.\ntype('socrates', 'mortal')\ntype('plato', 'mortal')\n", result.stderr);
  },

  'LE review locates an ambiguous variable and recognizes an explicit inequality'() {
    const source = readFileSync(join(ROOT, 'examples', 'ai-tutor-en.le'), 'utf8');
    const guard = '        and the other method is different from the method';
    const ambiguous = source.replace(guard + '\n', '');
    const review = (input) => executeMemory({ files: { 'tutor.le': input }, args: '--review-le tutor.le' });
    const [code, stdout, stderr] = review(ambiguous);
    const line = ambiguous.split('\n').findIndex((line) => line.includes('and another method')) + 1;
    assert.equal(code, 0);
    assert.equal(stdout, '');
    assert.equal(stderr.trim().split('\n').length, 1);
    assert.ok(stderr.startsWith(`eyemind: warning: tutor.le:${line}: `), stderr);
    assert.match(stderr, /“another method” can refer to the same value as “the method”/);
    assert.ok(stderr.includes(guard.trim()), stderr);
    assert.deepEqual(review(source), [0, '', '']);
    assert.deepEqual(review(source.replace(guard, '        and the method is different from the other method')), [0, '', '']);
    assert.equal(executeMemory({ files: { 'tutor.le': ambiguous }, args: 'tutor.le' })[2], '');
    assert.match(cli(['--review-le', 'test/programs/socrates.jsonld']).stderr, /needs a Logical English/);
    assert.match(cli(['--review-le', '--proof', 'examples/ai-tutor-en.le']).stderr, /cannot be combined/);
  },

  'LE review covers qualified variables and missing conditions in alternatives'() {
    const review = (head, conditions) => executeMemory({
      files: { 'contacts.le': `the templates are:
    *a person* can contact *a person*,
    *a person* is registered,
    *a person* is a member.

the knowledge base includes:
    ${head}
        if ${conditions}.
` },
      args: '--review-le contacts.le',
    });

    for (const [first, other] of [['person', 'different person'], ['person', 'distinct person'],
      ['person', 'other person'], ['first person', 'second person']]) {
      const head = `a ${first} can contact a ${other}`;
      const conditions = `the ${first} is registered and the ${other} is registered`;
      const [code, stdout, stderr] = review(head, conditions);
      assert.equal(code, 0, stderr);
      assert.equal(stdout, '');
      assert.ok(stderr.includes(`“a ${other}” can refer to the same value as “the ${first}”`), stderr);
      const guard = `and the ${other} is different from the ${first}`;
      assert.ok(stderr.includes(guard), stderr);
      assert.deepEqual(review(head, `${conditions} ${guard}`), [0, '', '']);
    }

    const contacts = 'a person can contact a colleague';
    const [code, stdout, stderr] = review(contacts, 'the person is registered');
    assert.equal(code, 0, stderr);
    assert.equal(stdout, '');
    assert.match(stderr, /contacts\.le:7: “a colleague” .* never appears in the conditions/);
    const alternatives = 'the person is registered and the colleague is registered or the person is a member';
    const [altCode, , altWarning] = review(contacts, alternatives);
    assert.equal(altCode, 0, altWarning);
    assert.match(altWarning, /“a colleague” .* missing from at least one alternative/);
    assert.doesNotMatch(altWarning, /“a person”/);
    const complete = `the person is registered
            and the colleague is registered
        or the person is a member
            and the colleague is a member`;
    assert.deepEqual(review(contacts, complete), [0, '', '']);
  },

  'LE review points out variable reuse, likely misspellings, grouping and independent negations'() {
    const review = (body) => executeMemory({
      files: { 'contacts.le': `the templates are:
    *a person* can contact *a person*,
    *a person* is registered,
    *a person* is a member.

the knowledge base includes:
${body}
` },
      args: '--review-le contacts.le',
    });
    const [code, stdout, stderr] = review(`    a person can contact a person
        if the person is registered.
    a customer can contact Ada
        if the custmoer is registered.
    Ada can contact Ben
        if Ada is registered
        or Ben is registered
        and Ada is a member.
    Ada can contact Ben
        if it is not the case that a visitor is registered
        and it is not the case that the visitor is a member.`);
    assert.equal(code, 0, stderr);
    assert.equal(stdout, '');
    assert.match(stderr, /“a person” reuses the earlier variable/);
    assert.match(stderr, /“the custmoer” is read as a name.*“the customer”/);
    assert.match(stderr, /“and” and “or” are mixed at the same indentation/);
    assert.match(stderr, /“a visitor” occurs only in separate negated conditions/);

    assert.deepEqual(review(`    a person can contact the person
        if the person is registered.
    a customer can contact Ada
        if the customer is registered.
    Ada can contact Ben
        if Ada is registered
        or Ben is registered
            and Ada is a member.
    Ada can contact Ben
        if a visitor is registered
        and it is not the case that the visitor is a member.`), [0, '', '']);
  },

  'output written by main goes through the io it is given'() {
    const out = [];
    assert.equal(main(['--help'], { stdout: (text) => out.push(text), stderr: () => {}, stdin: () => '', readFile: () => '' }), 0);
    assert.match(out.join(''), /^Usage: eyemind/);
  },

  'proof generation pipes into proof checking'() {
    // Two processes of the command, the proof the first writes read by the
    // second from its standard input.
    const generated = command(['--proof', 'test/programs/socrates.jsonld']);
    assert.equal(generated.code, 0, generated.stderr);
    const checked = command(['--check-proof', '-', 'test/programs/socrates.jsonld'], generated.stdout);
    assert.equal(checked.code, 0, checked.stderr);
    assert.ok(checked.stdout.endsWith("\n\nverdict('checked')\n"));
    const asJson = cli(['--json', '--check-proof', '-', 'test/programs/socrates.jsonld'], generated.stdout);
    assert.equal(asJson.code, 0);
    assert.ok(JSON.parse(asJson.stdout).valid);
    assert.deepEqual(JSON.parse(asJson.stdout).failures, []);
    assert.equal(cli(['--check-proof', '-', 'test/programs/socrates.jsonld'], `${generated.stdout}bogus()\n`).code, 2);
  },

  'prove-and-check generates checked answers from files stdin and goals'() {
    const proof = readFileSync(join(ROOT, 'test/programs/socrates-proof.js'), 'utf8');
    for (const [args, stdin] of [
      [['test/programs/socrates.jsonld'], ''],
      [[], jsonProgram("fact(p('a'))\nquery(p(X))")],
      [['test/programs/socrates.jsonld', '--json'], ''],
      [['test/programs/socrates.jsonld', '--goal', "type(X, 'mortal')"], ''],
      [['examples/witnesses-n3.n3'], ''],
    ]) assert.deepEqual(cli(['-c', ...args], stdin), cli(['--prove-and-check', ...args], stdin));
    assert.equal(command(['-c', 'test/programs/socrates.jsonld']).code, 0);
    assert.equal(cli(['-c', 'test/programs/socrates.jsonld']).stdout,
      cli(['--check-proof', '-', 'test/programs/socrates.jsonld'], proof).stdout);
    // The check report shows the same answers under its own heading.
    assert.equal(cli(['-c', 'test/programs/socrates.jsonld']).stdout.split('\n').slice(1, 3).join('\n') + '\n',
      SOCRATES.slice(SOCRATES.indexOf('\n') + 1));
    assert.equal(cli(['-c'], jsonProgram("fact(p('a'))\nquery(p(X))")).code, 0);
    assert.deepEqual(JSON.parse(cli(['-c', '--json', 'test/programs/socrates.jsonld']).stdout).answers,
      ["type('socrates', 'mortal')", "type('socrates', 'human')"]);
    assert.equal(cli(['-c', 'examples/witnesses-n3.n3']).code, 0);
    // A restricted firing is certified by the rounds that made it.
    assert.equal(cli(['-c'], jsonProgram("fact(p('a'))\nrestricted(p(X), q(X, W))")).code, 0);
    assert.equal(cli(['-c', 'examples/integrity.jsonld', 'examples/data/integrity.jsonld']).code, 65);
    assert.equal(JSON.parse(cli(['-c', '--stats', 'test/programs/socrates.jsonld']).stderr).derived, 1);
    for (const args of [['-p'], ['--check-proof', 'test/programs/socrates-proof.js'], ['--unused']]) {
      assert.equal(cli(['-c', ...args, 'test/programs/socrates.jsonld']).code, 1);
    }
  },

  'both help flags list every long option and every short alias'() {
    const help = cli(['--help']);
    assert.deepEqual(cli(['-h']), help);
    assert.equal(help.code, 0);
    assert.equal(help.stderr, '');
    for (const line of help.stdout.split('\n')) assert.ok(line.length < 80, line);
    assert.deepEqual([...help.stdout.matchAll(/^(?:  -[a-z], |      )(--[a-z0-9-]+)/gm)].map((match) => match[1]), [
      '--proof', '--prove-and-check', '--check-proof', '--json', '--goal', '--why-not', '--what-must-change', '--add-fact', '--remove-fact', '--unused', '--explain', '--review-le', '--tabling', '--stats',
      '--max-depth', '--max-iterations', '--max-inferences', '--to', '--all', '--basic-encode', '--basic-decode', '--program', '--odrl', '--owl2rl', '--qudt', '--skos', '--shacl', '--base', '--load-document', '--stream-messages', '--shacl-in', '--shacl-out', '--version', '--help',
    ]);
    for (const [short, long] of [['-p', '--proof'], ['-c', '--prove-and-check'], ['-v', '--version'], ['-h', '--help']]) {
      assert.ok(help.stdout.includes(`${short}, ${long}`));
    }
  },

  'OWL inconsistencies halt with exit code 65 and SHACL nonconformance exits 0'() {
    const prefixes = '@prefix : <http://example.org/t#> . @prefix owl: <http://www.w3.org/2002/07/owl#> . @prefix sh: <http://www.w3.org/ns/shacl#> . ';
    const ontology = ':A a owl:Class . :B a owl:Class . :A owl:disjointWith :B . ';
    const shapes = ':WineShape a sh:NodeShape; sh:targetClass :Wine; sh:property [sh:path :maker; sh:minCount 1] . ';
    const inconsistent = prefixes + ontology + ':x a :A, :B .';
    const halted = cli(['--owl2rl'], inconsistent);
    assert.equal(halted.code, 65, halted.stderr);
    assert.equal(halted.stdout, '');
    assert.match(halted.stderr, /halted on 'false'/);
    const terms = cli(['--owl2rl', '--to', 'eyemind'], inconsistent);
    assert.equal(terms.code, 65, terms.stderr);
    assert.match(terms.stdout, /\n'false'\n$/);
    for (const args of [['--proof'], ['--prove-and-check']]) {
      const proved = cli(['--owl2rl', ...args], inconsistent);
      assert.equal(proved.code, 65, proved.stderr);
      assert.match(proved.stdout, /^'false'$/m);
    }
    const nonconforming = prefixes + shapes + ':w a :Wine .';
    const report = cli(['--shacl'], nonconforming);
    assert.equal(report.code, 0, report.stderr);
    assert.match(report.stdout, /sh:conforms false/);
    const checked = cli(['--shacl', '--prove-and-check'], nonconforming);
    assert.equal(checked.code, 0, checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    assert.equal(cli(['--owl2rl'], prefixes + ontology + ':x a :A .').code, 0);
    assert.equal(cli(['--shacl'], prefixes + shapes + ':w a :Wine; :maker :m .').code, 0);
    const debug = cli(['--shacl'], prefixes + shapes.replace('sh:minCount 1', 'sh:minCount 1; sh:severity sh:Debug') + ':w a :Wine .');
    assert.equal(debug.code, 0, debug.stderr);
    assert.match(debug.stdout, /sh:conforms true/);
    assert.match(debug.stdout, /sh:resultSeverity sh:Debug/);
    // An input may already contain a report.
    const old = prefixes + ':old a <https://eyereasoner.github.io/eyemind/entailment#Conflict>, sh:ValidationReport; sh:conforms false .';
    assert.equal(cli(['--owl2rl', '--shacl'], old).code, 0);
  },

  'OWL contradictions halt queries and streams even under an output contract'() {
    const prefixes = '@prefix : <http://example.org/t#> . @prefix owl: <http://www.w3.org/2002/07/owl#> . @prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> . ';
    const ontology = prefixes + ':A owl:disjointWith :B; rdfs:subClassOf :C . ';
    const data = ontology + ':x a :A, :B .';
    const files = { 'data.ttl': data, 'query.rq': 'ASK { ?s ?p ?o }' };
    const args = '--owl2rl data.ttl query.rq';
    const [code, answer, error] = executeMemory({ files, args });
    assert.equal(code, 65, error);
    assert.equal(answer, '');
    assert.match(error, /halted on 'false'/);
    const [consistentCode, consistentAnswer, consistentError] = executeMemory({ files: { ...files, 'data.ttl': ontology + ':x a :A .' }, args });
    assert.equal(consistentCode, 0, consistentError);
    assert.equal(JSON.parse(consistentAnswer).boolean, true);

    const log = 'VERSION "1.2-messages"\nPREFIX : <http://example.org/t#>\n:one a :A .\nMESSAGE\n:two a :A, :B .\nMESSAGE\n:three a :A .\nMESSAGE\n';
    const contract = '@prefix sh: <http://www.w3.org/ns/shacl#> . @prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> . ' +
      prefixes + ':Contract sh:path rdf:type; sh:hasValue :C .';
    const stream = { files: { 'ontology.ttl': ontology, 'log.trig': log, 'contract.ttl': contract },
      args: '--owl2rl --stream-messages --shacl-out contract.ttl ontology.ttl log.trig' };
    const [status, output, streamError] = executeMemory(stream);
    assert.equal(status, 65, streamError);
    assert.match(output, /:one a :C/);
    assert.doesNotMatch(output, /:two|:three/);
    assert.match(streamError, /halted on 'false'/);
    const [fullStatus, fullOutput, fullError] = executeMemory({ ...stream, args: '--owl2rl --stream-messages ontology.ttl log.trig' });
    assert.equal(fullStatus, 65, fullError);
    assert.match(fullOutput, /:one a :C/);
    assert.doesNotMatch(fullOutput, /:two|:three/);
    const inputShape = contract.replace('sh:hasValue :C', 'sh:in (:A :B)');
    const [plannedStatus, plannedOutput, plannedError] = executeMemory({ files: { ...stream.files, 'input.ttl': inputShape },
      args: '--owl2rl --stream-messages --shacl-in input.ttl --shacl-out contract.ttl ontology.ttl log.trig' });
    assert.equal(plannedStatus, 65, plannedError);
    assert.match(plannedOutput, /:one a :C/);
    assert.doesNotMatch(plannedOutput, /:two|:three/);
    const [backgroundStatus, backgroundOutput, backgroundError] = executeMemory({ ...stream, files: { ...stream.files, 'ontology.ttl': data } });
    assert.equal(backgroundStatus, 65, backgroundError);
    assert.equal(backgroundOutput, '');
  },

  'SHACL message streams continue after nonconformance'() {
    const prefixes = '@prefix : <http://example.org/t#> . ';
    const shape = prefixes + '@prefix sh: <http://www.w3.org/ns/shacl#> . :S sh:targetClass :Wine; sh:property [sh:path :maker; sh:minCount 1] .';
    const messages = 'VERSION "1.2-messages"\nPREFIX : <http://example.org/t#>\n:one a :Wine; :maker :m .\nMESSAGE\n:two a :Wine .\nMESSAGE\n:three a :Wine .\nMESSAGE\n';
    const folder = mkdtempSync(join(tmpdir(), 'eyemind-profile-status-'));
    const shapeFile = join(folder, 'shapes.ttl'), logFile = join(folder, 'messages.trig');
    writeFileSync(shapeFile, shape);
    writeFileSync(logFile, messages);
    const validation = command(['--shacl', '--stream-messages', shapeFile, logFile]);
    assert.equal(validation.code, 0, validation.stderr);
    assert.match(validation.stdout, /sh:conforms false/);
    assert.match(validation.stdout, /sh:focusNode :two/);
    assert.match(validation.stdout, /sh:focusNode :three/);
  },

  'conclusions are written as RDF/XML and JSON-LD'() {
    const files = ['examples/data/library-n3.rdf', 'examples/data/library-n3.jsonld', 'examples/library-n3.n3'];
    const read = (to, format) => {
      const run = cli([...files, '--to', to]);
      assert.equal(run.code, 0, run.stderr);
      return parseRdf(run.stdout, { format, scope: to }).quads;
    };
    const expected = read('n-triples', 'n-triples');
    assert.equal(expected.length, 5);
    assert.ok(isomorphic(read('rdf-xml', 'rdf-xml'), expected));
    assert.ok(isomorphic(read('json-ld', 'json-ld'), expected));
  },

  'a generated proof is checked with its call tables'() {
    const generated = cli(['--proof', 'test/programs/socrates.jsonld']);
    assert.equal(generated.code, 0, generated.stderr);
    const checked = cli(['--json', '--check-proof', '-', 'test/programs/socrates.jsonld'], generated.stdout);
    assert.equal(checked.code, 0, checked.stderr);
    assert.ok(JSON.parse(checked.stdout).valid);
    const direct = cli(['--prove-and-check', '--json', 'test/programs/socrates.jsonld']);
    assert.deepEqual(JSON.parse(direct.stdout), JSON.parse(checked.stdout));
    const without = readFileSync(join(ROOT, 'test/programs/socrates-proof.js'), 'utf8').split('\n').filter((line) => !line.startsWith('called(')).join('\n');
    const missing = cli(['--check-proof', '-', 'test/programs/socrates.jsonld'], without);
    assert.equal(missing.code, 2);
    assert.match(missing.stdout, /failure\('the certificate cannot establish the answers of type\(X, Y\)'\)/);
  },

  'JavaScript documents given as programs get a format error'() {
    const ran = cli(['test/programs/socrates-proof.js']);
    assert.equal(ran.code, 1);
    assert.match(ran.stderr, /a Logic Script file uses JSON-LD with type Program/);
    assert.match(cli([], "fact(p('a'))\n").stderr, /standard input:.*JSON-LD with type Program/);
  },

  'an option written where a value belongs says the value is missing'() {
    const proof = 'test/programs/socrates-proof.js';
    for (const [args, message] of [
      [['--check-proof', '--json', proof, 'test/programs/socrates.jsonld'], '--check-proof needs a value right after it, not the option --json'],
      [['--goal', '-p', 'test/programs/socrates.jsonld'], '--goal needs a value right after it, not the option -p'],
      [['--max-depth', '--stats', 'test/programs/socrates.jsonld'], '--max-depth needs a value right after it, not the option --stats'],
    ]) {
      const ran = cli(args);
      assert.equal(ran.code, 1);
      assert.ok(ran.stderr.includes(message), ran.stderr);
    }
    // Standard input stays a value, and the options work in either order.
    assert.equal(cli(['--json', '--check-proof', proof, 'test/programs/socrates.jsonld']).code, 0);
    assert.equal(cli(['--check-proof', proof, '--json', 'test/programs/socrates.jsonld']).code, 0);
  },

  'every short alias is recognized when a required value is missing'() {
    const aliases = [...cli(['--help']).stdout.matchAll(/^  (-[a-z]), /gm)].map((match) => match[1]);
    for (const option of ['--check-proof', '--goal', '--why-not', '--what-must-change', '--add-fact', '--remove-fact', '--to', '--base', '--load-document', '--max-depth', '--max-iterations', '--max-inferences']) {
      for (const alias of aliases) {
        assert.deepEqual(cli([option, alias, 'test/programs/socrates.jsonld']), {
          code: 1, stdout: '', stderr: `eyemind: ${option} needs a value right after it, not the option ${alias}\n`,
        });
      }
    }
  },

  'external goals use eyemind output by default for compiled inputs'() {
    for (const file of ['examples/socrates-n3.n3', 'examples/socrates-srl.srl']) {
      const args = [file, '--goal', "'true'"];
      const result = cli(args);
      assert.equal(result.code, 0, result.stderr);
      assert.equal(result.stdout, "// Answers: each instance of a goal that holds.\n'true'\n");
      assert.deepEqual(cli([...args, '--to', 'eyemind']), result);
      assert.notEqual(cli([file]).stdout, result.stdout);
    }
  },

  'an input nested beyond the host stack is named in a plain error'() {
    const deep = (open, close) => open.repeat(50000) + close.repeat(50000);
    for (const [file, text] of [['deep.ttl', `<urn:a> <urn:b> ${deep('(', ')')} .`], ['deep.pl', `p(${deep('f(', ')')}).`],
      ['deep.rq', `SELECT * WHERE { BIND(${deep('(', ')')} AS ?x) }`]]) {
      const [code, , stderr] = executeMemory({ files: { [file]: text }, args: file });
      assert.equal(code, 1);
      assert.match(stderr, new RegExp(`^eyemind: .*${file}: the input nests too deeply to read\\n$`));
    }
  },

  'prints the version'() {
    for (const [flag, ran] of [['-v', command], ['--version', cli]]) {
      const result = ran([flag, 'test/programs/socrates.jsonld']);
      assert.equal(result.code, 0);
      assert.equal(result.stdout, `eyemind v${VERSION}\n`);
    }
  },

  'the version agrees everywhere it is written'() {
    assert.equal(JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version, VERSION);
    const checked = spawnSync(process.execPath, [join(ROOT, 'tools', 'version.js'), '--check'], { encoding: 'utf8' });
    assert.equal(checked.status, 0, checked.stderr);
  },

  'why-not follows alternatives with their own bindings and discards failures on success'() {
    const source = jsonProgram(`fact(age('ada', 17))
fact(age('bob', 22))
implied_by(eligible(X), [age(X, N), ge(N, 18), permit(X)])
implied_by(eligible(X), override(X))`);
    const result = cli(['--why-not', 'eligible(X)'], source);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /Holds: age\('ada', 17\)\n  Test failed: ge\(17, 18\)/);
    assert.match(result.stdout, /Holds: ge\(22, 18\)\n  No match: permit\('bob'\)/);
    assert.match(result.stdout, /No match: override\(X\)/);
    assert.equal(cli(['--why-not', '[ge(N, 18), age(X, N)]'], source).stdout,
      "Goal holds: and(ge(22, 18), age('bob', 22))\n");
    assert.match(cli(['--why-not', "[ge(N, 18), age('ada', N)]"], source).stdout, /Test failed: ge\(17, 18\)/);
    const negative = cli(['--why-not', "[not(missing('ada')), absent('ada')]"], source);
    assert.match(negative.stdout, /No match: absent/);
    assert.doesNotMatch(negative.stdout, /No match: missing/);
  },

  'why-not distinguishes negation, forward patterns, missing evidence and limits'() {
    const file = 'test/programs/socrates.jsonld';
    const ask = (goal, ...args) => cli(['--why-not', goal, file, ...args]);
    assert.match(ask("not(type('socrates', 'mortal'))").stdout, /Negation failed: type\('socrates', 'mortal'\) has a solution/);
    assert.match(ask("type('plato', 'mortal')").stdout, /Forward clause 3 .*type\('plato', A\), subclass_of\(A, 'mortal'\)/);
    assert.match(cli(['--why-not', "age_above('sam', years(80))", 'examples/age.jsonld']).stdout, /No match: birth_date\('sam', Birth\)/);
    for (const args of [['--proof'], ['--goal', "'true'"], ['--why-not', "'true'"], ['--to', 'turtle'], ['--program']]) {
      assert.equal(ask("'true'", ...args).code, 1);
    }
    const limited = ask("['true', 'true']", '--max-inferences', '1');
    assert.equal(limited.code, 1);
    assert.match(limited.stderr, /max_inferences/);
    assert.equal(limited.stdout, '');
  },

  'what-must-change finds tied smallest sets and checks every alternative independently'() {
    const source = jsonProgram(`fact(blocked('ada'))
implied_by(eligible(X), [permit(X), not(blocked(X))])
implied_by(eligible(X), [member(X), paid(X)])
implied_by(eligible(X), [one(X), two(X), three(X)])`);
    const result = cli(['--what-must-change', "eligible('ada')", '--stats'], source);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(result.stdout, `Minimum: 2 of 7 candidate edits.
Option 1:
  Add permit('ada')
  Remove blocked('ada')
  Goal holds: eligible('ada')
Option 2:
  Add member('ada')
  Add paid('ada')
  Goal holds: eligible('ada')
`);
    assert.equal(JSON.parse(result.stderr).trials, 28);
  },

  'what-must-change binds a missing forward premise and recomputes after removal'() {
    const ask = (...args) => cli(['test/programs/socrates.jsonld', '--what-must-change', ...args]);
    assert.match(ask("type('plato', 'mortal')").stdout, /Add type\('plato', 'human'\)/);
    assert.match(ask("type(X, 'mortal')").stdout, /No changes needed.*type\('socrates', 'mortal'\)/);
    const negative = "not(type('socrates', 'mortal'))";
    const automatic = ask(negative);
    assert.match(automatic.stdout, /Remove type\('socrates', 'human'\)/);
    assert.match(automatic.stdout, /Remove subclass_of\('human', 'mortal'\)/);
    assert.match(ask(negative, '--remove-fact', "type('socrates', 'human')").stdout, /Remove type\('socrates', 'human'\)/);
    assert.match(ask(negative, '--remove-fact', "type('socrates', 'mortal')").stderr, /not a stated fact/);
  },

  'what-must-change breaks all independent supports for a negated goal'() {
    const source = jsonProgram(`fact(a(1))
fact(b(1))
implies(a(X), p(X))
implies(b(X), p(X))
implied_by(ok(X), not(p(X)))`);
    const result = cli(['--what-must-change', 'ok(1)'], source);
    assert.equal(result.code, 0, result.stderr);
    assert.match(result.stdout, /Minimum: 2 of 2 candidate edits/);
    assert.match(result.stdout, /Remove a\(1\)\n  Remove b\(1\)/);
  },

  'what-must-change respects the supplied facts, duplicate edits, contradictions and inference budget'() {
    const source = jsonProgram(`implied_by(ok(X), permit(X))
implied_by(ok(X), unsafe(X))
contradiction(unsafe(X))`);
    const ask = (...args) => cli(['--what-must-change', "ok('ada')", ...args], source);
    const permit = ['--add-fact', "permit('ada')"];
    const unsafe = ['--add-fact', "unsafe('ada')"];
    assert.match(ask(...unsafe).stdout, /No solution among 1 candidate/);
    const alternatives = ask(...permit, ...permit, ...unsafe);
    assert.match(alternatives.stdout, /2 candidate edits/);
    assert.match(alternatives.stdout, /Add permit/);
    assert.doesNotMatch(alternatives.stdout, /Add unsafe/);
    const limited = ask(...permit, '--max-inferences', '1');
    assert.equal(limited.code, 1);
    assert.equal(limited.stdout, '');
    assert.match(limited.stderr, /max_inferences/);
    const halted = cli(['--what-must-change', "'true'"], jsonProgram("fact(bad(1))\ncontradiction(bad(1))"));
    assert.equal(halted.code, 65);
    assert.match(halted.stdout, /Halted/);
  },

  'what-must-change grounds open questions from facts and leaves unknown values to the caller'() {
    const source = jsonProgram(`fact(person('ada'))
implied_by(eligible(X), [person(X), permit(X)])`);
    const open = cli(['--what-must-change', 'eligible(Y)'], source);
    assert.match(open.stdout, /Add permit\('ada'\)\n  Goal holds: eligible\('ada'\)/);
    const age = ['--what-must-change', "age_above('sam', years(80))", 'examples/age.jsonld'];
    assert.match(cli(age).stdout, /No candidate edits found/);
    const dates = cli([...age, '--add-fact', "birth_date('sam', date(1944, 8, 21))",
      '--add-fact', "birth_date('sam', date(1960, 8, 21))"]);
    assert.match(dates.stdout, /Add birth_date\('sam', date\(1944, 8, 21\)\)/);
    assert.doesNotMatch(dates.stdout, /1960/);
    assert.match(cli(['--what-must-change', "grant('eve')", 'examples/grant-policy.jsonld']).stdout,
      /Remove already_received\('eve'\)/);
  },

  'what-must-change bounds discovery and rejects invalid candidates and conflicting modes'() {
    const many = Array.from({ length: 9 }, (_, i) => `p(${i})`);
    const source = jsonProgram(many.map((p) => `implied_by(ok(1), ${p})`).join('\n'));
    const ask = (...args) => cli(['--what-must-change', 'ok(1)', ...args], source);
    assert.match(ask().stdout, /Automatic search limited[\s\S]*8 candidate edits/);
    assert.match(ask(...many.flatMap((p) => ['--add-fact', p])).stderr, /at most 8/);
    for (const fact of ['p(X)', 'not(p(1))', 'gt(1, 0)', '42']) {
      assert.match(ask('--add-fact', fact).stderr, /not a ground fact/);
    }
    for (const args of [['--why-not', 'p(1)'], ['--proof'], ['--goal', 'p(1)'], ['--json']]) {
      assert.equal(ask(...args).code, 1);
    }
    assert.match(cli(['--add-fact', 'p(1)'], source).stderr, /require --what-must-change/);
  },

  'lists the clauses that make no difference'() {
    const source = "fact(p('a'))\nfact(q('b'))\nimplied_by(s(X), q(X))\nfact(z('c'))\nimplies([p('a'), not(s('a'))], ok)\n";
    const result = cli(['--unused'], jsonProgram(source));
    assert.equal(result.code, 0, result.stderr);
    assert.equal(result.stdout, "unused(line(2), fact(q('b')))\nunused(line(3), implied_by(s(X), q(X)))\n" +
      "unused(line(4), fact(z('c')))\n");
    assert.equal(cli(['--unused', 'test/programs/socrates.jsonld']).stdout, '');
    assert.equal(cli(['--unused', '--proof', 'test/programs/socrates.jsonld']).code, 1);
  },

  'help errors stats and fuse exit codes'() {
    assert.ok(cli(['--help']).stdout.includes('Usage: eyemind'));
    assert.equal(cli(['--unknown']).code, 1);
    assert.equal(cli(['--max-depth', '0']).code, 1);
    assert.equal(cli(['--check-proof', '-']).code, 1);
    assert.equal(cli([], jsonProgram("fact('p')\ncontradiction('p')\n")).code, 65);
    const result = cli(['--stats', '--to', 'eyemind', 'test/programs/socrates.jsonld']);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(result.stdout, SOCRATES);
    const stats = JSON.parse(result.stderr);
    assert.equal(stats.derived, 1);
    for (const key of ['inferences', 'rounds', 'derived']) assert.ok(Number.isSafeInteger(stats[key]), key);
  },

  'command line reasoning bounds reject overflow and unsafe integers'() {
    for (const option of ['--max-depth', '--max-iterations', '--max-inferences']) {
      for (const value of ['0', '-1', '1.5', 'Infinity', '9007199254740992', '9'.repeat(400)]) {
        const result = cli([option, value], '');
        assert.equal(result.code, 1);
        assert.equal(result.stdout, '');
        assert.equal(result.stderr, `eyemind: ${option} needs a positive safe integer\n`);
      }
    }
  },

  'Logical English uses compiled reasoning limits and honors an explicit inference limit'() {
    const files = { 'inventory.le': [
      'de doeltaal is: prolog.',
      'de sjablonen zijn:',
      '    *een artikel* is beschikbaar.',
      'de kennisbank voorraad bevat:',
      ...Array.from({ length: 1024 }, (_, i) => `    artikel${i} is beschikbaar.`),
      'vraag onmogelijk is:',
      '    een artikel is beschikbaar en een tweede artikel is beschikbaar en 0 > 1.',
    ].join('\n') };
    const [code, stdout, stderr] = executeMemory({ files, args: '--stats inventory.le' });
    assert.equal(code, 0, stderr);
    assert.equal(stdout, '% vraag onmogelijk\n% geen antwoorden\n');
    assert.ok(JSON.parse(stderr).inferences > 1000000, stderr);

    assert.deepEqual(executeMemory({ files, args: '--max-inferences 1000 inventory.le' }), [
      1, '', 'eyemind: reasoning exceeded max_inferences. Use --max-inferences N to raise the limit.\n',
    ]);
  },

  'URL inputs are read like files, by extension or media type, with the URL as their base'() {
    // Saved documents stand in for the network, as for log:semantics.
    const tmp = mkdtempSync(join(tmpdir(), 'eyemind-urls-'));
    const fixture = join(tmp, 'documents.json');
    writeFileSync(fixture, JSON.stringify({
      'https://example.org/rules/socrates.n3': { text: '@prefix log: <http://www.w3.org/2000/10/swap/log#>.\n@prefix : <http://example.org/#>.\n' +
        '{ <facts> log:semantics ?f. ?f log:includes { :socrates a :Human } } => { :socrates a <mortal> }.\n' },
      'https://example.org/rules/facts': { text: '@prefix : <http://example.org/#>.\n:socrates a :Human.\n' },
      'https://example.org/data/people': { text: '<#alice> <#knows> <#bob> .\n', type: 'text/turtle; charset=utf-8' },
    }));
    writeFileSync(join(tmp, 'query.rq'), 'SELECT ?o WHERE { ?s ?p ?o }\n');
    const previous = process.env.EYEMIND_N3_DOCUMENTS;
    process.env.EYEMIND_N3_DOCUMENTS = fixture;
    try {
      // log:semantics reads <facts> relative to the program's URL, and the
      // conclusion's relative IRI resolves against it too.
      const n3 = cli(['--to', 'n-triples', 'https://example.org/rules/socrates.n3']);
      assert.equal(n3.code, 0, n3.stderr);
      assert.equal(n3.stdout, '<http://example.org/#socrates> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/rules/mortal> .\n');
      assert.match(cli(['-c', 'https://example.org/rules/socrates.n3']).stdout, /verdict\('checked'\)\n$/);
      // A URL without an extension is read by the media type it is served as.
      const query = cli([join(tmp, 'query.rq'), 'https://example.org/data/people']);
      assert.equal(query.code, 0, query.stderr);
      assert.match(query.stdout, /"https:\/\/example\.org\/data\/people#bob"/);
      const missing = cli(['https://example.org/nowhere.ttl']);
      assert.equal(missing.code, 1);
      assert.match(missing.stderr, /^eyemind: no saved N3 document for https:\/\/example\.org\/nowhere\.ttl/);
    } finally {
      if (previous === undefined) delete process.env.EYEMIND_N3_DOCUMENTS;
      else process.env.EYEMIND_N3_DOCUMENTS = previous;
    }
  },

  'failed checks print their failures and verdict and exit unsuccessfully'() {
    const failed = cli(['--check-proof', '-', '--goal', 'is(X, add(2, 3))', 'test/programs/socrates.jsonld'], 'is(7, add(2, 3))\n');
    assert.equal(failed.code, 2);
    assert.equal(failed.stderr, '');
    assert.ok(failed.stdout.includes("failure('the question does not return this answer: is(7, add(2, 3))')\n"));
    assert.ok(failed.stdout.includes("failure('the proof omits an answer of is(X, add(2, 3)): is(5, add(2, 3))')\n"));
    assert.ok(failed.stdout.endsWith('verdict(failed(2))\n'));
    assert.equal(cli(['--json', 'test/programs/socrates.jsonld']).code, 1);
    assert.equal(cli(['--strict-proof', '-c', 'test/programs/socrates.jsonld']).code, 1);
  },
};
