import { readFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createPrivateKey, createPublicKey, sign as nodeSign, verify as nodeVerify } from 'node:crypto';
import { assert, cli } from './helpers.js';
import { G, H, ORDER, commit, decodePoint, generateKey, isPublicKey, MAX_INTEGER, proveRange, sign, sumCommitment, verify, verifyRange } from '../src/credential-crypto.js';
import { loadText, credentialRequest } from '../src/index.js';
import { loadInputs } from '../src/formats.js';
import { canonicalJson } from '../src/jsonld.js';
import { runFiles, tutorialRuns } from '../tools/tutorial.js';

const rules = loadText(`
implied_by(eligible(P), [income_below(P, 35000), resident(P, 'belgium')])
implied_by(eligible(P), [income(P, I), lt(I, 35000), resident(P, 'belgium')])
implied_by(eligible(P), [address(P, _), income(P, I), lt(I, 20000)])
query(eligible('ana'))
`);
const keyPair = (seed) => JSON.parse(credentialRequest(loadText(''), { '@type': 'GenerateKey', ...(seed && { seed }) }).output());
const ana = keyPair('ana'), at = '2026-12-21T12:00:00Z';
const issuer = { '@type': 'Issue', issuer: 'tax-office', seed: 'tax office test seed', holderKey: ana.public,
  validFrom: '2026-12-01T00:00:00Z', validUntil: '2027-11-30T23:59:59Z' };
const credential = credentialRequest(loadText(`
fact(income('ana', 18000))
fact(income_below('ana', 35000))
fact(resident('ana', 'belgium'))
fact(address('ana', 'Kerkstraat 1'))
`), issuer).output();
const credentials = [[credential, 'tax-office.json']];
const holder = { '@type': 'Present', neverUse: ['address'], audience: 'desk', nonce: 'test-nonce', seed: 'ana', at };
const present = (neverReveal = []) => JSON.parse(credentialRequest(rules, { ...holder, neverReveal }, credentials).output());
const verifier = (nonce = 'test-nonce', predicates, more = {}, lists = []) => credentialRequest(rules, { '@type': 'Verify', audience: 'desk', nonce, at,
  trust: [{ issuer: issuer.issuer, key: JSON.parse(credential).key, predicates }], ...more }, lists.map((list) => [JSON.stringify(list), 'list.json']));
// A presentation changed by somebody who can sign with the holder's key.
const resigned = ({ signature, ...rest }, secret = ana.secret) => ({ ...rest, signature: sign(secret, canonicalJson(rest)) });
const check = (presentation, v = verifier()) => v.verify(JSON.stringify(presentation));

// The pages of the tutorial about Noor, by name, with what they write.
const noor = () => {
  const runs = tutorialRuns(readFileSync(new URL('../TUTORIAL.md', import.meta.url), 'utf8'));
  return new Map(runs.filter(({ args }) => /^(?:birth|rule)\.md$/.test(args.find((arg) => !arg.startsWith('-') && arg !== 'md' && arg !== 'proof.json'))).flatMap(({ files }) => [...files]));
};

export const tests = {
  'Logic Markdown pages write the documents of the same LS programs, byte for byte'() {
    const files = noor(), statement = (node) => JSON.stringify({ '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program', statements: node });
    const item = (page, name) => new RegExp(`^- ${name}: (.*)$`, 'm').exec(files.get(page))[1], v = (name) => ({ '@id': 'var:' + name });
    files.set('birth.jsonld', statement([{ '@type': 'Fact', then: { call: 'born', args: ['Noor', 2001] } },
      { '@type': 'Issue', issuer: 'town-hall', holderKey: item('birth.md', 'holder key'), validFrom: item('birth.md', 'valid from'), validUntil: item('birth.md', 'valid until'), seed: item('birth.md', 'seed') }]));
    const rule = { '@type': 'BackwardRule', and: [{ call: 'born', args: [v('P'), v('Y')] }, { call: 'gt', args: [{ call: 'sub', args: [2027, v('Y')] }, 18] }], then: { call: 'mayBorrow', args: [v('P'), 'chainsaw'] } };
    const and = [{ call: 'mayBorrow', args: ['Noor', 'chainsaw'] }], common = { and, audience: 'tool library', nonce: item('noor.md', 'nonce'), at: item('noor.md', 'at') };
    files.set('noor.jsonld', statement([rule, { '@type': 'Present', ...common, neverReveal: ['born'], seed: item('noor.md', 'seed') }]));
    assert.equal(runFiles(['birth.jsonld'], files).stdout, runFiles(['birth.md'], files).stdout);
    const presentation = runFiles(['rule.md', 'noor.md', 'birth.json'], files).stdout;
    assert.equal(runFiles(['noor.jsonld', 'birth.json'], files).stdout, presentation);
    assert.doesNotMatch(presentation, /2001/);
    // Either language checks what the other wrote, with the same report.
    const [issuer, key, relation] = item('shed.md', 'trust').split(', ');
    files.set('shed.jsonld', statement([rule, { '@type': 'Verify', ...common, trust: [{ issuer, key, predicates: [relation] }] }]));
    assert.equal(runFiles(['--check-proof', 'proof.json', 'shed.jsonld'], files).stdout, runFiles(['--check-proof', 'proof.json', 'rule.md', 'shed.md'], files).stdout);
  },

  'the decks of the Logic Markdown presentations quote a verifier page that checks them, and hide the amounts'() {
    for (const name of ['private-eligibility', 'private-rent']) {
      const file = (path) => readFileSync(new URL('../examples/' + path, import.meta.url), 'utf8'), proof = file(`output/${name}-md.json`);
      assert.equal(proof, file(`output/${name}.json`));
      const [verifier] = /^## Verification\n[^`]*/m.exec(file(`deck/${name}-md.md`));
      const page = file(name + '-md.md').replace(/^## Presentation\n[^]*$/m, verifier), files = new Map([['proof.json', proof], ['verifier.md', page]]);
      const { code, stdout, stderr } = runFiles(['--check-proof', 'proof.json', '--to', 'md', 'verifier.md'], files);
      assert.equal(code, 0, stderr + stdout);
      assert.match(stdout, /The presentation is \*\*checked\*\*/);
      files.set('proof.json', proof.replace(/"bits": \d+/, '"bits": 53'));
      assert.equal(runFiles(['--check-proof', 'proof.json', '--to', 'md', 'verifier.md'], files).code, 2);
    }
  },

  'a page refuses a forged, reused or revoked presentation'() {
    const files = noor(), proof = files.get('proof.json'), shed = files.get('shed.md');
    const verdict = (changes = {}) => runFiles(['--check-proof', 'proof.json', '--to', 'md', 'rule.md', 'shed.md', ...Object.keys(changes).filter((name) => name === 'revoked.json')], new Map([...files, ...Object.entries(changes)]));
    assert.match(verdict().stdout, /The presentation is \*\*checked\*\*/);
    const refused = (changes, reason) => {
      const { code, stdout } = verdict(changes);
      assert.equal(code, 2);
      assert.match(stdout, /The presentation is \*\*not valid\*\*/);
      assert.match(stdout, reason);
    };
    refused({ 'proof.json': proof.replaceAll('Noor', 'Sam'), 'rule.md': files.get('rule.md').replace('Noor', 'Sam') }, /signature|signed/);
    refused({ 'shed.md': shed.replace(/nonce: .*/, 'nonce: another') }, /answers the nonce/);
    refused({ 'shed.md': shed.replace(/at: .*/, 'at: 2029-01-01T00:00:00Z') }, /not valid at/);
    refused({ 'shed.md': shed + '- revocation list: town-hall\n' }, /a current revocation list of town-hall is needed/);
    const revoke = (credentials) => credentialRequest(loadText(''), { '@type': 'Revoke', issuer: 'town-hall', seed: 'town hall demo seed', validFrom: '2027-01-01T00:00:00Z', validUntil: '2027-12-31T23:59:59Z', credentials }).output();
    refused({ 'shed.md': shed + '- revocation list: town-hall\n', 'revoked.json': revoke([JSON.parse(files.get('birth.json')).id]) }, /revoked the credential/);
    assert.match(verdict({ 'shed.md': shed + '- revocation list: town-hall\n', 'revoked.json': revoke([]) }).stdout, /The revocation list of town-hall does not have its credential/);
  },

  'LS uses the prime-order subgroup of edwards25519, signs and commits'() {
    // The base point encodes as Ed25519's, y = 4/5 with even x.
    assert.equal(G().encode(), '5866666666666666666666666666666666666666666666666666666666666666');
    assert.ok(!decodePoint(H().encode()).equals(G()));
    const key = generateKey('42'.repeat(32)), signature = sign(key.secret, 'claim');
    assert.equal(verify(key.public, 'claim', signature), true);
    assert.equal(verify(key.public, 'other claim', signature), false);
    assert.equal(verify(generateKey('43'.repeat(32)).public, 'claim', signature), false);
    assert.equal(commit(5n, 7n).add(commit(2n, 1n)).equals(commit(7n, 8n)), true);
    // A point outside the curve or the prime-order group is refused.
    assert.throws(() => decodePoint('0200000000000000000000000000000000000000000000000000000000000000'), /not a point|not in the prime-order group/);
    assert.throws(() => decodePoint('0000000000000000000000000000000000000000000000000000000000000080'), /not a point|not in the prime-order group/);
  },

  'LS signatures are the Ed25519 of RFC 8032 and of Node'() {
    // RFC 8032 Section 7.1, tests 1 and 2.
    for (const [secret, publicKey, message, signature] of [
      ['9d61b19deffd5a60ba844af492ec2cc44449c5697b326919703bac031cae7f60', 'd75a980182b10ab7d54bfed3c964073a0ee172f3daa62325af021a68f707511a', '',
        'e5564300c360ac729086e2cc806e828a84877f1eb8e5d974d873e065224901555fb8821590a33bacc61e39701cf9b46bd25bf5f0595bbe24655141438e7a100b'],
      ['4ccd089b28ff96da9db6c346ec114e0f5b8a319f35aba624da8cf6ed4fb8a6fb', '3d4017c3e843895a92b70aa74d1b7ebc9c982ccf2ec4968cc0cd55f12af4660c', 'r',
        '92a009a9f0d4cab8720e820b5f642540a2b27b5416503f8fb3762223ebdb69da085ac1e43e15996e458f3613d0f11d8c387b2eaeb4302aeeb00d291612bb0c00'],
    ]) {
      assert.equal(generateKey(secret).public, publicKey);
      assert.equal(sign(secret, message), signature);
      assert.equal(verify(publicKey, message, signature), true);
    }
    for (let i = 0; i < 10; i++) {
      const key = generateKey(), message = `message ${i} \u00e9`, signature = sign(key.secret, message);
      const secret = createPrivateKey({ key: Buffer.from(`302e020100300506032b657004220420${key.secret}`, 'hex'), format: 'der', type: 'pkcs8' });
      assert.equal(createPublicKey(secret).export({ format: 'der', type: 'spki' }).subarray(-32).toString('hex'), key.public);
      assert.equal(nodeSign(null, Buffer.from(message), secret).toString('hex'), signature);
      assert.equal(nodeVerify(null, Buffer.from(message), createPublicKey(secret), Buffer.from(signature, 'hex')), true);
    }
    // The response scalar has one encoding, and nobody signs under the identity.
    const key = generateKey(), signature = sign(key.secret, 'm'), little = (hex) => BigInt(`0x${hex.match(/../g).reverse().join('')}`);
    const larger = (little(signature.slice(64)) + ORDER).toString(16).padStart(64, '0').match(/../g).reverse().join('');
    assert.equal(verify(key.public, 'm', signature.slice(0, 64) + larger), false);
    const identity = `01${'0'.repeat(62)}`;
    assert.equal(verify(identity, 'm', G().encode() + `01${'0'.repeat(62)}`), false);
    assert.equal(isPublicKey(identity), false);
  },

  'LS range proofs are sound for their statement and context only'() {
    const range = proveRange(13n, 99n, 4, 'ctx');
    assert.equal(verifyRange(range, 'ctx'), true);
    assert.equal(verifyRange(range, 'other'), false);
    assert.equal(verifyRange({ ...range, commitment: commit(13n, 98n).encode() }, 'ctx'), false);
    assert.throws(() => proveRange(16n, 99n, 4, 'ctx'), /not in \[0, 2\^4\)/);
    assert.throws(() => proveRange(-1n, 99n, 4, 'ctx'), /not in \[0, 2\^4\)/);
    // A proof is the same every time: its randomness comes from its secrets.
    assert.deepEqual(proveRange(13n, 99n, 4, 'ctx'), range);
  },

  'LS commits to a sum from the commitments to its terms, wide enough for every value and never for a residue'() {
    const a = commit(100n, 5n).encode(), b = commit(-40n, 7n).encode();
    for (const [terms, constant, value, blinding] of [[[[a, 1n], [b, 2n]], -20n, 0n, 19n], [[[a, -3n]], 400n, 100n, -15n], [[[b, -1n], [a, 1n]], 0n, 140n, -2n]]) {
      const { commitment, bits } = sumCommitment(terms, constant);
      assert.equal(commitment, commit(value, ((blinding % ORDER) + ORDER) % ORDER).encode());
      const most = terms.reduce((sum, [, k]) => sum + (k < 0n ? -k : k) * MAX_INTEGER, constant);
      assert.ok(most < 1n << BigInt(bits) && most >= 1n << BigInt(bits - 1));
      // The least value, seen modulo the order, is no number of these bits.
      assert.ok(ORDER - most - 2n * (constant < 0n ? -constant : constant) >= 1n << BigInt(bits));
    }
    assert.throws(() => sumCommitment([[a, 1n]], -MAX_INTEGER - 1n), /no hidden integers satisfy/);
    assert.throws(() => sumCommitment([[a, 1n << 80n]], 0n), /below 2\^128/);
    assert.throws(() => sumCommitment([[a, 1n]], -(1n << 128n)), /below 2\^128/);
  },

  'LS signs the RFC 8785 credential payload and ignores input member order'() {
    const { issuer, key, id, holder: subject, holderKey, validFrom, validUntil, digests, signature } = JSON.parse(credential);
    const canonical = JSON.stringify({ '@type': 'Credential', digests, holder: subject, holderKey, id, issuer, key, validFrom, validUntil });
    assert.equal(verify(key, canonical, signature), true);
    const reordered = Object.fromEntries(Object.entries(JSON.parse(credential)).reverse());
    const inputs = [[JSON.stringify(reordered), 'credential.json']];
    assert.deepEqual(JSON.parse(credentialRequest(rules, holder, inputs).output()), present());
  },

  'LS presents the proof its policy allows that discloses least'() {
    const open = present();
    assert.equal(open.conclusion, "eligible('ana')");
    assert.equal(open.comparisons.length, 0);
    assert.equal(open.steps[0].rule, 0);
    const hidden = present(['income', 'income_below']);
    assert.equal(hidden.steps[0].rule, 1);
    assert.equal(hidden.comparisons.length, 1);
    assert.ok(!('report' in hidden));
    assert.doesNotMatch(JSON.stringify(hidden), /18000|Kerkstraat|address/);
    assert.throws(() => present(['resident']), /no proof of eligible\('ana'\) is allowed/);
  },

  'a verifier checks an LS presentation without searching, and refuses forgeries'() {
    const presentation = present(['income', 'income_below']);
    const plain = present();
    assert.equal(check(presentation).valid, true);
    assert.match(check(presentation).text, /^% LS presentation: checked\.\n% conclusion: eligible\('ana'\)\n% resting on: tax-office \(income, resident\)/);
    assert.equal(check(plain).valid, true);
    const change = (f) => { const p = structuredClone(presentation); f(p); return p; };
    for (const [forged, reason] of [
      [{ ...presentation, conclusion: "eligible('bob')" }, /conclude eligible\('ana'\), not eligible\('bob'\)/],
      [{ ...presentation, rules: '0'.repeat(64) }, /made under other rules/],
      [{ ...presentation, comparisons: [] }, /need 1 range proofs, and the presentation has 0/],
      [change((p) => { p.comparisons[0].bits = 60; }), /does not show that V1 < 35000/],
      [change((p) => { p.comparisons[0].proofs[0].z0 = p.comparisons[0].proofs[1].z0; }), /does not show/],
      [change((p) => { p.claims[1].form = 'resident(ana, netherlands)'; }), /claim 2 is not one its credential signs/],
      [change((p) => { p.credentials[0].signature = p.credentials[0].signature.replace(/^./, (c) => c === '0' ? '1' : '0'); }), /no valid signature/],
      [change((p) => { p.claims.push(p.claims[0]); }), /a claim of the presentation is not used by its steps/],
      [change((p) => { p.steps[0].rule = 0; }), /does not cite a rule and one reference per condition|does not match/],
      [change((p) => { p.claims[0].openings = [{ position: 1, value: '18000', blinding: '0'.repeat(64) }]; }), /does not open its commitment/],
      [{ ...structuredClone(plain), claims: plain.claims.map((c, i) => i ? c : { ...c, openings: c.openings.map((o) => ({ ...o, value: '30000' })) }) }, /does not open its commitment/],
    ]) {
      // The holder's signature stops any change by somebody else; the other
      // checks stop the holder.
      const other = check(forged);
      assert.equal(other.valid, false, reason.source);
      if (forged.credentials[0].signature === presentation.credentials[0].signature) assert.match(other.text, /did not sign this presentation|made under other rules/);
      const result = check(resigned(forged));
      assert.equal(result.valid, false, reason.source);
      assert.match(result.text, reason);
    }
    assert.match(check(presentation, verifier('another-nonce')).text, /answers the nonce "test-nonce", not "another-nonce"/);
    assert.match(check(presentation, verifier('test-nonce', ['income_below', 'resident'])).text, /tax-office is not trusted for income/);
  },

  'an LS presentation serves its holder, for one audience, nonce and time'() {
    const plain = present(), hidden = present(['income', 'income_below']);
    for (const presentation of [plain, hidden]) {
      // Whoever intercepts a presentation cannot readdress it, revealed claims or not.
      assert.match(check({ ...presentation, nonce: 'new' }, verifier('new')).text, /did not sign/);
      assert.match(check({ ...presentation, audience: 'shop' }, verifier(undefined, undefined, { audience: 'shop' })).text, /did not sign/);
      assert.match(check(presentation, verifier(undefined, undefined, { audience: 'shop' })).text, /is for "desk", not "shop"/);
      // Nor can somebody who has a copy of the credential but another key.
      assert.match(check(resigned(presentation, generateKey().secret)).text, /did not sign/);
      assert.match(check({ ...presentation, signature: undefined }).text, /did not sign/);
      assert.match(check(presentation, verifier(undefined, undefined, { at: '2027-12-01T00:00:00Z' })).text, /not valid at 2027/);
      assert.match(check(presentation, verifier(undefined, undefined, { at: '2026-11-30T23:59:59Z' })).text, /not valid at 2026/);
    }
    // The range proofs carry the same binding on their own.
    assert.match(check(resigned({ ...hidden, nonce: 'new' }), verifier('new')).text, /range proof 1 does not show/);
    assert.throws(() => credentialRequest(rules, { ...holder, seed: 'bob' }, credentials).output(), /bound to another holder key/);
    // A damaged credential is named by what it holds.
    const damaged = (change) => { const document = JSON.parse(credentials[0][0]); change(document); return [[JSON.stringify(document), 'damaged.json'], ...credentials.slice(1)]; };
    assert.throws(() => credentialRequest(rules, holder, damaged((d) => { delete d.issuer; delete d.holderKey; })).output(), /^(?!.*undefined).*(unnamed issuer|issuer)/);
    // A holder key swapped into the credential breaks the issuer's signature.
    const stolen = structuredClone(plain), thief = generateKey();
    stolen.credentials[0].holderKey = thief.public;
    assert.match(check(resigned(stolen, thief.secret)).text, /no valid signature/);
    assert.throws(() => credentialRequest(rules, { ...holder, at: '2028-01-01T00:00:00Z' }, credentials).output(), /1 of the credentials is not valid at 2028/);
  },

  'LS credentials of two holders do not combine in one presentation'() {
    const program = loadText("implied_by(ok(P), [income_below(P, 35000), member(P, 'club')])\nquery(ok('ana'))");
    const bob = generateKey(), club = { ...issuer, issuer: 'club', seed: 'club' };
    const issued = (holderKey) => credentialRequest(loadText("fact(member('ana', 'club'))"), { ...club, holderKey }).output();
    const both = (second) => credentialRequest(program, holder, [...credentials, [second, 'club.json']]).output();
    const own = JSON.parse(both(issued(ana.public))), theirs = JSON.parse(issued(bob.public));
    const trust = [credential, issued(ana.public)].map((text) => { const { issuer: name, key } = JSON.parse(text); return { issuer: name, key }; });
    const city = credentialRequest(program, { '@type': 'Verify', audience: 'desk', nonce: 'test-nonce', at, trust });
    assert.equal(check(own, city).valid, true);
    assert.throws(() => both(JSON.stringify(theirs)), /bound to another holder key/);
    const { claims, ...pub } = theirs, i = own.credentials.findIndex((c) => c.issuer === 'club');
    own.credentials[i] = pub;
    Object.assign(own.claims.find((c) => c.credential === i), { salt: claims[0].salt, form: claims[0].form });
    assert.match(check(resigned(own), city).text, /bound to different holder keys/);
  },

  'LS proves comparisons on sums of hidden integers, and only true ones'() {
    const program = (comparison) => loadText(`implied_by(ok(P), [a(P, X), b(P, Y), c(P, Z), ${comparison}])\nquery(ok('ana'))`);
    const issued = [['one', "fact(a('ana', 100))\nfact(c('ana', 7))"], ['two', "fact(b('ana', -40))"]].map(([name, facts]) =>
      [credentialRequest(loadText(facts), { ...issuer, issuer: name, seed: name }).output(), `${name}.json`]);
    const trust = issued.map(([text]) => { const { issuer: name, key } = JSON.parse(text); return { issuer: name, key }; });
    const run = (comparison, neverReveal = ['a', 'b', 'c']) => {
      const document = credentialRequest(program(comparison), { ...holder, neverUse: [], neverReveal }, issued).output();
      const checked = credentialRequest(program(comparison), { '@type': 'Verify', audience: 'desk', nonce: holder.nonce, at, trust }).verify(document);
      assert.equal(checked.valid, true, checked.text);
      assert.doesNotMatch(document, neverReveal.length === 3 ? /"value"/ : /^$/);
      return checked.text.trimEnd().split('\n%   ').slice(5).join();
    };
    for (const [comparison, learned] of [
      ['ge(add(X, Y), 60)', 'V1 + V2 >= 60'], ['gt(X, Y)', 'V1 - V2 > 0'], ['lt(Y, 0)', 'V2 < 0'], ['ge(Y, -40)', 'V2 >= -40'],
      ['le(neg(X), Y)', 'V1 + V2 >= 0'], ['lt(sub(Y, mul(X, 3)), -339)', 'V1*3'], ['lt(10, sub(X, mul(2, Z)))', 'V1 - 2*V3 > 10'],
      ['le(add(X, 5), add(mul(sub(4, 2), 50), 5))', 'V1 =< 100'], ['ge(sub(X, X), 0)', ''],
    ]) assert.equal(run(comparison), learned === 'V1*3' ? 'V2 - 3*V1 < -339' : learned, comparison);
    assert.equal(run('ge(add(X, Y), 60)', ['b']), 'V1 >= -40');
    // Each false by one, or not a sum.
    for (const comparison of ['ge(add(X, Y), 61)', 'gt(add(X, Y), 60)', 'lt(add(X, Y), 60)', 'le(add(X, Y), 59)', 'lt(sub(Y, mul(X, 3)), -340)', 'lt(mul(X, Y), 0)', 'lt(sub(X, X), 0)']) {
      assert.throws(() => run(comparison), /no proof of ok\('ana'\)/, comparison);
    }
    for (const comparison of ['lt(floordiv(X, 2), 90)', "lt(X, 'b')", 'lt(X, 1.5)']) assert.throws(() => run(comparison), /supports only add, sub, mul and neg/, comparison);
    for (const value of [2n ** 53n, -(2n ** 53n)]) assert.throws(() => credentialRequest(loadText(`fact(a('ana', ${value}))`), issuer).output(), /an issuer signs integers from/);
  },

  'single-use LS credentials share nothing that links two presentations'() {
    const make = (count, seed) => credentialRequest(loadText(''), { '@type': 'GenerateKey', count, ...(seed && { seed }) }).output();
    const keys = JSON.parse(make(3)), { holderKey, ...batch } = { ...issuer, holderKeys: keys.public };
    const issue = (facts, more = {}) => credentialRequest(loadText(facts), { ...batch, ...more }).output();
    const offices = [issue("fact(income('holder', 18000))\nfact(phone('holder', '09'))"), issue("fact(resident('holder', 'belgium'))", { issuer: 'city', seed: 'city' })];
    const program = loadText("implied_by(eligible(P), [income(P, I), lt(I, 35000), resident(P, 'belgium')])\nquery(eligible('holder'))");
    const { seed, ...unseeded } = holder, sent = [], trust = offices.map((text) => { const { issuer: name, key } = JSON.parse(text).credentials[0]; return { issuer: name, key }; });
    const show = (nonce, documents = [JSON.stringify(keys), ...offices, ...sent], more = {}) =>
      credentialRequest(program, { ...unseeded, nonce, neverReveal: ['income'], ...more }, documents.map((text) => [text, 'input.json'])).output();
    for (const nonce of ['n1', 'n2', 'n3']) {
      sent.push(show(nonce));
      assert.equal(credentialRequest(program, { '@type': 'Verify', audience: 'desk', nonce, at, trust }).verify(sent.at(-1)).valid, true);
    }
    assert.deepEqual(sent.map((text) => JSON.parse(text).credentials.map((c) => c.holderKey)), keys.public.map((key) => [key, key]));
    // Every string of 32 hexadecimal digits or more in two presentations: only the issuers' keys and the rules recur.
    const marks = sent.map((text) => new Set(text.match(/[0-9a-f]{32,}/g))), known = new Set([...trust.map(({ key }) => key), JSON.parse(sent[0]).rules]);
    for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) assert.deepEqual(new Set([...marks[i]].filter((mark) => marks[j].has(mark))), new Set([...marks[i]].filter((mark) => known.has(mark))));
    assert.throws(() => show('n4'), /used all 3 keys of the batch/);
    // A key without a current credential is passed over, and a single key serves once as well.
    const late = JSON.parse(offices[0]);
    late.credentials.shift();
    assert.equal(JSON.parse(show('n5', [JSON.stringify(keys), JSON.stringify(late), JSON.stringify({ ...JSON.parse(offices[1]), credentials: JSON.parse(offices[1]).credentials.slice(1) })])).credentials[0].holderKey, keys.public[1]);
    assert.throws(() => credentialRequest(rules, holder, [...credentials, [JSON.stringify(present()), 'sent.json']]).output(), /already used this key/);
    // What would set a batch, or one of its credentials, apart.
    assert.throws(() => issue("fact(income('ana', 1))"), /must call its subject 'holder'/);
    assert.throws(() => issue("fact(income('holder', 1))", { validUntil: '2027-11-30T12:00:00Z' }), /valid for whole days/);
    assert.throws(() => issue("fact(income('holder', 1))", { holderKeys: [keys.public[0], keys.public[0]] }), /different public keys/);
    assert.throws(() => issue("fact(income('holder', 1))", { holderKeys: [] }), /1 to 100/);
    assert.throws(() => issue("fact(income('holder', 1))", { holderKey: keys.public[0] }), /either holderKey or holderKeys/);
    for (const count of [0, 101, 1.5, '2']) assert.throws(() => make(count), /count must be an integer from 1 to 100/);
    const other = JSON.parse(make(1));
    assert.throws(() => show('n6', [JSON.stringify(other), ...offices]), /bound to another holder key/);
    assert.throws(() => show('n6', [JSON.stringify(keys), JSON.stringify(other), ...offices]), /needs one key/);
    assert.throws(() => show('n6', [JSON.stringify({ ...keys, secret: keys.secret.toReversed() }), ...offices]), /does not belong to its secret key/);
    assert.throws(() => show('n6', undefined, { seed: 'x' }), /a KeyBatch document or a seed, not both/);
    // A seed makes the same batch every time.
    assert.equal(make(2, 'demo'), make(2, 'demo'));
  },

  'LS issuers revoke credentials with signed lists that expire'() {
    const { id, key } = JSON.parse(credential), presentation = present();
    const revoke = (ids, more = {}) => JSON.parse(credentialRequest(loadText(''), { '@type': 'Revoke', issuer: issuer.issuer, seed: issuer.seed,
      validFrom: '2026-12-20T00:00:00Z', validUntil: '2026-12-27T00:00:00Z', credentials: ids, ...more }).output());
    const strict = { trust: [{ issuer: issuer.issuer, key, revocation: true }] };
    const against = (lists, more) => check(presentation, verifier(undefined, undefined, more, lists));
    assert.match(against([]).text, /% revocation: not checked for tax-office/);
    assert.match(against([], strict).text, /a current revocation list of tax-office is needed/);
    assert.match(against([revoke([])], strict).text, /% revocation: checked for tax-office/);
    assert.match(against([revoke([id])]).text, new RegExp(`tax-office revoked the credential ${id}`));
    assert.match(against([revoke([id]), revoke([])]).text, /revoked the credential/);
    assert.match(against([{ ...revoke([id]), revoked: [] }]).text, /not signed by a trusted issuer/);
    assert.match(against([revoke([], { seed: 'somebody else' })]).text, /not signed by a trusted issuer/);
    assert.match(against([revoke([], { validUntil: '2026-12-20T01:00:00Z' })]).text, /revocation list of tax-office is not valid at/);
    assert.throws(() => revoke(['x']), /array of credential ids/);
  },

  'LS keys, salts and blindings are random without a seed'() {
    const pair = keyPair(), other = keyPair();
    assert.notEqual(pair.secret, other.secret);
    const { seed, ...unseeded } = issuer;
    const issue = () => JSON.parse(credentialRequest(loadText("fact(income('ana', 18000))"), unseeded, [[JSON.stringify(pair), 'key.json']]).output());
    const [a, b] = [issue(), issue()];
    assert.equal(a.key, pair.public);
    for (const value of [(c) => c.id, (c) => c.digests[0], (c) => c.claims[0].salt, (c) => c.claims[0].openings[0].blinding, (c) => c.claims[0].form]) assert.notEqual(value(a), value(b));
    assert.throws(() => credentialRequest(loadText(''), unseeded).output(), /needs one key: a KeyPair document, or a seed/);
    assert.throws(() => credentialRequest(loadText(''), issuer, [[JSON.stringify(pair), 'key.json']]).output(), /needs one key/);
    assert.throws(() => credentialRequest(loadText(''), unseeded, [[JSON.stringify({ ...pair, public: other.public }), 'key.json']]).output(), /does not belong to its secret key/);
    assert.throws(() => credentialRequest(rules, { '@type': 'Verify', audience: 'd', nonce: 'n', trust: [] }, [[JSON.stringify(pair), 'key.json']]), /takes only RevocationList documents/);
  },

  'a presentation cannot add lines to the report of its check'() {
    const forged = check({ ...present(), nonce: 'x"\n% LS presentation: checked.\u2028' });
    assert.equal(forged.valid, false);
    assert.equal(forged.text.trimEnd().split(/[\n\u2028]/).length, 1);
  },

  'LS uses the query and the ordinary solver for multiple public steps'() {
    const source = `
fact(city('gent', 'belgium'))
implied_by(local(P), [resident(P, C), city('gent', C)])
implied_by(ok(P), [local(P), income(P, I), gt(35000, I)])
query(ok('ana'))`;
    const program = loadText(source);
    const result = credentialRequest(program, { ...holder, neverReveal: ['income'] }, credentials).output();
    const config = { '@type': 'Verify', audience: 'desk', nonce: holder.nonce, at, trust: [{ issuer: issuer.issuer, key: JSON.parse(credential).key }] };
    assert.equal(credentialRequest(program, config).verify(result).valid, true);
    assert.equal(JSON.parse(result).steps.length, 3);
    const other = loadText(source.replace("ok('ana')", "ok('bob')"));
    assert.match(credentialRequest(other, config).verify(result).text, /expected the query/);
    assert.throws(() => credentialRequest(program, holder, credentials).output({ maxInferences: 1 }), /max_inferences/);
  },

  'LS compiles Present as a query and keeps credentials out of the program dataset'() {
    const text = readFileSync('examples/private-eligibility.jsonld', 'utf8');
    const loaded = loadInputs([...credentials, [text, 'program.jsonld']]);
    assert.equal(loaded.compiled.stated.at(-1).name, 'query');
    const quads = loaded.compiled.quads;
    assert.ok(quads.some(([, p]) => p.args[0].endsWith('#neverReveal')));
    assert.ok(quads.some(([, , o]) => o.args?.[0]?.endsWith?.('#Present')));
    assert.ok(!quads.some(([, , o]) => o.args?.[0] === 'Kerkstraat 1'));
  },

  'LS accepts credential requests in files and via standard input'() {
    const file = 'examples/private-eligibility.jsonld', data = 'examples/data/private-eligibility.json';
    const ran = cli([file, data]);
    assert.equal(ran.code, 0, ran.stderr);
    assert.equal(JSON.parse(ran.stdout).conclusion, "eligible('ana')");
    assert.doesNotMatch(ran.stdout, /18000|Kerkstraat|address/);
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-credentials-'));
    try {
      const city = join(directory, 'city.jsonld'), proof = join(directory, 'presentation.json');
      const program = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
      assert.deepEqual(cli(['-', data], program), ran);
      const document = JSON.parse(program);
      const { and, audience, nonce, at: time } = document.statements.pop();
      document.statements.push({ '@type': 'Verify', and, audience, nonce, at: time,
        trust: [{ issuer: 'social-services', key: JSON.parse(ran.stdout).credentials[0].key, predicates: ['income', 'resident'] }] });
      writeFileSync(city, JSON.stringify(document));
      writeFileSync(proof, ran.stdout);
      const checked = cli(['--check-proof', proof, city]);
      assert.equal(checked.code, 0, checked.stderr);
      assert.match(checked.stdout, /% LS presentation: checked\.\n% conclusion: eligible\('ana'\)/);
      writeFileSync(proof, ran.stdout.replace("eligible('ana')", "eligible('bob')"));
      assert.equal(cli(['--check-proof', proof, city]).code, 2);
      assert.match(cli([city]).stderr, /Verify needs --check-proof/);
      assert.match(cli(['--proof', file, data]).stderr, /reasoning and output options do not apply/);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  },

  'LS rejects invalid requests, statements, credentials and policy fields'() {
    const issue = (source) => credentialRequest(loadText(source), issuer).output();
    assert.throws(() => issue("fact(p('a'))\nfact(p('b'))"), /different holder/);
    assert.throws(() => issue('fact(p(X))'), /ground Fact/);
    assert.throws(() => credentialRequest(rules, { '@type': 'user' }), /expected GenerateKey, Issue/);
    assert.throws(() => credentialRequest(rules, { ...holder, neverShow: ['income'] }), /unknown Present field/);
    assert.throws(() => credentialRequest(rules, { '@type': 'Verify', audience: 'desk', nonce: 'n', trust: [{}] }), /public key/);
    assert.throws(() => credentialRequest(loadText('query(ok(X))'), holder), /ground call/);
    assert.throws(() => credentialRequest(loadText("implied_by(ok(X), not(p(X)))\nquery(ok('a'))"), holder), /only logical calls/);
    assert.throws(() => credentialRequest(rules, holder, [['{}', 'data.json']]).output(), /credential/);
    const wrong = JSON.parse(credential);
    wrong.claims[0].claim = "income('ana', 1)";
    assert.throws(() => credentialRequest(rules, holder, [[JSON.stringify(wrong), 'data.json']]).output(), /signed form/);
    const program = { '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program',
      statements: [{ '@type': 'Rule', and: [{ call: 'p' }], then: { call: 'q' } }, { ...holder, and: [{ call: 'q' }] }] };
    assert.throws(() => loadInputs([[JSON.stringify(program), 'program.jsonld']]), /Fact and BackwardRule/);
    const load = (statements) => loadInputs([[JSON.stringify({ ...program, statements }), 'program.jsonld']]);
    const ask = { ...holder, and: [{ call: 'q' }] };
    for (const field of ['audience', 'nonce']) assert.throws(() => load([{ ...ask, [field]: '' }]), new RegExp(`${field} must be a nonempty string`));
    assert.throws(() => load([ask, ask]), /only one/);
    assert.throws(() => load([{ ...ask, neverShow: ['income'] }]), /unknown Present field/);
    assert.throws(() => load([{ ...ask, and: [] }]), /one ground call/);
    assert.throws(() => load([{ ...issuer, and: ask.and }]), /takes no "and"/);
    assert.throws(() => load([{ ...ask, and: [{ call: 'q', args: [{ '@id': 'var:X' }] }] }]), /ground call/);
  },
};
