// YAML-LD input: YAML 1.2 read as the JSON-LD
// document it represents (https://www.w3.org/TR/yaml-ld-10/), and a stream of
// several documents as an RDF Message Log, one message per document
// (https://w3c-cg.github.io/rsp/spec/serializations/yaml-ld).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { write } from '../src/index.js';
import { isLog } from '../src/formats.js';
import { RdfMessageReader, parseRdfMessages, writeRdfMessages } from '../src/messages.js';
import { parseRdf, rdfFormat, servedAs, writeRdf } from '../src/rdf.js';
import { isYamlMessageLog, yamlDocuments, yamlLdJson, yamlText } from '../src/yaml.js';
import { htmlJsonLd, htmlScripts } from '../src/html.js';
import { ROOT, assert, cli, command, isomorphic, temporaryFolder } from './helpers.js';
import { scoreYamlLdCase } from './yaml-ld.js';

const json = (text) => JSON.parse(yamlLdJson(text));
const failure = (text) => {
  try {
    yamlLdJson(text);
  } catch (error) {
    return error.message;
  }
  return assert.fail(`no error for ${JSON.stringify(text)}`);
};

export const tests = {
  'the YAML-LD scorer rejects a string expectation for a scientific number'() {
    const mirror = temporaryFolder('yaml-ld-score');
    mkdirSync(join(mirror, 'tests'));
    const item = { mirror, id: '#cir-scalar-other-2-positive', types: ['jld:ToRDFTest'], input: 'value.yamlld', expect: 'value.nq' };
    writeFileSync(join(mirror, 'tests', item.input), '"@id": urn:s\n"urn:value": 123.456e78\n');
    const score = (literal) => {
      writeFileSync(join(mirror, 'tests', item.expect), `<urn:s> <urn:value> ${literal} .\n`);
      return scoreYamlLdCase(item).status;
    };
    assert.equal(score('"123.456e78"'), 'failed');
    assert.equal(score('"1.23456E80"^^<http://www.w3.org/2001/XMLSchema#double>'), 'passed');
  },

  'YAML-LD scalars take the types of the YAML Core Schema, integers digit for digit'() {
    assert.deepEqual(json('a: 1\nb: -2\nc: 1.5\nd: .5\ne: 1e3\nf: true\ng: False\nh: ~\ni:\nj: text\nk: "1"\nl: \'2\'\n'),
      { a: 1, b: -2, c: 1.5, d: 0.5, e: 1000, f: true, g: false, h: null, i: null, j: 'text', k: '1', l: '2' });
    assert.deepEqual(json('hex: 0x1F\noct: 0o17\ndate: 2018-04-01\nyes: yes\nno: No\n'), { hex: 31, oct: 15, date: '2018-04-01', yes: 'yes', no: 'No' });
    // A JSON number would lose this integer's last digits; the JSON text keeps them.
    assert.equal(yamlLdJson('big: 123456789012345678901234567890\n'), '{"big":123456789012345678901234567890}');
    assert.equal(yamlLdJson('z: -0.0\n'), '{"z":-0.0}');
    assert.deepEqual(json('s: !!str 123\ni: !!int "42"\nf: !!float 3\nn: !!null ""\nany: ! 1\n'), { s: '123', i: 42, f: 3, n: null, any: '1' });
  },

  'YAML-LD reads block and flow collections, quoted, plain and block scalars, comments and anchors'() {
    assert.deepEqual(json('# a comment\nlist:\n- a\n- b: 1\n  c: 2   # trailing\n- - x\n  - y\nnext: [1, two, {k: v, "q": [true, null]}]\n'),
      { list: ['a', { b: 1, c: 2 }, ['x', 'y']], next: [1, 'two', { k: 'v', q: [true, null] }] });
    assert.deepEqual(json('seq:\n- 1\n- 2\nafter: 3\nempty:\n'), { seq: [1, 2], after: 3, empty: null });
    assert.deepEqual(json('plain: this is\n  folded across\n\n  lines\nq: "tab\\t, \\u00e9 and \\\n   joined"\ns: \'it\'\'s\'\n'),
      { plain: 'this is folded across\nlines', q: 'tab\t, é and joined', s: "it's" });
    assert.deepEqual(json('lit: |\n  one\n  two\n\nfold: >\n  a\n  b\n\n  c\nstrip: |-\n  x\nkeep: |+\n  y\n\nlast: 1\n'),
      { lit: 'one\ntwo\n', fold: 'a b\nc\n', strip: 'x', keep: 'y\n\n', last: 1 });
    // An alias is a copy of its anchored node.
    assert.deepEqual(json('base: &b {x: 1, y: [1, 2]}\ncopy: *b\n'), { base: { x: 1, y: [1, 2] }, copy: { x: 1, y: [1, 2] } });
    // JSON is YAML, so a JSON-LD document reads as itself.
    const document = '{"@context": {"ex": "http://example.org/"}, "@id": "ex:a", "ex:n": [1, 2.5, "x"]}';
    assert.deepEqual(json(document), JSON.parse(document));
    assert.equal(yamlLdJson('%YAML 1.2\n---\na: 1\n...\n'), '{"a":1}');
    assert.equal(yamlLdJson('# only a comment\n'), 'null');
    // An explicit key, and node properties on a line of their own.
    assert.deepEqual(json('? a\n: 1\nb:\n  &x\n  c: 2\nd: *x\n'), { a: 1, b: { c: 2 }, d: { c: 2 } });
    assert.deepEqual(json('list: [a: 1, b: [2, 3], c:, d]\n'), { list: [{ a: 1 }, { b: [2, 3] }, { c: null }, 'd'] });
    // Chomping applies to actual line breaks, including at the end of input.
    for (const style of ['|', '|+', '>', '>+']) {
      assert.equal(json(`value: ${style}\n  text`).value, 'text');
      assert.equal(json(`value: ${style}\n  text\n`).value, 'text\n');
    }
    assert.equal(json('value: |\n  text\n   \n').value, 'text\n \n');
  },

  'YAML-LD refuses what YAML-LD 1.0 makes an error, with the line'() {
    for (const [text, message] of [
      ['a: .inf\n', /no infinite or NaN numbers/],
      ['a: .NaN\n', /no infinite or NaN numbers/],
      [`a: !!float ${'9'.repeat(400)}\n`, /no infinite or NaN numbers/],
      ['a: !foo x\n', /the tag !foo is outside the YAML Core Schema/],
      ['a: !!binary aGk=\n', /the tag !!binary is outside the YAML Core Schema/],
      ['%TAG ! tag:example.org,2000:\n---\na: 1\n', /no tag directives/],
      ['1: x\n', /a mapping key must be a string; quote 1/],
      ['a: 1\na: 2\n', /line 2: the key "a" is used twice/],
      ['a: &x [*x]\n', /names no anchor before it, or would make a cycle/],
      ['a: &x 1\nb: &x [*x]\n', /names no anchor before it, or would make a cycle/],
      ['a: b: c\n', /cannot start on the line of its key/],
      ['a: [1, 2\n', /a flow collection is not closed/],
      ['a: [1,,2]\n', /a flow sequence entry needs a node/],
      ['a: [1: x]\n', /a mapping key must be a string/],
      ['a: "x\n', /a quoted scalar is not closed/],
      ['a:\n\tb: 1\n', /line 2: tabs cannot indent YAML/],
      ['? [a, b]\n: y\n', /a mapping key must be a string/],
      ['root\n', /the top-level node of a YAML-LD document is a mapping, a sequence or null/],
      ['i: !!int x\n', /"x" is not a valid !!int/],
      ['a: 1\n---\nb: 2\n', /a YAML-LD stream of 2 documents is an RDF Message Log/],
    ]) assert.match(failure(text), message, text);
    // Aliases cannot expand a document beyond a bound.
    const levels = ['a: &a [x,x,x,x,x,x,x,x,x,x]'];
    for (const [i, name] of ['b', 'c', 'd', 'e', 'f', 'g'].entries()) levels.push(`${name}: &${name} [${Array(10).fill(`*${'abcdef'[i]}`).join(',')}]`);
    assert.match(failure(`${levels.join('\n')}\n`), /expands to more than 1000000 nodes/);
    // An anchor cannot reach from one document into the next.
    assert.throws(() => yamlDocuments('a: &x 1\n---\nb: *x\n'), /names no anchor before it/);
  },

  'YAML-LD data gives the triples of the same JSON-LD document'() {
    const yaml = '"@context":\n  ex: http://example.org/\n  parent: {"@id": ex:parent, "@type": "@id"}\n"@graph":\n' +
      '  - "@id": ex:ann\n    parent: ex:bob\n    ex:age: 42\n  - "@id": ex:bob\n    ex:name: Bob\n';
    const jsonld = '{"@context": {"ex": "http://example.org/", "parent": {"@id": "ex:parent", "@type": "@id"}}, "@graph": [' +
      '{"@id": "ex:ann", "parent": "ex:bob", "ex:age": 42}, {"@id": "ex:bob", "ex:name": "Bob"}]}';
    assert.equal(rdfFormat('people.yamlld'), 'yaml-ld');
    assert.ok(isomorphic(parseRdf(yaml, { format: 'yaml-ld' }).quads, parseRdf(jsonld, { format: 'json-ld' }).quads));
    // A server may give the media type of YAML-LD, or of a YAML-LD message log.
    servedAs('http://example.org/people', 'application/ld+yaml');
    assert.equal(rdfFormat('http://example.org/people'), 'yaml-ld');
    servedAs('http://example.org/log', 'application/rdfm+yaml');
    assert.equal(rdfFormat('http://example.org/log'), 'yaml-ld');
  },

  'a Logic Script program in YAML-LD concludes and proves what its JSON-LD form does'() {
    const dir = temporaryFolder('yaml-ld');
    const program = join(dir, 'socrates.yamlld');
    writeFileSync(program, [
      '# Socrates is human and humans are mortal.',
      '"@context":',
      '  - https://eyereasoner.github.io/eyemind/logic-script.jsonld',
      '  - subClassOf: {"@id": rdfs:subClassOf, "@type": "@id"}',
      '"@type": Program',
      'statements:',
      '  # A rule follows rdf:type and rdfs:subClassOf.',
      '  - "@type": Rule',
      '    if:',
      '      - {"@id": var:person, "@type": var:class}',
      '      - {"@id": var:class, subClassOf: var:super}',
      '    then: {"@id": var:person, "@type": var:super}',
      '',
    ].join('\n'));
    const yaml = cli([program, 'examples/data/socrates.jsonld']);
    assert.equal(yaml.code, 0, yaml.stderr);
    assert.equal(yaml.stdout, cli(['examples/socrates.jsonld', 'examples/data/socrates.jsonld']).stdout);
    const checked = cli(['--prove-and-check', program, 'examples/data/socrates.jsonld']);
    assert.equal(checked.code, 0, checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    // A YAML error names the file and its line.
    const broken = join(dir, 'broken.yamlld');
    writeFileSync(broken, '"@type": Program\nstatements: [\n');
    assert.match(cli([broken]).stderr, /broken\.yamlld: YAML-LD line 2: a flow collection is not closed/);
  },

  'a YAML-LD stream of several documents is an RDF Message Log, read one message per document'() {
    const log = '# Two readings, each a JSON-LD document with its own context.\n' +
      '"@context": {"ex": "http://example.org/"}\n"@id": ex:reading1\nex:temperature: 21\nex:by: {"ex:id": 1}\n' +
      '---\n"@context": {"ex": "http://example.org/"}\n"@id": ex:reading2\nex:temperature: 35\nex:by: {"ex:id": 2}\n' +
      '--- # an empty message\n...\n';
    assert.equal(isYamlMessageLog(log), true);
    assert.equal(isLog(log, 'readings.yamlld'), true);
    assert.equal(isLog('a: 1\n', 'one.yamlld'), false);
    assert.equal(yamlDocuments(log).length, 3);
    // Written in small pieces, the reader parses each document once it ends,
    // its blank nodes local to its message.
    const messages = [];
    const reader = new RdfMessageReader({ format: 'yaml-ld', scope: 'log', onMessage: (message) => messages.push(message) });
    for (let i = 0; i < log.length; i += 7) reader.write(log.slice(i, i + 7));
    reader.finish();
    assert.deepEqual(messages.map(({ index, quads }) => [index, quads.length]), [[1, 3], [2, 3], [3, 0]]);
    const blanks = messages.slice(0, 2).map(({ quads }) => write(quads.find(([, p]) => write(p).includes('example.org/by'))[2]));
    assert.notEqual(blanks[0], blanks[1]);
    // Each message is reasoned on alone when streamed.
    const dir = temporaryFolder('yaml-ld-log');
    writeFileSync(join(dir, 'readings.yamlld'), log);
    writeFileSync(join(dir, 'alert.n3'), '@prefix ex: <http://example.org/>.\n@prefix math: <http://www.w3.org/2000/10/swap/math#>.\n' +
      '{ ?r ex:temperature ?t. ?t math:greaterThan 30 } => { ?r ex:alert true }.\n');
    const streamed = cli(['--stream-messages', join(dir, 'alert.n3'), join(dir, 'readings.yamlld')]);
    assert.equal(streamed.code, 0, streamed.stderr);
    assert.match(streamed.stdout, /ex:reading2 ex:alert true \./);
    assert.doesNotMatch(streamed.stdout, /reading1/);
    // An error in a message names it.
    const bad = new RdfMessageReader({ format: 'yaml-ld', onMessage: () => {} });
    bad.write('a: 1\n---\nb: .nan\n');
    assert.throws(() => bad.finish(), /RDF Message Log message 2: YAML-LD line 2: YAML-LD has no infinite or NaN numbers/);
    assert.equal(readFileSync(join(dir, 'readings.yamlld'), 'utf8'), log);
  },

  'YAML-LD message boundaries preserve block scalars, BOMs and all YAML line endings'() {
    const log = '\uFEFF---\n"@id": http://example.org/a\nhttp://example.org/p: |+\n  first\n\n' +
      '---\n"@id": http://example.org/b\nhttp://example.org/p: |\n  second';
    for (const ending of ['\n', '\r\n', '\r']) {
      const text = log.replace(/\n/g, ending);
      assert.ok(isYamlMessageLog(text));
      const messages = [];
      const reader = new RdfMessageReader({ format: 'yaml-ld', onMessage: (message) => messages.push(message) });
      // One character at a time, even across a CRLF.
      for (const char of text) reader.write(char);
      reader.finish();
      assert.deepEqual(messages.map(({ quads }) => quads[0][2].args[0]), ['first\n\n', 'second']);
      assert.deepEqual(yamlDocuments(text).map((document) => JSON.parse(document)['http://example.org/p']), ['first\n\n', 'second']);
    }
    assert.equal(isYamlMessageLog('\uFEFF---\na: 1\n'), false);
  },

  async 'YAML-LD messages resolve their own external contexts and reject malformed UTF-8'() {
    const dir = temporaryFolder('yaml-ld-context');
    const context = join(dir, 'context.yamlld');
    const log = join(dir, 'readings.yamlld');
    writeFileSync(context, '"@context": {ex: "http://example.org/"}\n');
    const documents = '"@context": context.yamlld\n"@id": ex:a\nex:p: one\n---\n' +
      '"@context": context.yamlld\n"@id": ex:b\nex:p: two\n';
    writeFileSync(log, documents);
    for (const invoke of [cli, command]) {
      const result = invoke(['--stream-messages', '--all', '--to', 'yaml-ld', log]);
      assert.equal(result.code, 0, result.stderr);
      assert.deepEqual(parseRdfMessages(result.stdout, { format: 'yaml-ld' }).messages.map(({ quads }) => quads[0][2].args[0]), ['one', 'two']);
    }
    const invalid = join(dir, 'invalid.yamlld');
    writeFileSync(invalid, Buffer.concat([Buffer.from(documents), Buffer.from([0xff])]));
    for (const args of [[invalid], ['--stream-messages', invalid]]) {
      for (const invoke of [cli, command]) assert.match(invoke(args).stderr, /a YAML-LD stream is encoded in UTF-8/);
    }
    // Extensionless HTTP inputs and contexts are recognized by media type.
    const bytes = Buffer.from(documents.replaceAll('context.yamlld', 'context').replace('one', 'é'));
    const server = createServer((req, res) => {
      res.writeHead(200, { 'content-type': req.url === '/context' ? 'application/ld+yaml' : 'application/rdfm+yaml' });
      if (req.url === '/context') res.end(readFileSync(context));
      else if (req.url === '/invalid') res.end(Buffer.concat([bytes, Buffer.from([0xff])]));
      else {
        const split = bytes.indexOf(Buffer.from('é')) + 1;
        res.write(bytes.subarray(0, split));
        setTimeout(() => res.end(bytes.subarray(split)), 10);
      }
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const url = `http://127.0.0.1:${server.address().port}`;
    const run = (args) => new Promise((resolve) => {
      execFile(process.execPath, [join(ROOT, 'bin/eyemind.js'), ...args], { timeout: 15000 }, (error, stdout, stderr) => resolve({ code: error?.code ?? 0, stdout, stderr }));
    });
    try {
      const result = await run(['--stream-messages', '--all', '--to', 'yaml-ld', `${url}/log`]);
      assert.equal(result.code, 0, result.stderr);
      assert.deepEqual(parseRdfMessages(result.stdout, { format: 'yaml-ld' }).messages.map(({ quads }) => quads[0][2].args[0]), ['é', 'two']);
      for (const args of [[`${url}/invalid`], ['--stream-messages', `${url}/invalid`]]) {
        const result = await run(args);
        assert.equal(result.code, 1, result.stderr);
        assert.match(result.stderr, /a YAML-LD stream is encoded in UTF-8/);
      }
    } finally {
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    }
  },

  'YAML-LD written by eyemind reads back as the same JSON, whatever its strings'() {
    // Strings the Core Schema would read otherwise, or YAML would misread, are quoted.
    const strings = ['', 'true', 'No', '~', 'null', '42', '-1', '0x1F', '1e3', '.5', '.inf', '.NaN', ' lead', 'trail ', 'a: b', 'a:', 'x #y',
      '#c', '- dash', '? q', '---', '... end', '@id', '"q"', "'s'", '[x]', '{x}', '%d', '*a', '&a', '!t', '|', '>', 'line\nbreak', 'tab\t',
      '\u2028', 'é ünicode', 'http://example.org/a#b', 'Hairdryer DRY 2000'];
    const value = [{ '@id': 'http://example.org/a', list: strings, keys: Object.fromEntries(strings.map((text, i) => [text, i])),
      nested: [[1, 2], [], [{}], { a: [], b: {} }], numbers: [0, -0.5, 1.5e300, 12345678901234], flags: [true, false, null] }];
    const text = yamlText(value);
    assert.match(text, /^---\n- "@id": http:\/\/example\.org\/a\n/);
    assert.match(text, /- Hairdryer DRY 2000\n/);
    assert.deepEqual(JSON.parse(yamlLdJson(text)), value);
    // Random strings of awkward characters round-trip too.
    let seed = 7;
    const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    const pieces = [' ', ':', '#', '-', '?', '"', "'", '\\', '\n', 'a', '1', '.', '@', '[', '{', ',', '!', '&', '*', '|', '>', '%', 'é', 'x y'];
    for (let n = 0; n < 500; n++) {
      const random = Array.from({ length: 1 + Math.floor(next() * 6) }, () => pieces[Math.floor(next() * pieces.length)]).join('');
      assert.deepEqual(JSON.parse(yamlLdJson(yamlText({ [random]: [random] }))), { [random]: [random] }, JSON.stringify(random));
    }
  },

  '--to yaml-ld writes the conclusions as YAML-LD, and streamed messages as a YAML-LD log'() {
    for (const args of [['examples/socrates.jsonld', 'examples/data/socrates.jsonld'], ['--owl2rl', 'examples/people-owl2rl.ttl']]) {
      const yaml = cli(['--to', 'yaml-ld', ...args]);
      const jsonld = cli(['--to', 'json-ld', ...args]);
      assert.equal(yaml.code, 0, yaml.stderr);
      assert.ok(isomorphic(parseRdf(yaml.stdout, { format: 'yaml-ld' }).quads, parseRdf(jsonld.stdout, { format: 'json-ld' }).quads), args.join(' '));
    }
    const quads = parseRdf('_:x <http://example.org/p> "a: b" .\n<http://example.org/s> <http://example.org/q> _:x .', { format: 'n-triples' }).quads;
    assert.ok(isomorphic(parseRdf(writeRdf(quads, { format: 'yaml-ld' }), { format: 'yaml-ld' }).quads, quads));
    // A log of messages, one document each, an empty message included.
    const log = writeRdfMessages([quads, [], quads.slice(0, 1)], { format: 'yaml-ld' });
    assert.equal(isYamlMessageLog(log), true);
    assert.deepEqual(parseRdfMessages(log, { format: 'yaml-ld' }).messages.map(({ quads: q }) => q.length), [2, 0, 1]);
    const dir = temporaryFolder('yaml-ld-out');
    writeFileSync(join(dir, 'readings.yamlld'), '"@context": {"ex": "http://example.org/"}\n"@id": ex:r1\nex:t: 21\n---\n' +
      '"@context": {"ex": "http://example.org/"}\n"@id": ex:r2\nex:t: 35\n');
    writeFileSync(join(dir, 'alert.n3'), '@prefix ex: <http://example.org/>.\n@prefix math: <http://www.w3.org/2000/10/swap/math#>.\n' +
      '{ ?r ex:t ?t. ?t math:greaterThan 30 } => { ?r ex:alert true }.\n');
    const streamed = cli(['--to', 'yaml-ld', '--stream-messages', join(dir, 'alert.n3'), join(dir, 'readings.yamlld')]);
    assert.equal(streamed.code, 0, streamed.stderr);
    assert.deepEqual(parseRdfMessages(streamed.stdout, { format: 'yaml-ld' }).messages.map(({ quads: q }) => q.length), [0, 1]);
  },

  'an HTML page is RDF data from its JSON-LD and YAML-LD scripts, read as written'() {
    const page = '<!doctype html><html><head><base href="http://example.org/">\n' +
      '<!-- <script type="application/ld+yaml">"@id": hidden</script> -->\n' +
      '<script type="application/ld+json" id="first">{"@id": "ann", "http://example.org/parent": {"@id": "bob"}}</script>\n' +
      '<script type="text/javascript">not data</script>\n' +
      '<SCRIPT TYPE="application/ld+yaml; profile=x" id="second">\n    "@id": bob\n    http://example.org/parent: {"@id": cid}\n</SCRIPT>\n' +
      '</head><body></body></html>\n';
    assert.equal(rdfFormat('page.html'), 'html');
    assert.deepEqual(htmlScripts(page).scripts.map(({ kind, id }) => [kind, id]), [['json', 'first'], ['yaml', 'second']]);
    assert.equal(htmlScripts(page).base, 'http://example.org/');
    assert.deepEqual(htmlJsonLd(page).document, { '@id': 'ann', 'http://example.org/parent': { '@id': 'bob' } });
    assert.deepEqual(htmlJsonLd(page, { fragment: 'second' }).document, { '@id': 'bob', 'http://example.org/parent': { '@id': 'cid' } });
    assert.equal(htmlJsonLd(page, { extractAllScripts: true }).document.length, 2);
    assert.deepEqual(parseRdf(page, { format: 'html' }).quads.map((quad) => quad.slice(0, 3).map((term) => write(term)).join(' ')).sort(), [
      "iri('http://example.org/ann') iri('http://example.org/parent') iri('http://example.org/bob')",
      "iri('http://example.org/bob') iri('http://example.org/parent') iri('http://example.org/cid')"]);
    assert.throws(() => htmlJsonLd('<p>no data</p>'), /no JSON-LD or YAML-LD script/);
    assert.throws(() => htmlJsonLd(page, { fragment: 'third' }), /no JSON-LD or YAML-LD script with the id third/);
    // A YAML-LD script holds one document.
    assert.throws(() => htmlJsonLd('<script type="application/ld+yaml">a: 1\n---\nb: 2\n</script>', { extractAllScripts: true }), /stream of 2 documents/);
  },

  'the Extended Profile reads tag directives and tags, which leave values as the Core Schema reads them'() {
    const text = '%TAG !xsd! http://www.w3.org/2001/XMLSchema%23\n---\na: !xsd!integer 123\nb: !xsd!date "2022-08-08"\nc: !!int 7\nd: !local x\n';
    assert.deepEqual(JSON.parse(yamlLdJson(text, { extended: true })), { a: 123, b: '2022-08-08', c: 7, d: 'x' });
    assert.match(failure(text), /no tag directives/);
    assert.throws(() => yamlLdJson('a: !undeclared!x 1\n', { extended: true }), /the tag !undeclared!x is outside the YAML Core Schema/);
  },
};
