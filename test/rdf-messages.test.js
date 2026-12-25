// RDF Messages, following the living draft and its message-level cases:
// https://w3c-cg.github.io/rsp/spec/messages-tests (22 October 2026).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { checkProof, run, write } from '../src/index.js';
import { loadInputs, loadMessageReasoner, writeConclusions } from '../src/formats.js';
import { parseRdf } from '../src/rdf.js';
import { parseN3 } from '../src/n3-parser.js';
import { isRdfMessageLog, MESSAGE_NS, parseRdfMessages, RdfMessageReader, writeRdfMessages } from '../src/messages.js';
import { messageReasoner, shaclIn, shaclOut } from '../src/rdf-logic.js';
import { Specializer, generalize } from '../src/specialize.js';
import { Struct, Var, identity } from '../src/terms.js';
import { writeJsonLdRules } from '../src/jsonld-rules.js';
import { loadText } from '../src/lang.js';
import { ROOT, assert, cli, command, temporaryFolder } from './helpers.js';

const P = 'PREFIX : <http://example.org/>\n';
const V = 'VERSION "1.2-messages"\n';
const A = '<http://example.org/a> <http://example.org/value> 1 .\n';
const NT = '<http://example.org/a> <http://example.org/value> "1" .\n';
const RULES = `@prefix : <http://example.org/>.
  @prefix m: <${MESSAGE_NS}>.
  { ?e m:payload ?p. ?p m:triple <<( ?s :value ?v )>> } => { ?e :value ?v }.
  { ?e m:payloadKind m:empty } => { ?e :heartbeat true }.
  { ?e m:payload ?p. ?p m:triple <<( ?s :first :yes )>>, <<( ?s :second :yes )>> } => { :result :is :joined }.`;
// A streamed message is its own triples, in every rule language.
const STREAM_RULES = `@prefix : <http://example.org/>.
  { ?s :value ?v } => { ?s :seen ?v }.
  { ?s :first :yes; :second :yes } => { :result :is :joined }.`;
const parse = (text, options) => parseRdfMessages(text, options).messages;
const counts = (text, options) => parse(text, options).map((m) => m.quads.length);

export const tests = {
  'message boundaries and empty messages match the draft cases in all four RDF syntaxes'() {
    for (const format of ['turtle', 'trig', 'n-triples', 'n-quads']) {
      const data = format.startsWith('n-') ? NT : A;
      for (const [body, expected] of [
        [data, [1]], [data + 'MESSAGE\n' + data, [1, 1]],
        ['MESSAGE\n' + data, [0, 1]], [data + 'MESSAGE\nMESSAGE\n' + data, [1, 0, 1]],
        [data + 'MESSAGE\n', [1]], [data + 'MESSAGE\nMESSAGE\nMESSAGE\n', [1, 0, 0]],
        ['', []], ['MESSAGE\n', [0]], ['MESSAGE\nMESSAGE\n', [0, 0]],
        [data + 'MESSAGE\n# tail\n', [1]],
      ]) assert.deepEqual(counts(V + body, { format }), expected, `${format}: ${body}`);
    }
    assert.deepEqual(counts('@version "1.2-messages" .\n' + A + '@message # boundary\n.\n' + A), [1, 1]);
    assert.deepEqual(counts('version "1.2-messages"\n' + A + 'message\n' + A), [1, 1]);
    assert.deepEqual(counts(V + '@prefix e: <http://e/>.\ne:a e:b e:c.\nMESSAGE\ne:a e:b e:d.'), [1, 1]);
  },

  'an RDF/XML log is an rdfm:MessageLog whose rdf:RDF children are the messages'() {
    const log = `<rdfm:MessageLog xmlns:rdfm="https://w3c-cg.github.io/rsp/spec/messages#"
      xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns:e="http://e/">
      <rdf:RDF><rdf:Description rdf:nodeID="b"><e:p>1</e:p></rdf:Description></rdf:RDF>
      <rdf:RDF/>
      <rdf:RDF><rdf:Description rdf:nodeID="b"><e:p>2</e:p></rdf:Description></rdf:RDF>
    </rdfm:MessageLog>`;
    assert.ok(isRdfMessageLog(log));
    const { messages } = parseRdfMessages(log, { format: 'rdf-xml' });
    assert.deepEqual(messages.map((m) => m.quads.length), [1, 0, 1]);
    assert.notEqual(write(messages[0].quads[0][0]), write(messages[2].quads[0][0]));
    assert.throws(() => parseRdfMessages(log.replace('<rdf:RDF/>', 'text'), { format: 'rdf-xml' }), /only rdf:RDF elements/);
    assert.throws(() => parseRdf(log, { format: 'rdf-xml' }), /rdf:RDF cannot name a property element/);
  },

  'an NDJSON-LD log reads each data message with the latest context message'() {
    const log = '{"@context": {"@vocab": "http://e/"}}\n{"@id": "http://e/a", "p": "1"}\n{}\n{"@context": {"label": "ex:label"}, "@id": "http://e/b", "q": "2"}\n';
    const { messages } = parseRdfMessages(log, { format: 'ndjson-ld' });
    assert.deepEqual(messages.map((m) => m.quads.map((q) => write(q[1]))), [["iri('http://e/p')"], [], ["iri('http://e/q')"]]);
    assert.throws(() => parseRdfMessages('{"@id": "http://e/a"}\n\n{}\n', { format: 'ndjson-ld' }), /NDJSON-LD allows no blank lines/);
    assert.throws(() => parseRdfMessages('[1]\n', { format: 'ndjson-ld' }), /one JSON object/);
  },

  'a written message log reads back the same messages, empty ones included, in every log format'() {
    const quads = (text) => parseRdf(text, { format: 'n-quads', scope: 'w' }).quads;
    const messages = [[], quads('<http://e/a> <http://e/p> _:x .'), [], quads('<http://e/c> <http://e/p> "x"@en .'), []];
    for (const format of ['turtle', 'trig', 'n-triples', 'n-quads', 'rdf-xml', 'ndjson-ld', 'jelly']) {
      const back = parseRdfMessages(writeRdfMessages(messages, { format }), { format }).messages.map((m) => m.quads.length);
      assert.deepEqual(back, [0, 1, 0, 1, 0], format);
    }
  },

  'blank node labels stay distinct between messages and keep their exact spelling within one'() {
    const messages = parse(V + P + '_:a-b :p _:a_b .\nMESSAGE\n_:a-b :p _:a_b .\n');
    const nodes = messages.flatMap((m) => [m.quads[0][0], m.quads[0][2]]).map((t) => write(t));
    assert.equal(new Set(nodes).size, 4);
    assert.equal(messages[0].quads[0][0].args[1], 'a-b');
    assert.equal(messages[0].quads[0][2].args[1], 'a_b');
  },

  'prefix and base changes affect only subsequent messages'() {
    const text = V + 'BASE <http://one/>\nPREFIX : <terms/>\n:s :p <value> .\nMESSAGE\n' +
      'BASE <http://two/>\nPREFIX : <terms/>\n:s :p <value> .\nMESSAGE\n:s :p <value> .';
    const messages = parse(text);
    assert.deepEqual(messages.map((m) => m.quads[0][0].args[0]), ['http://one/terms/s', 'http://two/terms/s', 'http://two/terms/s']);
    assert.deepEqual(messages.map((m) => m.quads[0][2].args[0]), ['http://one/value', 'http://two/value', 'http://two/value']);
    assert.deepEqual(counts(V + A + 'MESSAGE\nPREFIX : <http://tail/>\n'), [1]);
  },

  'named and default graphs remain inside their own message dataset'() {
    const messages = parse(V + P + ':a :value 1. :g { :b :value 2. :c :value 3 } MESSAGE\n:a :value 4.');
    assert.deepEqual(messages.map((m) => m.quads.length), [3, 1]);
    assert.deepEqual(messages[0].quads.map((q) => q[3] === 'default_graph' ? q[3] : q[3].args[0]),
      ['default_graph', 'http://example.org/g', 'http://example.org/g']);
    assert.deepEqual(counts(V + NT.replace(' .', ' <http://example.org/g> .') + 'MESSAGE\n' + NT, { format: 'n-quads' }), [1, 1]);
  },

  'incremental parsing accepts boundaries split at every character without splitting literals or IRIs'() {
    const text = V + P + ':a :text """line\nMESSAGE\n@message .\nVERSION "1.2-messages"\nend""";\n' +
      ':quote "\\\"MESSAGE\\\""; :claim <<( :s :p :o )>>; :iri <http://example.org/MESSAGE>.\n' +
      'MESSAGE\n# MESSAGE\n:a :value 2.\n@message # comment\n.\n';
    const messages = [];
    const reader = new RdfMessageReader({ onMessage: (m) => messages.push(m) });
    for (const c of text) reader.write(c);
    reader.finish();
    assert.deepEqual(messages.map((m) => m.quads.length), [4, 1]);
    assert.ok(isRdfMessageLog(text));
    assert.ok(!isRdfMessageLog(P + ':a :text """\nVERSION "1.2-messages"\nMESSAGE\n""".'));
    const literal = parseRdf(P + ':a :text """\nVERSION "1.2-messages"\nMESSAGE\n""".');
    assert.equal(literal.quads.length, 1);
    assert.equal(literal.quads[0][2].args[0], '\nVERSION "1.2-messages"\nMESSAGE\n');
    assert.deepEqual(messages.map((m) => m.quads.map((q) => q.map((t) => write(t)))),
      parse(text).map((m) => m.quads.map((q) => q.map((t) => write(t)))));
  },

  'message version labels retain their underlying RDF syntax restrictions'() {
    for (const version of ['1.1', '1.2-basic', '1.2']) {
      assert.deepEqual(counts(`VERSION "${version}-messages"\n${NT}`), [1]);
    }
    for (const version of ['1.1', '1.2-basic']) {
      assert.throws(() => parse(`VERSION "${version}-messages"\n${P}:a :p <<( :s :p :o )>> .`), /triple terms require/);
    }
    assert.throws(() => parse('VERSION "9.0-messages"\n'), /unsupported.*version/);
    assert.throws(() => parse('VERSION "1.2"\nMESSAGE\n'), /unsupported|needs a VERSION/);
    assert.throws(() => parse(V + P + ':a :p ?v.'), /variable|not allowed|unexpected/i);
    assert.throws(() => parse(V + P + '{ :a :p :b } => { :a :q :b }.'), /not allowed|no rules|graph|unexpected/i);
    assert.throws(() => parse(V + NT, { format: 'json-ld' }), /do not support/);
    assert.throws(() => parseRdf(V + NT), /parseRdfMessages/);
  },

  'misplaced delimiters and malformed payloads are rejected instead of flattening the log'() {
    for (const text of [V + P + ':g { MESSAGE\n}', V + P + ':g { :a :p :b. MESSAGE\n}',
      V + P + ':a :p (MESSAGE).', V + P + ':a :p :b\nMESSAGE\n', V + A + '@message\n']) {
      assert.throws(() => parse(text), /MESSAGE|message|statement/);
    }
    assert.throws(() => parse(V + NT + '@message .\n', { format: 'n-triples' }), /@message is not allowed/);
    assert.throws(() => parse(V + NT + 'message\n', { format: 'n-triples' }), /case-sensitive/);
    assert.throws(() => parse(V + NT.trim() + ' MESSAGE\n', { format: 'n-triples' }), /own line/);
    assert.throws(() => parse(V + 'MESSAGE ' + NT, { format: 'n-triples' }), /own line/);
    assert.throws(() => parse(V + NT + 'MESSAGE\nPREFIX : <http://example/>\n:a :p :b.', { format: 'n-triples' }), /not allowed/);
  },

  'replay preserves contexts and produces a checkable proof that rejects a substituted message'() {
    const text = V + P + '_:r :value 21.\nMESSAGE\nMESSAGE\n_:r :value 29.\n';
    const loaded = loadInputs([[RULES, 'rules.n3'], [text, 'messages.trig']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(result.answers.length, 3);
    const output = writeConclusions(loaded, result, { format: 'n3' });
    assert.match(output, /#message1> :value 21/);
    assert.match(output, /#message2> :heartbeat true/);
    assert.match(output, /#message3> :value 29/);
    assert.doesNotMatch(output, /:joined/);
    assert.ok(checkProof(loaded.program, result.proof).valid);
    const forged = result.proof.replaceAll('#message1', '#message3');
    assert.notEqual(forged, result.proof);
    assert.ok(!checkProof(loaded.program, forged).valid);
  },

  'a message\'s named graphs replay as nodes of its payload, their triples never asserted'() {
    const rules = `@prefix : <http://example.org/>. @prefix m: <${MESSAGE_NS}>.
      { ?e m:payload ?p. ?p m:namedGraph ?n. ?n m:graphName :g; m:triple <<( ?s :value ?v )>> } => { ?e :nestedValue ?v }.
      { ?s :value ?v } => { :result :is :leaked }.`;
    const loaded = loadInputs([[rules, 'rules.n3'], [V + P + ':g { :a :value 1 }\nMESSAGE\n:g { :a :value 2 }', 'data.trig']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(result.answers.length, 2);
    assert.ok(!result.answers.some((a) => a.includes('leaked')));
    assert.ok(checkProof(loaded.program, result.proof).valid);
  },

  'replay adds ordinary RDF facts to the loaded Logic Script program'() {
    const js = `query(rdf(S, iri('${MESSAGE_NS}offset'), N, 'default_graph'))`;
    const loaded = loadInputs([[writeJsonLdRules(loadText(js).sources), 'rules.jsonld'], [V + A + 'MESSAGE\n' + A, 'data.trig']]);
    assert.equal(run(loaded.program).answers.length, 2);
  },

  'a whole log replays as the triple terms of each payload, in every rule language, with checked proofs'() {
    const log = [V + P + ':a :p :b .\nMESSAGE\nMESSAGE\n:b :p :c .\n', 'log.trig'];
    const m = `<${MESSAGE_NS}>`;
    const rq = `PREFIX : <http://example.org/> PREFIX m: ${m}
      SELECT ?n ?s ?o WHERE { ?e m:offset ?n ; m:payload ?g . ?g m:triple <<( ?s :p ?o )>> }`;
    const lsJson = JSON.stringify({ '@context': ['https://eyereasoner.github.io/eyemind/logic-script.jsonld', { ex: 'http://example.org/', m: MESSAGE_NS }],
      '@type': 'Program', statements: [{ '@type': 'Query',
        if: { '@id': 'var:e', 'm:offset': { '@id': 'var:n' }, 'm:payload': { '@id': 'var:g' } },
        and: [{ call: 'rdf', args: [{ '@id': 'var:g' }, { '@id': 'm:triple' }, { call: 'triple', args: [{ '@id': 'var:s' }, { '@id': 'ex:p' }, { '@id': 'var:o' }] }, 'default_graph'] }],
        then: { call: 'sent', args: [{ '@id': 'var:n' }, { '@id': 'var:s' }, { '@id': 'var:o' }] } }] });
    const pl = `sent(N, S, O) :- rdf(E, iri('${MESSAGE_NS}offset'), N, default_graph),
      rdf(E, iri('${MESSAGE_NS}payload'), G, default_graph),
      rdf(G, iri('${MESSAGE_NS}triple'), triple(S, iri('http://example.org/p'), O), default_graph).\n?- sent(N, S, O).\n`;
    const le = `the prefixes are:\n    ex is http://example.org/.\n    m is ${MESSAGE_NS}.\n\nthe templates are:\n    *an envelope* has offset *a number*,\n` +
      '    *an envelope* carries *a payload*,\n    message *a number* says *a thing* links to *a target*.\n\n' +
      'the RDF properties are:\n    *an envelope* has offset *a number* is m:offset.\n    *an envelope* carries *a payload* is m:payload.\n\n' +
      'the knowledge base messages includes:\n' +
      'message a number N says a thing A links to a target B\nif an envelope E has offset N\nand E carries a payload P\nand P contains the triple (A, ex:p, B).\n\n' +
      'scenario s is:\n\nquery q is:\nmessage which number says which thing links to which target.\n';
    for (const rules of [[rq, 'q.rq'], [lsJson, 'q.jsonld'], [pl, 'q.pl'], [le, 'q.le']]) {
      const loaded = loadInputs([rules, log]);
      const result = run(loaded.program, { proof: true });
      const text = result.answers.join('\n');
      // The empty second message has no payload; the third is offset 3.
      const row = (n, s, o) => `${n}, iri('http://example.org/${s}'), iri('http://example.org/${o}')`;
      assert.ok(text.includes(row(1, 'a', 'b')) && text.includes(row(3, 'b', 'c')), `${rules[1]}: ${text}`);
      assert.doesNotMatch(text, /\b2, iri/, rules[1]);
      assert.ok(checkProof(loaded.program, result.proof).valid, rules[1]);
    }
    // SPARQL RL and Logic Script read the same triple terms, with standard
    // patterns and with triple/3.
    const srl = [`PREFIX : <http://example.org/> PREFIX m: ${m}
      RULE { ?o :q ?s . ?o :in ?n } WHERE { ?e m:offset ?n ; m:payload ?g . ?g m:triple <<( ?s :p ?o )>> }`, 'q.srl'];
    const ls = writeJsonLdRules(loadText('implies([rdf(E, iri(\'https://eyereasoner.github.io/eyemind/vocab/message#offset\'), N, default_graph), ' +
      'rdf(E, iri(\'https://eyereasoner.github.io/eyemind/vocab/message#payload\'), G, default_graph), ' +
      'rdf(G, iri(\'https://eyereasoner.github.io/eyemind/vocab/message#triple\'), triple(S, iri(\'http://example.org/p\'), O), default_graph)], seen(O, N))\nquery(seen(O, N))\n').sources);
    for (const [rules, count] of [[srl, (as) => as.filter((a) => a.includes("/in'")).length], [[ls, 'q.jsonld'], (as) => as.length]]) {
      const loaded = loadInputs([rules, log]);
      const result = run(loaded.program, { proof: true });
      assert.equal(count(result.answers), 2, rules[1]);
      assert.ok(checkProof(loaded.program, result.proof).valid, rules[1]);
      // A proof that moves a triple term to another message fails.
      const forged = result.proof.replace("iri('http://example.org/b'), iri('http://example.org/p'), iri('http://example.org/c')", "iri('http://example.org/a'), iri('http://example.org/p'), iri('http://example.org/c')");
      assert.notEqual(forged, result.proof, rules[1]);
      assert.ok(!checkProof(loaded.program, forged).valid, rules[1]);
    }
    // The ordered envelopes are an RDF collection, and an update writes them.
    const written = loadInputs([['INSERT DATA { }', 'u.ru'], log]).update({});
    const rest = written.quads.filter(([, p]) => write(p) === "iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest')");
    assert.equal(rest.length, 3);
    // A message's own named graph is a node of its payload, in every language.
    const named = `rdf(G, iri('${MESSAGE_NS}namedGraph'), N, default_graph), rdf(N, iri('${MESSAGE_NS}graphName'), Name, default_graph),
      rdf(N, iri('${MESSAGE_NS}triple'), triple(S, P, O), default_graph)`;
    const inGraph = loadInputs([[`in(Name, S, P, O) :- ${named}.\n?- in(Name, S, P, O).\n`, 'q.pl'], [V + P + ':g { :a :p :b }', 'log.trig']]);
    assert.match(run(inGraph.program).answers.join('\n'), /iri\('http:\/\/example.org\/g'\), iri\('http:\/\/example.org\/a'\)/);
  },

  'SPARQL RL, SPARQL queries and updates run once per streamed message'() {
    const tmp = temporaryFolder('messages');
    const data = join(tmp, 'log.trig');
    writeFileSync(data, V + P + ':a :p :b .\nMESSAGE\n:b :p :c .\n');
    for (const [name, text] of [['r.srl', 'PREFIX : <http://example.org/> RULE { ?o :q ?s } WHERE { ?s :p ?o }'],
      ['r.rq', 'PREFIX : <http://example.org/> CONSTRUCT { ?o :q ?s } WHERE { ?s :p ?o }'],
      ['r.ru', 'PREFIX : <http://example.org/> INSERT { ?o :q ?s } WHERE { ?s :p ?o }']]) {
      writeFileSync(join(tmp, name), text);
      const result = cli(['--stream-messages', join(tmp, name), data]);
      assert.equal(result.code, 0, result.stderr);
      // Nothing carries over: each message answers only for its own triple.
      assert.match(result.stdout, /:b :q :a \.[\s\S]*:c :q :b \./, name);
      assert.doesNotMatch(result.stdout, /:c :q :a/, name);
    }
  },

  'streaming files and stdin reads each message as its own triples and never combines payload facts'() {
    const tmp = temporaryFolder('messages');
    const rules = join(tmp, 'rules.n3');
    const replayRules = join(tmp, 'replay.n3');
    const data = join(tmp, 'data.trig');
    const text = V + P + ':a :first :yes; :value 1.\nMESSAGE\nMESSAGE\n:a :second :yes; :value 2.\nMESSAGE\n';
    writeFileSync(rules, STREAM_RULES);
    writeFileSync(replayRules, RULES);
    writeFileSync(data, text);
    const args = ['--stream-messages', rules, data];
    const local = command(args);
    assert.equal(local.code, 0, local.stderr);
    assert.deepEqual(local, cli(args));
    assert.match(local.stdout, /:a :seen 1/);
    assert.match(local.stdout, /:a :seen 2/);
    // No envelope: the replay vocabulary belongs to a whole replayed log.
    assert.doesNotMatch(local.stdout, /#message|heartbeat/);
    assert.doesNotMatch(local.stdout, /:joined/);
    assert.equal(command(['--stream-messages', replayRules, data]).stdout.trim(), '');
    assert.match(cli([replayRules, data]).stdout, /#message2> :heartbeat true/);
    const stdin = command(['--stream-messages', rules, '-'], text);
    assert.equal(stdin.code, 0, stdin.stderr);
    assert.match(stdin.stdout, /:seen 1/);
    assert.match(stdin.stdout, /:seen 2/);
    const twice = command(['--stream-messages', rules, data, data]);
    assert.equal(twice.code, 0, twice.stderr);
    assert.equal(twice.stdout.match(/:seen 1/g).length, 2);
  },

  'a streaming inference fuse stops before reading or validating later payloads'() {
    const tmp = temporaryFolder('message-halt');
    const rules = join(tmp, 'rules.n3');
    writeFileSync(rules, STREAM_RULES + '{ ?s :seen 1 } => false.');
    const result = command(['--stream-messages', rules, '-'], V + A + 'MESSAGE\nthis is invalid RDF');
    assert.equal(result.code, 65, result.stderr);
    assert.match(result.stdout, /:seen 1/);
    assert.equal(result.stderr, '');
  },

  'streamed RDF and N3 output keep blank nodes distinct without rewriting literal text'() {
    const tmp = temporaryFolder('message-blanks');
    const rules = join(tmp, 'rules.n3');
    writeFileSync(rules, `@prefix : <http://example.org/>.
      { ?s :value ?v } => { ?s :copied ?v; :label "_:b0" }.`);
    const text = V + P + '_:same :value 1.\nMESSAGE\n_:same :value 2.\nMESSAGE\n';
    for (const format of ['n3', 'turtle', 'n-triples']) {
      const result = command(['--stream-messages', '--to', format, rules, '-'], text);
      assert.equal(result.code, 0, result.stderr);
      assert.equal((result.stdout.match(/"_:b0"/g) ?? []).length, 2);
      const nodes = format === 'n3' ? parseN3(result.stdout).triples.map((t) => t.s.v)
        : parseRdf(result.stdout, { format }).quads.map((q) => write(q[0]));
      assert.equal(new Set(nodes).size, 2);
    }
  },

  'streaming rejects proof modes and missing logs before starting a run'() {
    for (const mode of ['--proof', '--prove-and-check', '--program', '--unused']) {
      const result = cli(['--stream-messages', mode, 'missing.n3']);
      assert.equal(result.code, 1);
      assert.match(result.stderr, /cannot be combined/);
    }
    const noLog = command(['--stream-messages', 'examples/family-n3.n3']);
    assert.equal(noLog.code, 1);
    assert.match(noLog.stderr, /needs an RDF Message Log/);
  },

  'a long message stream does not retain earlier payload terms in parser caches'() {
    const source = `import { RdfMessageReader } from './src/messages.js';
      let count = 0;
      const reader = new RdfMessageReader({ format: 'n-triples', onMessage: () => { count++; } });
      reader.write('VERSION "1.2-messages"\\n');
      global.gc();
      const before = process.memoryUsage().heapUsed;
      for (let i = 0; i < 50000; i++) {
        reader.write('<urn:subject:' + i + '> <urn:predicate> "value' + i + '" .\\nMESSAGE\\n');
      }
      reader.finish();
      global.gc();
      console.log(JSON.stringify({ count, growth: process.memoryUsage().heapUsed - before }));`;
    const result = spawnSync(process.execPath, ['--max-old-space-size=128', '--expose-gc', '--input-type=module', '-e', source], {
      cwd: ROOT, encoding: 'utf8', timeout: 30000,
    });
    assert.ifError(result.error);
    assert.equal(result.status, 0, result.stderr);
    const { count, growth } = JSON.parse(result.stdout);
    assert.equal(count, 50000);
    assert.ok(growth < 16 * 1024 * 1024, `earlier payloads retained ${growth} bytes`);
  },

  async 'HTTP streaming emits a completed message before the response ends and decodes split UTF-8'() {
    const tmp = temporaryFolder('messages-http');
    const rules = join(tmp, 'rules.n3');
    writeFileSync(rules, STREAM_RULES);
    let sentTail = false;
    let beforeEnd = false;
    let response;
    const server = createServer((req, res) => {
      response = res;
      res.writeHead(200, { 'content-type': 'application/trig' });
      const first = Buffer.from(V + P + ':a :value "مرحبا".\nMESSAGE\n');
      const at = first.indexOf(Buffer.from('مرحبا')) + 1;
      res.write(first.subarray(0, at));
      setTimeout(() => res.write(first.subarray(at)), 10);
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const url = `http://127.0.0.1:${server.address().port}/messages.trig?stream=1`;
    const child = spawn(process.execPath, [join(ROOT, 'bin/eyemind.js'), '--stream-messages', rules, url]);
    let stdout = '';
    let stderr = '';
    const timer = setTimeout(() => { response?.end(); child.kill('SIGKILL'); }, 15000);
    try {
      child.stdout.on('data', (data) => {
        stdout += data;
        if (!sentTail && stdout.includes('مرحبا')) {
          beforeEnd = !response.writableEnded;
          sentTail = true;
          response.end(':a :value 2.\nMESSAGE\n');
        }
      });
      child.stderr.on('data', (data) => { stderr += data; });
      const code = await new Promise((resolve, reject) => { child.once('exit', resolve); child.once('error', reject); });
      assert.equal(code, 0, stderr);
      assert.ok(sentTail, 'the first result must be emitted before the rest of the HTTP input is supplied');
      assert.ok(beforeEnd);
      assert.match(stdout, /مرحبا/);
      assert.match(stdout, /:seen 2/);
    } finally {
      clearTimeout(timer);
      response?.end();
      child.kill();
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    }
  },

  'RDF logic profiles stream messages with rules specialized once per message shape'() {
    const args = ['--owl2rl', '--stream-messages', 'examples/observations-owl2rl.ttl', 'examples/observations-owl2rl.jsonld', 'examples/data/observations-owl2rl.trig'];
    const saved = readFileSync(join(ROOT, 'examples/output/observations-owl2rl.ttl'), 'utf8');
    // Node reads the log incrementally; the same rules give the same triples.
    const streamed = command([...args, '--stats']);
    assert.equal(streamed.code, 0, streamed.stderr);
    assert.equal(streamed.stdout, saved);
    const stats = streamed.stderr.trim().split('\n').map((line) => JSON.parse(line));
    assert.equal(stats.length, 20);
    assert.ok(stats.every((line) => line.specialized));
    assert.match(saved, /ex:obs20 a sosa:Observation/);
    assert.match(saved, /ex:sensor5 a sosa:Sensor/);
    // The output contract asks for seven triples of each message.
    assert.equal(saved.split('\n').filter((line) => line.startsWith('ex:')).length, 140);
    assert.doesNotMatch(saved, /rdfs:Resource|owl#sameAs|debugOnly/);
    // Without the contract, each message adds RDFS and equality triples, but
    // never the ontology's own consequences.
    const all = cli(args.filter((arg) => !arg.endsWith('.jsonld')));
    assert.equal(all.code, 0, all.stderr);
    assert.match(all.stdout, /ex:obs1 a rdfs:Resource/);
    assert.doesNotMatch(all.stdout, /sosa:Observation a rdfs:Class/);
    // The specialized program is ordinary Logic Script, printed once for the
    // one shape all twenty messages share.
    const printed = cli([...args, '--program']);
    assert.equal(printed.code, 0, printed.stderr);
    assert.equal(printed.stdout.match(/^\/\/ The rules specialized/gm).length, 1);
    assert.match(printed.stdout, /^fact\(old_rdf\(/m);
    const program = loadText(printed.stdout);
    assert.ok(program.forward.length > 0);
    assert.match(cli(['--owl2rl', '--stream-messages', '--to', 'n3', ...args.slice(2)]).stderr, /writes turtle, trig/);
  },

  'an output contract keeps rules for its conclusions and contradictions'() {
    const files = ['examples/observations-owl2rl.ttl', 'examples/data/observations-owl2rl.trig'];
    const tmp = temporaryFolder('contract');
    const contract = join(tmp, 'contract.jsonld');
    const sensor = { '@id': 'var:S' };
    const made = { '@id': 'var:O', 'http://www.w3.org/ns/sosa/madeBySensor': sensor };
    const typed = { ...sensor, '@type': 'http://www.w3.org/ns/sosa/Sensor' };
    const program = (statements) => JSON.stringify({
      '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program', statements,
    });
    writeFileSync(contract, program([made, typed].map((pattern) => ({ '@type': 'Query', if: pattern, then: pattern }))));
    const rules = (extra) => cli(['--owl2rl', '--stream-messages', '--program', files[0], ...extra, files[1]]).stdout.match(/^implies\(/gm).length;
    // Both contracts keep dependencies of contradictions. The narrower
    // contract still removes more rules than the broader one.
    const narrow = rules([contract]), broad = rules(['examples/observations-owl2rl.jsonld']);
    assert.ok(narrow < broad && broad < rules([]));
    const ran = cli(['--owl2rl', '--stream-messages', files[0], contract, files[1]]);
    assert.equal(ran.code, 0, ran.stderr);
    assert.equal(ran.stdout.split('\n').filter((line) => line.startsWith('ex:')).length, 40);
    // A whole run answers the contract's queries, with a checked proof.
    const data = join(tmp, 'data.ttl');
    writeFileSync(data, '<https://example.org/shape-planning#o> <https://example.org/shape-planning#observedBy> <https://example.org/shape-planning#s> .');
    const checked = cli(['--owl2rl', '-c', files[0], contract, data]);
    assert.equal(checked.code, 0, checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    assert.equal((checked.stdout.match(/^result_rdf\(/gm) ?? []).length, 2);
    writeFileSync(contract, program([{ '@type': 'BackwardRule', and: [{ call: 'p' }], then: { call: 'q' } }]));
    assert.match(cli(['--owl2rl', files[0], contract, data]).stderr, /an output contract states only queries/);
  },

  'SHACL input and output shapes specialize the rules before the first message and project its triples'() {
    const name = 'shape-planning-owl2rl';
    const [ontology, shapesIn, shapesOut, log] = ['.ttl', '-shacl-in.ttl', '-shacl-out.ttl'].map((end) => `examples/${name}${end}`)
      .concat(`examples/data/${name}.trig`);
    const ran = cli(['--owl2rl', '--stream-messages', '--stats', '--shacl-in', shapesIn, '--shacl-out', shapesOut, ontology, log]);
    assert.equal(ran.code, 0, ran.stderr);
    assert.equal(ran.stdout, readFileSync(join(ROOT, `examples/output/${name}.ttl`), 'utf8'));
    // The closed input shape drops each debug note; every message conforms
    // and uses the program made for the shape.
    const stats = ran.stderr.trim().split('\n').map((line) => JSON.parse(line));
    assert.equal(stats.length, 20);
    assert.ok(stats.every((line) => line.specialized && line.conforms && line.dropped === 1));
    const triples = (text) => text.split('\n').filter((line) => line.startsWith('ex:')).sort();
    // The same triples as the Logic Script contract of the same example.
    const contract = cli(['--owl2rl', '--stream-messages', 'examples/observations-owl2rl.ttl', 'examples/observations-owl2rl.jsonld', log]);
    assert.deepEqual(triples(ran.stdout), triples(contract.stdout));
    // The program for the shape is printed once, before any message has
    // been seen to have it.
    const printed = cli(['--owl2rl', '--stream-messages', '--program', '--shacl-in', shapesIn, ontology, log]);
    assert.equal(printed.stdout.match(/^\/\/ The rules specialized/gm).length, 1);
    // An open shape keeps the debug note; a message with it does not
    // conform and gets rules of its own shape, with the same triples.
    const tmp = temporaryFolder('shacl');
    const open = join(tmp, 'open.ttl');
    writeFileSync(open, readFileSync(join(ROOT, shapesIn), 'utf8').replace('sh:closed true ;', ''));
    const loose = cli(['--owl2rl', '--stream-messages', '--stats', '--shacl-in', open, '--shacl-out', shapesOut, ontology, log]);
    assert.deepEqual(triples(loose.stdout), triples(ran.stdout));
    assert.ok(loose.stderr.trim().split('\n').map((line) => JSON.parse(line)).every((line) => line.specialized && !line.conforms && line.dropped === 0));
    // Output shapes also project a whole run, whose proof checks.
    const data = join(tmp, 'data.ttl');
    writeFileSync(data, '<https://example.org/shape-planning#o> <https://example.org/shape-planning#observedBy> <https://example.org/shape-planning#s> .');
    const checked = cli(['--owl2rl', '-c', '--shacl-out', shapesOut, ontology, data]);
    assert.equal(checked.code, 0, checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    assert.equal((checked.stdout.match(/^result_rdf\(/gm) ?? []).length, 3);
    assert.match(cli(['--owl2rl', '--shacl-in', shapesIn, ontology, data]).stderr, /--shacl-in describes RDF Messages and needs --stream-messages/);
    assert.match(cli(['--shacl-out', shapesOut, data]).stderr, /need an RDF logic profile/);
    writeFileSync(open, '@prefix sh: <http://www.w3.org/ns/shacl#> . <http://example.org/S> a sh:NodeShape .');
    assert.match(cli(['--owl2rl', '--shacl-out', open, ontology, data]).stderr, /the SHACL shapes describe no triples/);
  },

  'messages with every kind of literal are specialized, in steps that do not grow with the background'() {
    const tmp = temporaryFolder('literals');
    const P = 'PREFIX : <https://example.org/>\nPREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#>\nPREFIX owl: <http://www.w3.org/2002/07/owl#>\nPREFIX xsd: <http://www.w3.org/2001/XMLSchema#>\n';
    const infer = (background, message) => {
      const schema = join(tmp, 'schema.ttl'), log = join(tmp, 'log.trig');
      writeFileSync(schema, `${P}:age rdfs:domain :Person .\n${background}`);
      writeFileSync(log, `VERSION "1.2-messages"\n${P}${message}`);
      const ran = cli(['--owl2rl', '--stream-messages', '--stats', schema, log]);
      assert.equal(ran.code, 0, ran.stderr);
      return { out: ran.stdout, stats: JSON.parse(ran.stderr.trim()) };
    };
    // A literal of the background and one of the message may be equal, and an
    // integer is a bare term: neither makes a property of a literal.
    for (const [mine, yours] of [['7', '5'], ['7.5', '5.5'], ['7', '7.0'], ['7e0', '5e0'], ['true', 'false'], ['"a"@en', '"b"@en'],
      ['"2030-01-01T10:00:00Z"^^xsd:dateTime', '"2030-01-01T11:00:00+01:00"^^xsd:dateTime'], ['7, "a", 1.5', '7, "b"']]) {
      const { out, stats } = infer(`:a :v ${mine} .`, `:m :v ${yours} ; :age 5 .`);
      assert.ok(stats.specialized, `${mine} and ${yours}`);
      assert.match(out, /^:m a :Person \.$/m);
    }
    // A shape says integer, for canonical and other lexical forms.
    const shapes = join(tmp, 'shapes.ttl'), log = join(tmp, 'ages.trig'), schema = join(tmp, 'ages.ttl');
    writeFileSync(shapes, `PREFIX sh: <http://www.w3.org/ns/shacl#>\n${P}:S sh:closed true ; sh:property [ sh:path :age ; sh:datatype xsd:integer ] .`);
    writeFileSync(schema, `${P}:age rdfs:domain :Person .\n:a :age 7 .`);
    writeFileSync(log, `VERSION "1.2-messages"\n${P}:m :age 5 .\nMESSAGE\n:n :age "05"^^xsd:integer .\nMESSAGE\n:o :age "x" .`);
    const shaped = cli(['--owl2rl', '--stream-messages', '--stats', '--shacl-in', shapes, schema, log]);
    assert.equal(shaped.code, 0, shaped.stderr);
    const seen = shaped.stderr.trim().split('\n').map((line) => JSON.parse(line));
    assert.deepEqual(seen.map((line) => [line.specialized, line.conforms]), [[true, true], [true, true], [true, false]]);
    // An equal value of the background still replaces the message's.
    assert.match(infer(':a :v 7 .', ':m :v 7.0 .').out, /^:m :v 7 \.$/m);
    const people = (name, n) => Array.from({ length: n }, (_, i) => `:${name}${i} :age ${i} ; :name "${name} ${i}" .`).join('\n');
    const steps = (old, arriving) => {
      const { stats } = infer(people('b', old), people('m', arriving));
      assert.ok(stats.specialized);
      return stats.inferences;
    };
    const [few, many] = [steps(10, 5), steps(120, 5)];
    assert.ok(many < 1.5 * few, `${few} inferences over 10 people, ${many} over 120`);
    const [short, long] = [steps(10, 15), steps(10, 60)];
    assert.ok(long < 9 * short, `${short} inferences for 15 people in a message, ${long} for 60`);
  },

  'trusted SHACL shapes plan the rules of point messages over a chain alignment'() {
    const tmp = temporaryFolder('plan');
    const file = (name, text) => { const path = join(tmp, name); writeFileSync(path, text); return path; };
    const P = '@prefix tss: <https://w3id.org/tss#>. @prefix sosa: <http://www.w3.org/ns/sosa/>. @prefix owl: <http://www.w3.org/2002/07/owl#>. ' +
      '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#>. @prefix sh: <http://www.w3.org/ns/shacl#>. @prefix xsd: <http://www.w3.org/2001/XMLSchema#>. ' +
      '@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>. @prefix unit: <http://qudt.org/vocab/unit/>. @prefix qudt: <http://qudt.org/schema/qudt/>.\n';
    const background = file('alignment.ttl', P + 'sosa:observedProperty owl:propertyChainAxiom (tss:field tss:observedProperty). ' +
      'qudt:hasUnit owl:propertyChainAxiom (tss:field tss:unit). tss:hasPoint rdfs:range tss:Point. tss:Point rdfs:subClassOf sosa:Observation. ' +
      'tss:time rdfs:subPropertyOf sosa:resultTime. tss:value rdfs:subPropertyOf sosa:hasSimpleResult. tss:time a owl:FunctionalProperty. ' +
      '<http://example.org/t> tss:unit unit:DEG_C; tss:observedProperty <http://example.org/Air>.');
    const point = (i) => `<http://example.org/s> tss:hasPoint [ tss:field <http://example.org/t>; tss:time "2030-01-01T00:0${i}:00Z"^^xsd:dateTime; tss:value "${i}.5"^^xsd:double ] .\n`;
    const log = file('points.trig', 'VERSION "1.2-messages"\nPREFIX tss: <https://w3id.org/tss#>\nPREFIX xsd: <http://www.w3.org/2001/XMLSchema#>\n' +
      [1, 2, 3].map(point).join('MESSAGE\n'));
    const shapesIn = file('in.ttl', P + '<#s> sh:closed true; sh:property [sh:path tss:hasPoint; sh:nodeKind sh:BlankNodeOrIRI]. ' +
      '<#p> sh:closed true; sh:property [sh:path tss:field; sh:nodeKind sh:IRI], [sh:path tss:time; sh:datatype xsd:dateTime], [sh:path tss:value; sh:nodeKind sh:Literal].');
    const shapesOut = file('out.ttl', P + '<#o> sh:property [sh:path rdf:type; sh:hasValue sosa:Observation], [sh:path sosa:resultTime], ' +
      '[sh:path sosa:hasSimpleResult], [sh:path sosa:observedProperty], [sh:path qudt:hasUnit].');
    const stats = (ran) => ran.stderr.trim().split('\n').map((line) => JSON.parse(line));
    const triples = (text) => text.split('\n').filter((line) => line.startsWith('_:')).map((line) => line.replace(/^_:m\d+_b\d+/, '_')).sort();
    // Without shapes, the complete rules are specialized: a dateTime and a
    // double are never the same value, so no equality reaches every property.
    const complete = cli(['--owl2rl', '--stream-messages', '--stats', background, log]);
    assert.equal(complete.code, 0, complete.stderr);
    assert.ok(stats(complete).every((line) => line.specialized));
    // The shapes plan a few rules, as rdfjs-inference-engine does, and the
    // asked-for triples are the complete ones.
    const planned = cli(['--owl2rl', '--stream-messages', '--stats', '--shacl-in', shapesIn, '--shacl-out', shapesOut, background, log]);
    assert.equal(planned.code, 0, planned.stderr);
    assert.ok(stats(planned).every((line) => line.specialized && line.conforms && line.inferences < 500), planned.stderr);
    const asked = /a sosa:Observation|sosa:resultTime|sosa:hasSimpleResult|sosa:observedProperty|qudt:hasUnit/;
    assert.deepEqual(triples(planned.stdout), triples(complete.stdout).filter((line) => asked.test(line)));
    assert.equal(triples(planned.stdout).length, 15);
    // Closing the background obeys the limits and says that it was that.
    const limited = cli(['--owl2rl', '--stream-messages', '--max-inferences', '10', background, log]);
    assert.match(limited.stderr, /closing the background: reasoning exceeded max_inferences/);
  },

  'SHACL shapes read as triple patterns'() {
    const shapes = (text) => parseRdf(`@prefix sh: <http://www.w3.org/ns/shacl#> . @prefix : <http://example.org/> .
      @prefix xsd: <http://www.w3.org/2001/XMLSchema#> . ${text}`).quads;
    const read = (text) => shaclIn(shapes(text), 'shapes.ttl');
    const written = (text) => read(text).patterns.map((pattern) => write(pattern).replace(/VAR_[A-Za-z0-9_]+/g, '_')).sort();
    const iri = (name) => `iri('http://example.org/${name}')`;
    // Focus nodes are IRIs or blank nodes unless their shape says which.
    assert.deepEqual(written(':S sh:property [ sh:path :p ; sh:datatype xsd:decimal ] .'), [
      `rdf(bnode(_, _), ${iri('p')}, literal(_, datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`,
      `rdf(iri(_), ${iri('p')}, literal(_, datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`]);
    // An inverse path swaps the ends; rdf:type keeps its classes.
    assert.deepEqual(written(`:S sh:nodeKind sh:IRI ; sh:property [ sh:path [ sh:inversePath :p ] ; sh:nodeKind sh:BlankNode ],
      [ sh:path <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> ; sh:in ( :A :B ) ] .`), [
      `rdf(bnode(_, _), ${iri('p')}, iri(_), 'default_graph')`,
      `rdf(iri(_), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), ${iri('A')}, 'default_graph')`,
      `rdf(iri(_), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), ${iri('B')}, 'default_graph')`]);
    // Other paths describe triples of each of their predicates.
    assert.deepEqual(written(':S sh:nodeKind sh:IRI ; sh:property [ sh:path ( :p [ sh:alternativePath ( :q [ sh:zeroOrMorePath :r ] ) ] ) ; sh:class :C ] .'),
      ['p', 'q', 'r'].map((p) => `rdf(iri(_), ${iri(p)}, _, 'default_graph')`));
    // Only closed shapes say which properties a kept triple has.
    assert.equal(read(':S sh:property [ sh:path :p ] .').allowed, null);
    assert.deepEqual([...read(':S sh:closed true ; sh:ignoredProperties ( :q ) ; sh:property [ sh:path :p ] .').allowed].sort(),
      ['http://example.org/p', 'http://example.org/q']);
    // Output shapes ask for their values in any graph.
    assert.deepEqual(shaclOut(shapes(':S sh:property [ sh:path :p ; sh:hasValue :v ] .'), 'out.ttl').map((p) => write(p).replace(/VAR_[A-Za-z0-9_]+/g, '_')),
      [`rdf(_, ${iri('p')}, ${iri('v')}, _)`]);
    assert.throws(() => read(':S sh:property [ sh:path [ sh:unknownPath :p ] ] .'), /a SHACL path is a predicate/);
  },

  'SHACL planning keeps conclusions requested with any predicate or any class'() {
    const prefixes = P + 'PREFIX skos: <http://www.w3.org/2004/02/skos/core#> PREFIX sh: <http://www.w3.org/ns/shacl#> ' +
      'PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> ';
    const shaclIn = [[prefixes + ':S sh:property [sh:path skos:broader], [sh:path skos:member].', 'in.ttl']];
    const message = parseRdf(prefixes + ':a skos:broader :b. :c skos:member :a.').quads;
    const triple = { '@id': 'var:S', 'var:P': { '@id': 'var:O' } };
    const contract = JSON.stringify({ '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program',
      statements: [{ '@type': 'Query', if: triple, then: triple }] });
    const any = loadMessageReasoner([[contract, 'out.jsonld']], null, { skos: true, shaclIn });
    const vocabulary = (rows, position) => new Set(rows.map((q) => q[position].args[0].split('#').at(-1)));
    assert.ok(vocabulary(any.infer(message).quads, 1).has('narrower'));

    const shaclOut = [[prefixes + ':S sh:property [sh:path rdf:type], [sh:path rdf:type; sh:hasValue skos:Concept].', 'out.ttl']];
    const types = loadMessageReasoner([], null, { skos: true, shaclIn, shaclOut });
    assert.deepEqual(vocabulary(types.infer(message).quads, 2), new Set(['Concept', 'Collection']));
  },

  'SHACL contracts report cyclic paths and lists with the shape file name'() {
    const prefixes = P + 'PREFIX sh: <http://www.w3.org/ns/shacl#> PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> ';
    const shapes = (path) => parseRdf(prefixes + ':S sh:property [sh:path _:a]. ' + path).quads;
    for (const read of [shaclIn, shaclOut]) {
      assert.throws(() => read(shapes('_:a sh:inversePath _:a.'), 'shapes.ttl'), /shapes\.ttl: cyclic SHACL path/);
      assert.throws(() => read(shapes('_:a sh:alternativePath (:p _:b). _:b sh:oneOrMorePath _:a.'), 'shapes.ttl'), /shapes\.ttl: cyclic SHACL path/);
      assert.throws(() => read(shapes('_:a rdf:first :p; rdf:rest _:a.'), 'shapes.ttl'), /shapes\.ttl: cyclic RDF list/);
      assert.doesNotThrow(() => read(shapes('_:a sh:alternativePath (_:b _:b). _:b sh:oneOrMorePath :p.'), 'shapes.ttl'));
    }
  },

  'QUDT resolves catalog units from each message with SHACL contracts'() {
    const prefixes = P + 'PREFIX cdt: <https://w3id.org/cdt/> PREFIX sh: <http://www.w3.org/ns/shacl#> ' +
      'PREFIX qconv: <https://eyereasoner.github.io/eyemind/qudt#> ';
    const shaclIn = [[prefixes + ':S sh:closed true; sh:property [sh:path :value; sh:datatype cdt:ucum].', 'in.ttl']];
    const shaclOut = [[prefixes + ':S sh:property [sh:path qconv:normalizedUcumLiteral].', 'out.ttl']];
    const reasoner = loadMessageReasoner([], null, { qudt: true, shaclIn, shaclOut });
    for (const [reading, expected] of [['2 kW.m-2', '2000.0 W.m-2'], ['3 W.m-2.sr-1', '3.0 W.m-2.sr-1']]) {
      const message = parseRdf(prefixes + `:a :value "${reading}"^^cdt:ucum; :note "drop".`).quads;
      const result = reasoner.infer(message);
      assert.deepEqual(result.quads.map(([, p, o]) => [p.args[0], o.args[0]]), [
        ['https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral', expected],
      ]);
      assert.equal(result.dropped, 1);
      assert.equal(result.conforms, true);
    }
  },

  'SKOS and QUDT messages in Jelly use rules SHACL shapes specialize, and stream out as Jelly'() {
    const name = 'readings-skos-qudt';
    const args = ['--skos', '--qudt', '--stream-messages', '--shacl-in', `examples/${name}-shacl-in.ttl`, '--shacl-out', `examples/${name}-shacl-out.ttl`,
      `examples/${name}.ttl`, `examples/data/${name}.jelly`];
    // The builtin units need no catalog facts of their own: every message
    // uses the program specialized to the input shapes, a variable datatype
    // in a QUDT conclusion included.
    const ran = cli(['--stats', ...args]);
    assert.equal(ran.code, 0, ran.stderr);
    const stats = ran.stderr.trim().split('\n').map((line) => JSON.parse(line));
    assert.equal(stats.length, 6);
    assert.ok(stats.every((line) => line.specialized && line.conforms && line.inferences < 500), ran.stderr);
    assert.match(ran.stdout, /ex:reading2 qconv:normalizedCdtLiteral "15\.0 m\/s"\^\^cdt:speed/);
    assert.match(ran.stdout, /st:QFE skos:broaderTransitive ex:weather/);
    // Jelly messages, one per message, read back as one stream of six.
    const jelly = cli(['--to', 'jelly', ...args]);
    assert.equal(jelly.code, 0, jelly.stderr);
    assert.equal(jelly.stdout, readFileSync(join(ROOT, `examples/output/${name}.jelly`), 'latin1'));
    const { messages } = parseRdfMessages(jelly.stdout, { format: 'jelly' });
    assert.deepEqual(messages.map((m) => m.quads.length), [4, 4, 3, 3, 4, 4]);
    assert.match(cli(['--to', 'json-ld', ...args]).stderr, /writes turtle, trig, n-triples, n-quads, jelly, yaml-ld, not json-ld/);
  },

  'QUDT streaming omits the normalized quantities of the background'() {
    const prefixes = P + 'PREFIX cdt: <https://w3id.org/cdt/> ';
    const background = [[prefixes + ':station :value "5 km/h"^^cdt:speed.', 'background.ttl']];
    const reasoner = loadMessageReasoner(background, null, { qudt: true });
    const message = parseRdf(prefixes + ':a :value "2 kW.m-2"^^cdt:ucum.').quads;
    const { quads } = reasoner.infer(message);
    const quantities = quads.filter(([, p]) => p.args[0] === 'https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity');
    assert.deepEqual(quantities.map(([s]) => s.args[0]), ['http://example.org/a']);
    const node = identity(quantities[0][2]);
    assert.ok(quads.every(([s]) => s.args[0] === 'http://example.org/a' || identity(s) === node));
  },

  'specialized message runs conclude what whole runs conclude, or run whole'() {
    const ex = (name) => new Struct('iri', [`https://example.org/x#${name}`]);
    const rdf = (name) => new Struct('iri', [`http://www.w3.org/1999/02/22-rdf-syntax-ns#${name}`]);
    const rdfs = (name) => new Struct('iri', [`http://www.w3.org/2000/01/rdf-schema#${name}`]);
    const owl = (name) => new Struct('iri', [`http://www.w3.org/2002/07/owl#${name}`]);
    const t = (s, p, o) => [s, p, o, 'default_graph'];
    const background = [t(ex('p'), rdfs('subPropertyOf'), ex('q')), t(ex('q'), rdfs('domain'), ex('C')),
      t(ex('C'), rdfs('subClassOf'), ex('D')), t(ex('f'), rdf('type'), owl('FunctionalProperty')), t(ex('a'), ex('f'), ex('b'))];
    const reasoner = messageReasoner({ quads: background, prefixes: {} }, { profiles: ['owl2rl'] });
    const sorted = (quads) => quads.map((q) => q.map((x) => write(x).replace(/skolem\([^)]*\)/g, 'S')).join(' ')).sort();
    const both = (message) => {
      const special = reasoner.infer(message);
      const saved = reasoner.specializer.reason;
      reasoner.specializer.reason = 'compared';
      const whole = reasoner.infer(message);
      reasoner.specializer.reason = saved;
      assert.deepEqual(sorted(special.quads), sorted(whole.quads));
      return special;
    };
    const typed = both([t(ex('x'), ex('p'), ex('y'))]);
    assert.ok(typed.specialized);
    assert.ok(sorted(typed.quads).includes(`${write(ex('x'))} ${write(rdf('type'))} ${write(ex('D'))} 'default_graph'`));
    // A message with the same shape reuses the program.
    assert.equal(both([t(ex('z'), ex('p'), ex('w'))]).sources, null);
    // A background triple adds nothing.
    assert.deepEqual(both([background[0]]).quads, []);
    // A second value of a functional property makes owl:sameAs between
    // individuals: new facts can then have any property, so the whole
    // program runs, with the same conclusions.
    assert.equal(both([t(ex('a'), ex('f'), ex('c'))]).specialized, false);
    // Schema triples in a message are new facts like any other.
    both([t(ex('r'), rdfs('subPropertyOf'), ex('p')), t(ex('u'), ex('r'), ex('v'))]);
    // With an output contract, the pruned rules give the projected whole run.
    const wanted = [new Struct('rdf', [new Var('S'), rdf('type'), ex('D'), new Var('G')]), new Struct('rdf', [new Var('S'), ex('q'), new Var('O'), new Var('G')])];
    const contracted = messageReasoner({ quads: background, prefixes: {}, wanted }, { profiles: ['owl2rl'] });
    for (const message of [[t(ex('x'), ex('p'), ex('y'))], [t(ex('r'), rdfs('subPropertyOf'), ex('p')), t(ex('u'), ex('r'), ex('v'))], [t(ex('a'), ex('f'), ex('c'))]]) {
      const special = contracted.infer(message);
      contracted.specializer.reason = 'compared';
      const whole = contracted.infer(message);
      contracted.specializer.reason = null;
      assert.deepEqual(sorted(special.quads), sorted(whole.quads));
      assert.ok(special.quads.every(([, p, o]) => write(p) === write(ex('q')) || write(o) === write(ex('D'))));
    }
    assert.ok(sorted(contracted.infer([t(ex('x'), ex('p'), ex('y'))]).quads).length === 2);
  },

  'a program with more facts shares its rules and concludes as one built with them'() {
    const base = `
implies(edge(X, Y), path(X, Y))
implies([edge(X, Y), path(Y, Z)], path(X, Z))
implies([node(X), not(edge(X, _))], sink(X))
fact(edge(a, b))
`;
    const program = loadText(base);
    // Warm the base index before appending interleaved facts to an existing
    // relation and a new one. A second message starts from the same base.
    assert.deepEqual(run(program, { goal: "edge('b', Y)" }).answers, []);
    const extra = [new Struct('edge', ['b', 'c']), new Struct('node', ['d']),
      new Struct('edge', ['c', 'd']), new Struct('node', ['a'])];
    const together = loadText(base + 'fact(edge(b, c), node(d), edge(c, d), node(a))');
    const first = program.withFacts(extra);
    const second = program.withFacts([new Struct('edge', ['b', 'e'])]);
    const result = run(first, { proof: true });
    assert.deepEqual(result.answers, run(together).answers);
    assert.equal(result.proof, run(together, { proof: true }).proof);
    assert.deepEqual(run(second, { goal: "path('a', Y)" }).answers, ["path('a', 'b')", "path('a', 'e')"]);
    assert.deepEqual(run(program).answers, ["path('a', 'b')"]);
    assert.throws(() => program.withFacts([...extra, new Struct('edge', [new Var('X'), 'c'])]), /not a ground fact/);
    assert.deepEqual(run(program, { goal: "edge('b', Y)" }).answers, []);
  },

  'messages with OWL, QUDT, SKOS and SHACL together are specialized, in steps that do not grow with the background'() {
    const P = Object.entries({ '': 'http://example.org/', owl: 'http://www.w3.org/2002/07/owl#', rdfs: 'http://www.w3.org/2000/01/rdf-schema#',
      sh: 'http://www.w3.org/ns/shacl#', qudt: 'http://qudt.org/schema/qudt/', unit: 'http://qudt.org/vocab/unit/', cdt: 'https://w3id.org/cdt/' })
      .map(([name, iri]) => `PREFIX ${name}: <${iri}>\n`).join('');
    const schema = `:speed rdfs:domain :Car . :Car rdfs:subClassOf :Thing . :knot owl:sameAs unit:KiloM-PER-HR .
      :S a sh:NodeShape ; sh:targetClass :Car ; sh:property [ sh:path :owner ; sh:minCount 1 ] .\n`;
    const cars = (n) => Array.from({ length: n }, (_, i) => `:car${i} a :Car ; :owner :o${i} ; :length "${i} m"^^cdt:length .`).join('\n');
    const reasoner = (profiles, background, n = 0) => messageReasoner({ quads: parseRdf(P + background + cars(n)).quads, prefixes: {} }, { profiles });
    // Skolem terms name the clause they come from, which differs when the
    // message is compiled in.
    const text = (result) => result.quads.map((quad) => quad.map((term) => write(term)).join(' ').replace(/skolem\(\d+,/g, 'skolem(')).sort();
    const messages = [':m :speed "36 km/h"^^cdt:speed .', ':m :speed "36 km/h"^^cdt:speed ; :owner :o .', ':m :speed 5 .',
      ':m :speed [ a qudt:QuantityValue ; qudt:numericValue 36.0 ; qudt:unit :knot ] .', '_:m :owner :car0 .'];
    for (const profiles of [['shacl'], ['owl2rl', 'qudt', 'skos', 'shacl']]) {
      const special = reasoner(profiles, schema, 1), whole = reasoner(profiles, schema, 1);
      whole.specializer.reason = 'compared';
      for (const message of messages) {
        const { quads } = parseRdf(P + message);
        const got = special.infer(quads);
        assert.ok(got.specialized, `${profiles}: ${message}`);
        assert.deepEqual(text(got), text(whole.infer(quads)), `${profiles}: ${message}`);
      }
    }
    const steps = (n) => {
      const ready = reasoner(['owl2rl', 'qudt'], schema, n);
      const { quads } = parseRdf(P + messages[0]);
      ready.infer(quads);
      return ready.infer(quads).stats.inferences;
    };
    const [few, many] = [steps(10), steps(30)];
    assert.ok(many < few * 1.5, `${few} steps, then ${many}`);
    // A measurement two prepared rules both read is one quantity.
    const once = reasoner(['qudt'], 'unit:M <http://www.w3.org/2004/02/skos/core#exactMatch> :metre .')
      .infer(parseRdf(`${P}:m a :C ; :g [ a qudt:QuantityValue ; qudt:numericValue 1.5e0 ; qudt:unit unit:M ] .`).quads);
    assert.ok(once.specialized);
    assert.equal(text(once).filter((line) => line.includes('#normalizedQuantity')).length, 1);
    // Rules sh:entailment names run on each message's data during compilation.
    const inferring = reasoner(['shacl'], `<urn:shapes> sh:entailment sh:RulesEntailment .
      :S a sh:NodeShape ; sh:targetSubjectsOf :speed ; sh:rule [ a sh:TripleRule ; sh:predicate :fast ; sh:object true ] ;
        sh:property [ sh:path :fast ; sh:maxCount 0 ] .`);
    const found = inferring.infer(parseRdf(`${P}:m :speed 5 .`).quads);
    assert.equal(found.specialized, false);
    assert.match(inferring.reason, /evaluated for each message/);
    assert.ok(text(found).some((line) => line.includes('MaxCountConstraintComponent')));
  },

  'a specialized program keeps rules whose new premise is inside a control goal or a backward clause'() {
    const program = loadText(`fact(seen(old)); fact(kind(a)); implies([kind(X), or(seen(X), alarm(X))], flagged(X));
      implied_by(watched(X), seen(X)); implies([kind(X), watched(X)], tracked(X)); implies(flagged(X), report(X));`);
    const specializer = new Specializer(program);
    assert.equal(specializer.reason, null);
    const special = specializer.specialize([new Struct('seen', ['a'])]);
    assert.ok(special);
    assert.deepEqual(run(special.program).derived.map((node) => write(node.goal)).sort(),
      ["flagged('a')", "report('a')", "tracked('a')"]);
    // A rule that negates facts that can be new runs whole, after the others,
    // with the rules that read its conclusions: what no longer follows is gone.
    const negating = new Specializer(loadText(`fact(kind(a)); fact(kind(c)); fact(seen(b)); implies([kind(X), not(seen(X))], fresh(X));
      implies(fresh(X), listed(X)); implies(seen(X), noted(X));`));
    const after = negating.specialize([new Struct('seen', ['a'])]);
    assert.deepEqual(run(after.program).derived.map((node) => write(node.goal)).sort(), ["fresh('c')", "listed('c')", "noted('a')"]);
    // Arriving facts of a relation the program has no facts or forward rules
    // for are not specialized.
    assert.equal(new Specializer(loadText('fact(kind(a)); implies([kind(X), not(seen(X))], fresh(X));'))
      .specialize([new Struct('seen', ['a'])]), null);
  },

  'generalizing terms keeps what they share and pairs what they do not'() {
    const general = generalize([new Struct('f', ['a', 'a', 'b']), new Struct('f', ['c', 'c', 'b'])]);
    assert.equal(general.args[2], 'b');
    assert.ok(general.args[0] instanceof Var && general.args[0] === general.args[1]);
    assert.equal(identity(generalize([new Struct('g', [1n])])), identity(new Struct('g', [1n])));
  },
};
