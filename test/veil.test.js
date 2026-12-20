import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { assert, cli } from './helpers.js';
import { G, H, commit, decodePoint, generateKey, proveComparison, proveRange, sign, verify, verifyComparison, verifyRange } from '../src/veil-crypto.js';
import { loadVeil } from '../src/veil.js';

const rules = `rules:
    eligible(P) :- income_below(P, 35000), resident(P, belgium).
    eligible(P) :- income(P, I), I < 35000, resident(P, belgium).
    eligible(P) :- address(P, _), income(P, I), I < 20000.
`;
const issuer = `issuer: tax-office
key: "tax office test seed"
claims:
    income(ana, 18000).
    income_below(ana, 35000).
    resident(ana, belgium).
    address(ana, "Kerkstraat 1").
`;
const holder = (policy) => `${rules}credentials: tax-office.json
policy:
${policy}
disclose: eligible(ana).
nonce: "test-nonce"
`;
const credential = loadVeil(issuer, 'tax-office.veil').output();
const credentials = new Map([['tax-office.json', credential]]);
const present = (policy) => JSON.parse(loadVeil(holder(policy), 'ana.veil', null, credentials).output());
const verifier = (nonce = 'test-nonce', predicates = '') => loadVeil(`${rules}trust:
    tax-office ${JSON.parse(credential).key}${predicates}
nonce: "${nonce}"
`, 'city.veil');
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

  'Veil presents the proof its policy allows that discloses least'() {
    const open = present('    never use address.');
    assert.equal(open.conclusion, 'eligible(ana)');
    assert.equal(open.comparisons.length, 0);
    assert.match(open.report.join('\n'), /proof 3: not allowed; it uses address\(ana, "Kerkstraat 1"\), and the policy never uses address\n% presenting proof 1/);
    // Hiding the income band leaves only the proof over the hidden income.
    const hidden = present('    never reveal income, income_below.\n    never use address.');
    assert.match(hidden.report.join('\n'), /proof 1: not allowed; with income_below hidden, step 1: condition 1 does not match what it cites/);
    assert.match(hidden.report.join('\n'), /presenting proof 2; a verifier learns:\n%   eligible\(ana\)\n%   income\(ana, V1\), from tax-office\n%   resident\(ana, belgium\), from tax-office\n%   V1 < 35000$/);
    assert.equal(hidden.comparisons.length, 1);
    assert.ok(!JSON.stringify(hidden).includes('18000'));
    // A claim without an integer cannot be hidden, and no allowed proof is an error.
    assert.throws(() => present('    never reveal resident.\n    never use address.'), /no proof of eligible\(ana\) is allowed by the policy[\s\S]*has no integer to hide/);
  },

  'a verifier checks a Veil presentation without searching, and refuses forgeries'() {
    const presentation = present('    never reveal income, income_below.\n    never use address.');
    const plain = present('    never use address.');
    assert.equal(check(presentation).valid, true);
    assert.match(check(presentation).text, /^% Veil presentation: checked\.\n% conclusion: eligible\(ana\)\n% resting on: tax-office \(income, resident\)/);
    assert.equal(check(plain).valid, true);
    const change = (f) => { const p = structuredClone(presentation); f(p); return p; };
    for (const [forged, reason] of [
      [{ ...presentation, conclusion: 'eligible(bob)' }, /conclude eligible\(ana\), not eligible\(bob\)/],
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
    assert.match(check(presentation, verifier('test-nonce', ' for income_below, resident')).text, /tax-office is not trusted for income/);
  },

  'Veil documents run on the command line, and the example presents and checks'() {
    const ran = cli(['examples/eligibility-veil.veil', 'examples/data/eligibility-veil.json']);
    assert.equal(ran.code, 0, ran.stderr);
    const presentation = JSON.parse(ran.stdout);
    assert.equal(presentation.conclusion, 'eligible(ana)');
    assert.ok(!ran.stdout.includes('18000'));
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-veil-'));
    try {
      const city = join(directory, 'city.veil'), proof = join(directory, 'presentation.json');
      writeFileSync(proof, ran.stdout);
      writeFileSync(city, `rules:
    eligible(P) :- resident(P, belgium), income(P, I), I < 35000.
    eligible(P) :- address(P, _), income(P, I), I < 20000.
trust:
    social-services ${presentation.credentials[0].key} for income, resident, address.
nonce: "city-hall-2026-12-21"
`);
      const checked = cli(['--check-proof', proof, city]);
      assert.equal(checked.code, 0, checked.stderr);
      assert.match(checked.stdout, /% Veil presentation: checked\.\n% conclusion: eligible\(ana\)\n% resting on: social-services \(resident, income\)/);
      writeFileSync(proof, ran.stdout.replace('"eligible(ana)"', '"eligible(bob)"'));
      assert.equal(cli(['--check-proof', proof, city]).code, 2);
      assert.match(cli([city]).stderr, /a verifier's document checks a presentation; give it with --check-proof/);
      assert.match(cli(['--proof', 'examples/eligibility-veil.veil', 'examples/data/eligibility-veil.json']).stderr, /reasoning and output options do not apply/);
    } finally {
      rmSync(directory, { recursive: true, force: true });
    }
  },

  'mistakes in Veil documents name their line'() {
    for (const [text, pattern] of [
      ['rules:\n    p(a).\nclaims:\n    q(a).\ndisclose: p(a).\n', /line 1:.*exactly one of claims:/],
      ['policies:\n    x.\n', /line 1:.*"policies:" is not a Veil section/],
      ['issuer: tax-office\nkey: seed\nclaims:\n    income(ana, 1).\n', /line 2:.*the key is a quoted text/],
      ['issuer: tax-office\nkey: "s"\nclaims:\n    income(ana, 1).\n    income(bob, 2).\n', /line 5:.*one credential is about one holder; bob is not ana/],
      ['issuer: tax-office\nkey: "s"\nclaims:\n    income(ana, X).\n', /line 4:.*a claim is a ground fact/],
      [`${rules}policy:\n    always share income.\ndisclose: eligible(ana).\n`, /line 6:.*a policy line is "never reveal/],
      [`${rules}trust:\n    tax-office not-a-key\n`, /line 6:.*a trust line is "ISSUER KEY for PREDICATE/],
    ]) {
      assert.throws(() => {
        const loaded = loadVeil(text, 'doc.veil');
        if (loaded.role === 'trust') { const result = loaded.verify('{}'); if (!result.valid) throw new Error(result.text); }
        else loaded.output();
      }, pattern, text);
    }
  },
};
