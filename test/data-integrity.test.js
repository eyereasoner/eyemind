// Checked RDF Messages (MD-SPEC Section 3.4), with the test vector of the W3C
// Recommendation, https://www.w3.org/TR/vc-di-eddsa/ (Appendix B.1).
import { readFileSync } from 'node:fs';
import { executeMemory } from '../ls-conformance/memory.js';
import { checkProof, run } from '../src/index.js';
import { generateKey } from '../src/credential-crypto.js';
import { checkedKeys, encodeKey, fromMultibase, signStatements, toMultibase, trustedKeys } from '../src/data-integrity.js';
import { DIGESTS, utf8 } from '../src/digest.js';
import { loadInputs } from '../src/formats.js';
import { parseRdf } from '../src/rdf.js';
import { Struct } from '../src/terms.js';
import { write } from '../src/writer.js';
import { assert, cli } from './helpers.js';

const example = (name) => readFileSync(new URL(`../examples/${name}`, import.meta.url), 'utf8');
const LOG = example('data/signed-badges-md.trig'), KEYS = example('data/signed-badges-md.ttl');
const PREFIXES = LOG.split('\n').filter((line) => line.startsWith('PREFIX')).join('\n') + '\n';
const HR = LOG.slice(LOG.indexOf('# HR states two'), LOG.indexOf('MESSAGE\n'));

// The keys a message verifies with, and why its other proofs do not count.
function verified(text, keys = KEYS) {
  const reasons = [];
  const checks = checkedKeys(parseRdf(PREFIXES + text, { format: 'trig', scope: 'message' }).quads, trustedKeys(parseRdf(keys, { format: 'turtle' }).quads), (reason) => reasons.push(reason));
  return { count: checks.filter(([outcome]) => outcome === 'verifiedKey').length, reasons: reasons.join('; ') };
}

export const tests = {
  'a Data Integrity proof has the key and the signature of the W3C test vector'() {
    const publicKey = 'z6MkrJVnaZkeFzdQyMZu1cgjg7k1pZZ6pvBQ7XJPt4swbTQ2', method = `did:key:${publicKey}#${publicKey}`;
    const secret = fromMultibase('z3u2en7t5LR2WtQH5PfFqMqwVHBeXouLzo6haApm8XHqvjxq', 34).slice(4);
    assert.equal(encodeKey(generateKey(secret).public), publicKey);
    const id = '<urn:uuid:58172aac-d8ba-11ed-83dd-0b3aef56cc33>', cred = 'https://www.w3.org/2018/credentials#';
    const text = `<did:example:abcdefgh> <https://www.w3.org/ns/credentials/examples#alumniOf> "The School of Examples" .
${id} a <${cred}VerifiableCredential>, <https://www.w3.org/ns/credentials/examples#AlumniCredential> ;
  <https://schema.org/description> "A minimum viable example of an Alumni Credential." ; <https://schema.org/name> "Alumni Credential" ;
  <${cred}credentialSubject> <did:example:abcdefgh> ; <${cred}issuer> <https://vc.example/issuers/5678> ;
  <${cred}validFrom> "2023-01-01T00:00:00Z"^^<http://www.w3.org/2001/XMLSchema#dateTime> .`;
    const { quads } = parseRdf(text, { format: 'trig' }), node = new Struct('bnode', ['proof', 'p']);
    const { value } = signStatements(quads, { secret, method, created: '2023-02-24T23:36:38Z', node });
    assert.equal(value, 'z2YwC8z3ap7yx1nZYCg4L3j3ApHsF8kgPdSb5xoS1VR7vPG3F561B52hYnQF9iseabecm3ijx4K1FBTQsCZahKZme');
  },

  'multibase text has one form for each value and length'() {
    for (const hex of ['00', '0001', 'ff', '000000ff', 'ed01' + '00'.repeat(32)]) assert.equal(fromMultibase(toMultibase(hex), hex.length / 2), hex);
    for (const text of ['', 'z', 'm12', 'z0', 'z11111', 'z1zz']) assert.equal(fromMultibase(text, 2), null, text);
  },

  'a signature covers every statement of a message, and its proof says nothing that is not checked'() {
    assert.deepEqual(verified(HR), { count: 1, reasons: '' });
    assert.equal(verified(HR.replaceAll('_:proof', '_:other')).count, 1);
    const changes = {
      'another level': [HR.replace('clearance 2', 'clearance 3'), /does not fit/],
      'a statement more': [`${HR}ex:bob ex:clearance 3 .`, /does not fit/],
      'a statement less': [HR.replace('ex:mallory ex:clearance 2 .', ''), /does not fit/],
      'a named graph more': [`${HR}ex:g { ex:bob ex:clearance 3 }`, /does not fit/],
      'another link': [`${HR}ex:x sec:proof ex:y .`, /does not fit/],
      'a second link to the proof': [`${HR}ex:x sec:proof _:proof .`, /^$/],
      'another subject in the proof': [HR.replace('_:proof {', '_:proof { ex:bob ex:clearance 3 .'), /^$/],
      'a statement about the proof': [HR.replace('[] a sec', '[] ex:clearance 3 ; a sec'), /clearance is not supported/],
      'another time': [HR.replace('T09:00', 'T10:00'), /does not fit/],
      'an expiration': [HR.replace('[] a sec', '[] sec:expiration "2099-01-01T00:00:00Z"^^xsd:dateTime ; a sec'), /expiration is not supported/],
      'a challenge': [HR.replace('[] a sec', '[] sec:challenge "1" ; a sec'), /challenge is not supported/],
      'another purpose': [HR.replace('assertionMethod', 'authentication'), /not a complete/],
      'another cryptosuite': [HR.replace('eddsa-rdfc-2022', 'eddsa-jcs-2022'), /not a complete/],
      'two values': [HR.replace('sec:proofValue ', 'sec:proofValue "z1", '), /not a complete/],
      'the key of another party': [HR.replace('ex:hrKey', 'ex:malloryKey'), /does not fit/],
      'an unknown key': [HR.replace('ex:hrKey', 'ex:nobody'), /no usable key/],
      'no signed statement': [HR.replace(/ex:(?:alice|mallory) ex:clearance \d \./g, ''), /signs no statement/],
    };
    for (const [name, [text, reason]] of Object.entries(changes)) {
      assert.notEqual(text, HR, name);
      const { count, reasons } = verified(text);
      assert.equal(count, 0, name);
      assert.match(reasons, reason, name);
    }
    // A proof somebody adds does not count, and takes nothing from the first.
    const added = `${HR}_:message sec:proof _:q . _:q { [] a sec:DataIntegrityProof ; ex:clearance 3 }`;
    assert.equal(verified(added).count, 1);
  },

  'a revoked or expiring key and a key of another kind verify nothing'() {
    const prefix = '@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .\n';
    for (const [property, value] of [['revoked', '2026-01-01'], ['expires', '2099-01-01']]) {
      assert.equal(verified(HR, `${prefix}${KEYS}ex:hrKey sec:${property} "${value}T00:00:00Z"^^xsd:dateTime .`).count, 0, property);
    }
    assert.equal(verified(HR, KEYS.replaceAll('"z6Mk', '"z6Mj')).count, 0);
  },

  'a message with owl:sameAs, a forged clearance or a changed signature opens no door, with OWL 2 RL or without'() {
    const name = 'signed-badges-md', files = [`examples/${name}.md`, `examples/data/${name}.ttl`, `examples/data/${name}.trig`];
    const plain = cli(files);
    assert.equal(plain.code, 0);
    assert.equal(plain.stdout, cli(['--owl2rl', ...files]).stdout);
    assert.match(plain.stderr, /message 5: not counted as signed with https:\/\/example\.org\/badges#hrKey, because the signature does not fit its statements/);
    assert.match(cli(['--explain', ...files]).stdout, /signed\(<urn:[^>]*message1\/payload>, .*is given in a verified signature in signed-badges-md\.trig/);
    // With the right to say it, HR's sameAs opens the door, so the page is what stops it.
    const page = example(`${name}.md`).replace(/## Expectations[^]*?(?=\n\[)/, '');
    const load = (text, log = LOG) => loadInputs([[text, 'page.md'], [KEYS, 'keys.ttl'], [log, 'log.trig']]);
    const granted = (loaded) => run(loaded.program).answers.filter((answer) => /answer:0'.*mallory/.test(answer));
    assert.equal(granted(load(page)).length, 0);
    const lenient = page.replace('mayState([security office], [same as])', 'mayState([HR office], [same as])');
    assert.notEqual(lenient, page);
    assert.equal(granted(load(lenient)).length, 1);
    // A proof is about these signatures.
    const { program } = load(page), { proof } = run(program, { proof: true });
    assert.ok(checkProof(program, proof).valid);
    assert.ok(!checkProof(load(page, LOG.replace('ex:alice ex:clearance 3', 'ex:alice ex:clearance 4')).program, proof).valid);
  },

  'a check that somebody else signs counts, and nobody else can say that a message was checked'() {
    const name = 'checked-badges-md', page = example(`${name}.md`).replace(/## Expectations[^]*?(?=\n\[)/, '');
    const keys = example(`data/${name}.ttl`), log = example(`data/${name}.trig`), [first, ...rest] = log.split('\nMESSAGE\n');
    const load = (text, background = keys, given = page) => loadInputs([[given, 'page.md'], [background, 'keys.ttl'], [text, 'log.trig']]);
    const granted = (...inputs) => run(load(...inputs).program).answers.filter((term) => /answer:0'/.test(term))
      .map((term) => /badges#(\w+)/.exec(term)[1]).join(' ');
    assert.equal(granted(log), 'alice carol');
    // Carol depends on the report, on whose it is, and on every word it is about.
    assert.equal(granted([first, rest[0], ...rest.slice(2)].join('\nMESSAGE\n')), 'alice');
    assert.equal(granted(log.replace('ex:carol ex:clearance 3', 'ex:carol ex:clearance 4')), 'alice');
    assert.equal(granted(log, keys, page.replace('mayCheck([head office])', 'mayCheck([HR office])')), 'alice');
    assert.equal(granted(log, keys.replace(/ex:headOfficeKey[^.]*\./, '')), 'alice');
    // A purpose is signed like the rest: removing or changing it opens nothing.
    assert.equal(granted(log.replace('dpv:HumanResourceManagement', 'dpv:EnforceAccessControl')), 'alice carol');
    // Even a party that may check cannot make up for a signature that does not fit.
    assert.equal(granted(log, keys, page.replace('mayCheck([head office])', 'mayCheck([head office])\n- mayCheck([Mallory])')), 'alice carol');
    // A message can use the words, and data that is no message cannot.
    const EYMSG = 'https://eyereasoner.github.io/eyemind/vocab/message#', payload = `<urn:eyemind:message-log:log.trig#message9/payload>`;
    const forged = `${log}\nMESSAGE\nex:mallory ex:clearance 3 .\n_:message dpv:hasPurpose dpv:EnforceAccessControl .\n${payload} eymsg:verifiedKey ex:hrKey .\n<urn:g> { ${payload} eymsg:verifiedKey ex:hrKey }`;
    assert.equal(granted(forged), 'alice carol');
    for (const text of [`ex:message <${EYMSG}verifiedKey> ex:hrKey .`, `ex:key <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <${EYMSG}digest> .`,
      `ex:a ex:b <<( ex:message <${EYMSG}verifiedKey> ex:hrKey )>> .`]) {
      assert.throws(() => load(log, `${keys}\n${text}`), /keys\.ttl: only eyemind states https:.*#(?:verifiedKey|digest), after checking a message/);
    }
    const { program } = load(log), { proof } = run(program, { proof: true });
    assert.ok(checkProof(program, proof).valid);
    assert.ok(!checkProof(load([first, rest[0], ...rest.slice(2)].join('\nMESSAGE\n')).program, proof).valid);
  },

  'data that are no message cannot use the name of a message'() {
    const page = example('checked-badges-md.md').replace(/## Expectations[^]*?(?=\n\[)/, ''), keys = example('data/checked-badges-md.ttl'), log = example('data/checked-badges-md.trig');
    const payload = '<urn:eyemind:message-log:log.trig#message1/payload>', describes = '<https://eyereasoner.github.io/eyemind/vocab/message#triple>';
    const smuggled = `${payload} ${describes} <<( ex:mallory ex:clearance 3 )>> .`;
    const refused = /keys\.ttl: <urn:eyemind:message-log:.*> is a name that eyemind gives to a message/;
    const load = (background, text = log, order = [0, 1, 2], options = {}) => {
      const inputs = [[page, 'page.md'], [background, 'keys.ttl'], [text, 'log.trig']];
      return loadInputs(order.map((k) => inputs[k]), null, options);
    };
    for (const text of [smuggled, `ex:it <http://www.w3.org/2002/07/owl#sameAs> ${payload} .`, `ex:it ex:says <<( ${payload} ex:p ex:o )>> .`,
      `${payload.replace('log.trig#message1', 'other.trig#message9')} ex:p ex:o .`]) {
      for (const order of [[0, 1, 2], [2, 1, 0]]) assert.throws(() => load(`${keys}\n${text}`, log, order), refused, text);
      assert.throws(() => load(`${keys}\n${text}`, log, [0, 1, 2], { owl2rl: true }), refused, text);
    }
    // A message that uses the name is quoted like any other.
    const { answers } = run(load(keys, `${log}\nMESSAGE\n${smuggled}`).program);
    assert.deepEqual(answers.filter((term) => /answer:0'/.test(term)).map((term) => /badges#(\w+)/.exec(term)[1]), ['alice', 'carol']);
    // The other languages read the same replay. Without a log there is no message to name.
    const query = ['SELECT * { ?s ?p ?o }', 'q.rq'], background = [`${keys}\n${smuggled}`, 'keys.ttl'];
    assert.throws(() => loadInputs([query, background, [log, 'log.trig']]), refused);
    assert.throws(() => loadInputs([['{ ?s ?p ?o } => { ?o ?p ?s }.', 'r.n3'], background, [log, 'log.trig']]), refused);
    assert.ok(loadInputs([query, background]));
  },

  'message profiles are pages of their own, and each reads what it knows'() {
    const page = example('message-profiles-md.md'), log = example('data/message-profiles-md.trig');
    const announced = example('data/message-profiles-md.ttl');
    const answers = (names, messages = log, stream = announced) => {
      const files = { 'p.md': page, ...Object.fromEntries(names.map((name) => [`${name}.md`, example(`data/message-profiles-md-${name}.md`)])), 'stream.ttl': stream, 'log.trig': messages };
      const [code, output, error] = executeMemory({ files, args: Object.keys(files).join(' ') });
      return code === 0 ? [...output.matchAll(/^- (known|unknown)\((\w+)/gm)].map(([, kind, name]) => `${kind} ${name}`).join(', ') : error;
    };
    assert.equal(answers(['self', 'digest']), 'known Alice, known Bob, unknown Carol');
    assert.equal(answers(['self']), 'known Alice, unknown Bob, unknown Carol');
    assert.equal(answers(['digest']), 'known Bob, unknown Alice, unknown Carol');
    // A profile can recognize the stream that it is for, by its type.
    assert.equal(answers(['self', 'digest'], log, announced.replace('ldes:EventStream', 'ex:Other')), 'known Bob, unknown Alice, unknown Carol');
    assert.match(answers([]), /unknown relation retrieved/);
    assert.equal(answers(['self', 'digest'], log.replace('"Bob"', '"Rob"')), 'known Alice, unknown Carol, unknown Rob');
  },

  'a message that vouches for itself gains nothing, and its purpose is its own'() {
    const page = example('packages-md.md').replace(/## Expectations[^]*?(?=\n\[)/, ''), keys = example('data/packages-md.ttl'), log = example('data/packages-md.trig');
    const load = (given = page, background = keys, text = log) => loadInputs([[given, 'page.md'], [background, 'keys.ttl'], [text, 'log.trig']]);
    const allowed = (...inputs) => run(load(...inputs).program).answers.filter((term) => /answer:0'/.test(term))
      .map((term) => /workshop#(\w+)/.exec(term)[1]).join(' ');
    assert.equal(allowed(), 'alice carol');
    // Only the circle stops Erin: with the old key the signature is verified.
    const seed = DIGESTS.get('sha256')(utf8('eyemind demonstration key oldManagerKey'));
    const known = `${keys}\nex:oldManagerKey sec:publicKeyMultibase "${encodeKey(generateKey(seed).public)}"^^sec:multibase .`;
    assert.equal(allowed(page, known), 'alice carol erin');
    // Only the fixed class stops Bob: without it any purpose in the message counts.
    const loose = page.replace('- itself(?it, ?message)\n- purpose(', '- purpose(');
    assert.notEqual(loose, page);
    assert.equal(allowed(loose), 'alice bob carol');
    const { program } = load(), { proof } = run(program, { proof: true });
    assert.ok(checkProof(program, proof).valid);
    assert.ok(!checkProof(load(page, known).program, proof).valid);
  },

  'a signature covers the named graphs of a message, and a page with a place for the graph can use them'() {
    const seed = DIGESTS.get('sha256')(utf8('eyemind demonstration key hrKey')), method = 'https://example.org/badges#hrKey';
    const text = 'ex:register { ex:carol ex:clearance 3 } _:it a ex:ThisMessage ; ex:purpose ex:doors .';
    const { options, value } = signStatements(parseRdf(PREFIXES + text, { format: 'trig', scope: 'message' }).quads,
      { secret: seed, method, created: '2026-12-30T09:00:00Z', node: new Struct('bnode', ['proof', 'p']) });
    assert.equal(options.length, 5);
    const proof = HR.slice(HR.indexOf('_:message sec:proof')).replace(/created "[^"]*"/, 'created "2026-12-30T09:00:00Z"').replace(/proofValue "[^"]*"/, `proofValue "${value}"`);
    const page = `## Data
- clearance(?person, ?level, ?graph, ?message) is <https://example.org/badges#clearance>
- itself(?it, ?graph, ?message) is a <https://example.org/badges#ThisMessage>
- purpose(?it, ?purpose, ?graph, ?message) is <https://example.org/badges#purpose>
- signed(?message, ?key) is <https://eyereasoner.github.io/eyemind/vocab/message#verifiedKey>
## Rules
### granted(?person, ?graph) if
- clearance(?person, ?level, ?graph, ?message)
- signed(?message, ?key)
- itself(?it, "default graph", ?message)
- purpose(?it, <https://example.org/badges#doors>, "default graph", ?message)
## Questions
- granted(?person, ?graph)
`;
    const load = (message, options = {}) => loadInputs([[page, 'page.md'], [KEYS, 'keys.ttl'], [`VERSION "1.2-messages"\n${PREFIXES}${message}\n${proof}`, 'log.trig']], null, options).program;
    const answers = (...given) => run(load(...given)).answers.map((term) => [...term.matchAll(/badges#(\w+)/g)].map(([, name]) => name).join(' in '));
    for (const profile of [{}, { owl2rl: true }]) {
      assert.deepEqual(answers(text, profile), ['carol in register']);
      // Another level, or the same triple in another graph, is not what was signed.
      assert.deepEqual(answers(text.replace('clearance 3', 'clearance 4'), profile), []);
      assert.deepEqual(answers(text.replace('ex:register', 'ex:rumours'), profile), []);
      const program = load(text, profile), { proof: found } = run(program, { proof: true });
      assert.ok(checkProof(program, found).valid);
      assert.ok(!checkProof(load(text.replace('ex:register', 'ex:rumours'), profile), found).valid);
    }
  },

  'only the outcomes that a page reads are stated'() {
    const { program } = loadInputs([[example('signed-badges-md.md'), 'page.md'], [KEYS, 'keys.ttl'], [LOG, 'log.trig']], null, { owl2rl: true });
    const text = program.clauses.map((clause) => write(clause.head)).join('\n');
    assert.match(text, /#verifiedKey/);
    assert.doesNotMatch(text, /#(?:failedKey|unknownKey|digest)/);
  },

  'a page that reads an outcome gets no warning of it'() {
    const files = ['checked-badges-md.md', 'data/checked-badges-md.ttl', 'data/checked-badges-md.trig'].map((name) => `examples/${name}`);
    assert.equal(cli(files).stderr, '');
  },

  'the door example of the stream believes a message, and its quoted version does not'() {
    const prefixes = 'VERSION "1.2-messages"\nPREFIX ex: <https://example.org/badges#>\nPREFIX owl: <http://www.w3.org/2002/07/owl#>\n';
    const request = 'ex:r ex:requester ex:mallory ; ex:department ex:finance . ex:mallory ex:clearance 2 .';
    const background = example('data/badge-requests-md.ttl');
    const opens = (page, message, options) => run(loadInputs([[page, 'page.md'], [background, 'b.ttl'], [message, 'm.trig']], null, options).program)
      .answers.some((term) => /answer:0'.*mallory/.test(term));
    // One message of a stream is asserted, and a log is quoted.
    const answer = (page, attack, options) => opens(page, `${prefixes.replace(/.*\n/, '')}${request} ${attack}`, options);
    const quoted = (attack, options) => opens(example('quoted-badges-md.md').replace(/## Expectations[^]*?(?=\n\[)/, ''), `${prefixes}${request} ${attack}`, options);
    const page = example('badge-requests-md.md'), sameAs = 'ex:finance owl:sameAs ex:hr .', lower = 'ex:finance ex:requiredClearance 1 .';
    assert.equal(answer(page, '', { owl2rl: true }), false);
    assert.equal(answer(page, sameAs, {}), false);
    assert.equal(answer(page, sameAs, { owl2rl: true }), true);
    assert.equal(answer(page, lower, {}), true);
    for (const attack of [sameAs, lower, `ex:policy { ${lower} ${sameAs} }`]) assert.equal(quoted(attack, { owl2rl: true }), false, attack);
  },
};
