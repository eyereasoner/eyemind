import { readFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { assert, cli } from './helpers.js';
import { G, H, commit, decodePoint, generateKey, proveComparison, proveRange, sign, verify, verifyComparison, verifyRange } from '../src/veil-crypto.js';
import { loadText, loadVeil } from '../src/index.js';
import { loadInputs } from '../src/formats.js';

const rules = loadText(`
implied_by(eligible(P), [income_below(P, 35000), resident(P, 'belgium')])
implied_by(eligible(P), [income(P, I), lt(I, 35000), resident(P, 'belgium')])
implied_by(eligible(P), [address(P, _), income(P, I), lt(I, 20000)])
query(eligible('ana'))
`);
const issuer = { role: 'issuer', issuer: 'tax-office', seed: 'tax office test seed' };
const credential = loadVeil(loadText(`
fact(income('ana', 18000))
fact(income_below('ana', 35000))
fact(resident('ana', 'belgium'))
fact(address('ana', 'Kerkstraat 1'))
`), issuer).output();
const credentials = [[credential, 'tax-office.json']];
const holder = { role: 'holder', neverUse: ['address'], nonce: 'test-nonce' };
const present = (neverReveal = []) => JSON.parse(loadVeil(rules, { ...holder, neverReveal }, credentials).output());
const verifier = (nonce = 'test-nonce', predicates) => loadVeil(rules, { role: 'verifier', nonce,
  trust: [{ issuer: issuer.issuer, key: JSON.parse(credential).key, predicates }] });
const check = (presentation, v = verifier()) => v.verify(JSON.stringify(presentation));

export const tests = {
  'Veil uses the prime-order subgroup of edwards25519, signs and commits'() {
    // The base point encodes as Ed25519's, y = 4/5 with even x.
    assert.equal(G.encode(), '5866666666666666666666666666666666666666666666666666666666666666');
    assert.ok(!decodePoint(H.encode()).equals(G));
    const key = generateKey(42n), signature = sign(key.secret, 'claim');
    assert.equal(verify(key.public, 'claim', signature), true);
    assert.equal(verify(key.public, 'other claim', signature), false);
    assert.equal(verify(generateKey(43n).public, 'claim', signature), false);
    assert.equal(commit(5n, 7n).add(commit(2n, 1n)).equals(commit(7n, 8n)), true);
    // A point outside the curve or the prime-order group is refused.
    assert.throws(() => decodePoint('0200000000000000000000000000000000000000000000000000000000000000'), /not a point|not in the prime-order group/);
    assert.throws(() => decodePoint('0000000000000000000000000000000000000000000000000000000000000080'), /not a point|not in the prime-order group/);
  },

  'Veil range and comparison proofs are sound for their statement and context only'() {
    const range = proveRange(13n, 99n, 4, 'ctx');
    assert.equal(verifyRange(range, 'ctx'), true);
    assert.equal(verifyRange(range, 'other'), false);
    assert.equal(verifyRange({ ...range, commitment: commit(13n, 98n).encode() }, 'ctx'), false);
    assert.throws(() => proveRange(16n, 99n, 4, 'ctx'), /not in \[0, 2\^4\)/);
    for (const [op, value] of [['lt', 18000n], ['le', 35000n], ['gt', 50000n], ['ge', 35000n]]) {
      const proof = proveComparison(op, value, 5n, 35000n, 'ctx');
      assert.equal(verifyComparison(proof, 'ctx'), true, op);
      assert.equal(verifyComparison({ ...proof, bound: '20000' }, 'ctx'), false, op);
    }
    assert.throws(() => proveComparison('lt', 40000n, 5n, 35000n, 'ctx'), /40000 is not lt 35000/);
    // A proof is the same every time: its randomness comes from its secrets.
    assert.deepEqual(proveComparison('lt', 18000n, 5n, 35000n, 'ctx'), proveComparison('lt', 18000n, 5n, 35000n, 'ctx'));
  },

  'LS Veil signs the RFC 8785 credential payload and ignores input member order'() {
    const { issuer, key, holder, digests, signature } = JSON.parse(credential);
    const canonical = JSON.stringify({ '@type': 'VeilCredential', digests, holder, issuer, key });
    assert.equal(verify(key, canonical, signature), true);
    const reordered = Object.fromEntries(Object.entries(JSON.parse(credential)).reverse());
    const inputs = [[JSON.stringify(reordered), 'credential.json']];
    assert.deepEqual(JSON.parse(loadVeil(rules, { role: 'holder', neverUse: ['address'], nonce: 'test-nonce' }, inputs).output()), present());
  },

  'Veil presents the proof its policy allows that discloses least'() {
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

  'a verifier checks a Veil presentation without searching, and refuses forgeries'() {
    const presentation = present(['income', 'income_below']);
    const plain = present();
    assert.equal(check(presentation).valid, true);
    assert.match(check(presentation).text, /^% Veil presentation: checked\.\n% conclusion: eligible\('ana'\)\n% resting on: tax-office \(income, resident\)/);
    assert.equal(check(plain).valid, true);
    const change = (f) => { const p = structuredClone(presentation); f(p); return p; };
    for (const [forged, reason] of [
      [{ ...presentation, conclusion: "eligible('bob')" }, /conclude eligible\('ana'\), not eligible\('bob'\)/],
      [{ ...presentation, rules: '0'.repeat(64) }, /made under other rules/],
      [{ ...presentation, comparisons: [] }, /need 1 range proofs, and the presentation has 0/],
      [change((p) => { p.comparisons[0].bound = '99999'; }), /does not show that a hidden value is < 35000/],
      [change((p) => { p.comparisons[0].value.proofs[0].z0 = p.comparisons[0].value.proofs[1].z0; }), /does not show/],
      [change((p) => { p.claims[1].form = 'resident(ana, netherlands)'; }), /claim 2 is not one its credential signs/],
      [change((p) => { p.credentials[0].signature.s = p.credentials[0].signature.s.replace(/^./, (c) => c === '0' ? '1' : '0'); }), /no valid signature/],
      [change((p) => { p.claims.push(p.claims[0]); }), /a claim of the presentation is not used by its steps/],
      [change((p) => { p.steps[0].rule = 0; }), /does not cite a rule and one reference per condition|does not match/],
      [change((p) => { p.claims[0].openings = [{ position: 1, value: '18000', blinding: '0'.repeat(64) }]; }), /does not open its commitment/],
      [{ ...structuredClone(plain), claims: plain.claims.map((c, i) => i ? c : { ...c, openings: c.openings.map((o) => ({ ...o, value: '30000' })) }) }, /does not open its commitment/],
    ]) {
      const result = check(forged);
      assert.equal(result.valid, false, reason.source);
      assert.match(result.text, reason);
    }
    assert.match(check(presentation, verifier('another-nonce')).text, /answers the nonce "test-nonce", not "another-nonce"/);
    assert.match(check(presentation, verifier('test-nonce', ['income_below', 'resident'])).text, /tax-office is not trusted for income/);
  },

  'Veil uses the LS query and the ordinary LS solver for multiple public steps'() {
    const source = `
fact(city('gent', 'belgium'))
implied_by(local(P), [resident(P, C), city('gent', C)])
implied_by(ok(P), [local(P), income(P, I), gt(35000, I)])
query(ok('ana'))`;
    const program = loadText(source);
    const result = loadVeil(program, { ...holder, neverReveal: ['income'] }, credentials).output();
    const config = { role: 'verifier', nonce: holder.nonce, trust: [{ issuer: issuer.issuer, key: JSON.parse(credential).key }] };
    assert.equal(loadVeil(program, config).verify(result).valid, true);
    assert.equal(JSON.parse(result).steps.length, 3);
    const other = loadText(source.replace("ok('ana')", "ok('bob')"));
    assert.match(loadVeil(other, config).verify(result).text, /expected the query/);
    assert.throws(() => loadVeil(program, holder, credentials).output({ maxInferences: 1 }), /max_inferences/);
  },

  'Veil programs use LS JSON-LD both in files and via standard input'() {
    const file = 'examples/eligibility-veil.jsonld', data = 'examples/data/eligibility-veil.json';
    const ran = cli([file, data]);
    assert.equal(ran.code, 0, ran.stderr);
    assert.equal(JSON.parse(ran.stdout).conclusion, "eligible('ana')");
    assert.doesNotMatch(ran.stdout, /18000|Kerkstraat|address/);
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-veil-'));
    try {
      const city = join(directory, 'city.jsonld'), proof = join(directory, 'presentation.json');
      const program = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
      assert.deepEqual(cli(['-', data], program), ran);
      const document = JSON.parse(program);
      document.veil = { role: 'verifier', nonce: document.veil.nonce,
        trust: [{ issuer: 'social-services', key: JSON.parse(ran.stdout).credentials[0].key, predicates: ['income', 'resident'] }] };
      writeFileSync(city, JSON.stringify(document));
      writeFileSync(proof, ran.stdout);
      const checked = cli(['--check-proof', proof, city]);
      assert.equal(checked.code, 0, checked.stderr);
      assert.match(checked.stdout, /% Veil presentation: checked\.\n% conclusion: eligible\('ana'\)/);
      writeFileSync(proof, ran.stdout.replace("eligible('ana')", "eligible('bob')"));
      assert.equal(cli(['--check-proof', proof, city]).code, 2);
      assert.match(cli([city]).stderr, /a verifier needs --check-proof/);
      assert.match(cli(['--proof', file, data]).stderr, /reasoning and output options do not apply/);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  },

  'Veil rejects invalid LS roles, statements, credentials and policy fields'() {
    const issue = (source) => loadVeil(loadText(source), issuer).output();
    assert.throws(() => issue("fact(p('a'))\nfact(p('b'))"), /different holder/);
    assert.throws(() => issue('fact(p(X))'), /ground Fact/);
    assert.throws(() => loadVeil(rules, { role: 'user' }), /veil.role/);
    assert.throws(() => loadVeil(rules, { ...holder, neverShow: ['income'] }), /unknown holder field/);
    assert.throws(() => loadVeil(rules, { role: 'verifier', trust: [{}] }), /public key/);
    assert.throws(() => loadVeil(loadText('query(ok(X))'), holder), /ground call/);
    assert.throws(() => loadVeil(loadText("implied_by(ok(X), not(p(X)))\nquery(ok('a'))"), holder), /only logical calls/);
    assert.throws(() => loadVeil(rules, holder, [['{}', 'data.json']]).output(), /credential/);
    const wrong = JSON.parse(credential);
    wrong.claims[0].claim = "income('ana', 1)";
    assert.throws(() => loadVeil(rules, holder, [[JSON.stringify(wrong), 'data.json']]).output(), /signed form/);
    const program = { '@context': 'https://eyereasoner.github.io/eyemind/logic-script.jsonld', '@type': 'Program', veil: holder,
      statements: [{ '@type': 'Rule', and: [{ call: 'p' }], then: { call: 'q' } }] };
    assert.throws(() => loadInputs([[JSON.stringify(program), 'program.jsonld']]), /Fact, BackwardRule and Query/);
  },
};
