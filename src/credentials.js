// The GenerateKey, Issue, Present, Verify and Revoke statements of LS-SPEC
// Section 24. An issuer signs claims bound to a holder's key; a holder runs the
// ordinary solver on their clear claims only and signs the presentation;
// a verifier replays the selected clauses on disclosed terms, without
// calling the solver or receiving the private search tree.
import { PRIMITIVE_KEYS } from './builtins.js';
import { canonicalJson } from './jsonld.js';
import { CREDENTIAL_STATEMENTS } from './jsonld-rules.js';
import { Solver } from './engine.js';
import { CONTROL_KEYS, Program, RESERVED_KEYS, Source, isGroundFact } from './program.js';
import { readTerm } from './reader.js';
import { Env, EyemindError, Struct, Var, copyResolved, isCallable, isGround, isTerm, key, unify } from './terms.js';
import { Lettering, write } from './writer.js';
import { MAX_INTEGER, claimDigest, commit, decodeScalar, generateKey, hashHex, hashScalar, isPublicKey, proveRange, randomHex, randomScalar, scalarHex, sign, sumCommitment, verify, verifyRange } from './credential-crypto.js';

const st = (name, ...args) => new Struct(name, args);
// The signed format fixes the type names, commitment functor and hash labels.
const COMMITMENT = 'ls:commitment';
const COMPARISONS = new Set(['lt', 'le', 'gt', 'ge']);
const comparison = (t) => t instanceof Struct && t.args.length === 2 && COMPARISONS.has(t.name);
const SYMBOLS = { lt: '<', le: '=<', gt: '>', ge: '>=' };
const FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' };
// The arithmetic a comparison may contain: what a sum of commitments can follow.
const LINEAR = { add: 2, sub: 2, mul: 2, neg: 1 };
const linear = (t) => t instanceof Struct && LINEAR[t.name] === t.args.length;
const MAX_PROOFS = 64, MAX_DEPTH = 32, MAX_BATCH = 100;
// Whom the credentials of a batch are about, whoever holds them.
const ANYONE = 'holder';
const text = (term) => write(term);
const inRange = (n) => -MAX_INTEGER <= n && n <= MAX_INTEGER;
const predicate = (t) => t instanceof Struct ? t.name : String(t);
const isCommitment = (term) => isTerm(term, COMMITMENT, 1);
const hasCommitment = (t) => isCommitment(t) || (t instanceof Struct && t.args.some(hasCommitment));

function check(condition, message) {
  if (!condition) throw new EyemindError(`LS credential: ${message}`);
}

// A term as an observer sees it: committed integers as variables V1, V2, ...
function shown(term, names) {
  if (isCommitment(term)) {
    if (!names.has(term.args[0])) names.set(term.args[0], `V${names.size + 1}`);
    return new Var(names.get(term.args[0]));
  }
  return term instanceof Struct ? new Struct(term.name, term.args.map((a) => shown(a, names))) : term;
}

// ------------------------------------------------------------ Comparisons

// An operand as a sum of hidden integers with public coefficients and a
// public constant: a Map from each commitment to its coefficient.
function sumOf(t) {
  if (typeof t === 'bigint') return { terms: new Map(), constant: t };
  if (isCommitment(t)) return { terms: new Map([[t.args[0], 1n]]), constant: 0n };
  check(linear(t), 'a comparison needs integers, hidden integers and add, sub, mul or neg of them');
  const [a, b] = t.args.map(sumOf);
  if (t.name === 'neg') return combine(a, 0n, a, -1n);
  if (t.name === 'add') return combine(a, 1n, b, 1n);
  if (t.name === 'sub') return combine(a, 1n, b, -1n);
  check(!a.terms.size || !b.terms.size, 'a comparison cannot multiply two hidden integers');
  return a.terms.size ? combine(a, b.constant, b, 0n) : combine(b, a.constant, a, 0n);
}

// j a + k b, without the terms that cancel out.
function combine(a, j, b, k) {
  const terms = new Map();
  for (const [sum, factor] of [[a, j], [b, k]]) {
    for (const [commitment, coefficient] of sum.terms) terms.set(commitment, (terms.get(commitment) ?? 0n) + factor * coefficient);
  }
  for (const [commitment, coefficient] of terms) if (coefficient === 0n) terms.delete(commitment);
  return { terms, constant: j * a.constant + k * b.constant };
}

// What a comparison leaves to prove: null when it holds on public integers,
// and otherwise the sum of hidden integers that must not be negative.
function obligation(op, left, right) {
  const difference = combine(sumOf(left), 1n, sumOf(right), -1n), strict = op === 'lt' || op === 'gt' ? 1n : 0n;
  const { terms, constant } = combine(difference, op === 'lt' || op === 'le' ? -1n : 1n, { terms: new Map(), constant: strict }, -1n);
  if (terms.size) return { op, difference, terms: [...terms], constant };
  check(constant >= 0n, `${text(st(op, left, right))} does not hold`);
  return null;
}

// The comparison as an observer reads it, such as V1 + V2 - 3*V3 >= 100.
function comparisonText({ op, difference }, names) {
  const flip = difference.terms.values().next().value < 0n, sign = flip ? -1n : 1n;
  const sum = [...difference.terms].map(([commitment, coefficient], i) => {
    const k = sign * coefficient, size = k < 0n ? -k : k;
    return `${i ? (k < 0n ? ' - ' : ' + ') : ''}${size === 1n ? '' : `${size}*`}${text(shown(st(COMMITMENT, commitment), names))}`;
  }).join('');
  return `${sum} ${SYMBOLS[flip ? FLIP[op] : op]} ${-sign * difference.constant}`;
}

// Letter variables afresh for each clause. The order of premises and
// clauses is significant because a presentation cites both by position.
function ruleHash(rules) {
  const canonical = rules.map(({ head, body }) => write(st('clause', head, ...body), null, new Lettering()));
  return hashHex('ls/credential/rules', canonical.join('\n'));
}

// ------------------------------------------------------------ Keys and time

// A secret key comes from a KeyPair document, or for a demonstration that is
// the same every time from the seed its program states.
function signer(seed, pairs, role) {
  check((seed === undefined ? 0 : 1) + pairs.length === 1, `${role} needs one key: a KeyPair document, or a seed for a demonstration`);
  if (seed !== undefined) {
    check(typeof seed === 'string' && seed.length && seed.isWellFormed(), 'a seed is a nonempty string');
    return { ...generateKey(hashHex('ls/credential/key', seed)), seeded: true };
  }
  return ownKey(pairs[0]);
}

function ownKey(pair) {
  const key = generateKey(pair.secret);
  check(pair.public === key.public, 'the public key of the KeyPair document does not belong to its secret key');
  return key;
}

// Key pairs for credentials that each serve once, as two lists in one order:
// the public one goes to the issuers.
function keyBatch(count, seed) {
  check(typeof count === 'number' && Number.isInteger(count) && count >= 1 && count <= MAX_BATCH, `count must be an integer from 1 to ${MAX_BATCH}`);
  check(seed === undefined || (typeof seed === 'string' && seed.length && seed.isWellFormed()), 'a seed is a nonempty string');
  const keys = Array.from({ length: count }, (_, i) => (seed === undefined ? generateKey() : generateKey(hashHex('ls/credential/key', seed, i))));
  return { '@type': 'KeyBatch', public: keys.map((key) => key.public), secret: keys.map((key) => key.secret) };
}
function pairsOf(batch) {
  check(Array.isArray(batch.public) && Array.isArray(batch.secret) && batch.public.length === batch.secret.length && batch.public.length,
    'a KeyBatch needs as many public keys as secret keys');
  return batch.public.map((publicKey, i) => ({ public: publicKey, secret: batch.secret[i] }));
}

// The key a holder signs with. Out of a batch it is the first that no earlier
// presentation shows and that a current credential is bound to, or else the
// first unused one.
function holderKeyOf(seed, pairs, batches, credentials, sent, at) {
  check(batches.length + pairs.length <= 1, 'a holder needs one key: a KeyPair or KeyBatch document, or a seed for a demonstration');
  const used = new Set(sent.flatMap((presentation) => {
    check(Array.isArray(presentation.credentials), 'an earlier presentation has no credentials array');
    return presentation.credentials.map((credential) => credential?.holderKey);
  }));
  if (!batches.length) {
    const key = signer(seed, pairs, 'a holder');
    check(!used.has(key.public), 'an earlier presentation already used this key');
    return { key, own: new Set([key.public]) };
  }
  check(seed === undefined, 'a holder needs one key: a KeyBatch document or a seed, not both');
  const all = pairsOf(batches[0]), unused = all.filter((pair) => !used.has(pair.public));
  check(unused.length, `earlier presentations used all ${all.length} keys of the batch; ask the issuers for credentials on new keys`);
  const ready = new Set(credentials.filter((credential) => currentAt(credential, at)).map((credential) => credential.holderKey));
  return { key: ownKey(unused.find((pair) => ready.has(pair.public)) ?? unused[0]), own: new Set(all.map((pair) => pair.public)) };
}

// An instant in UTC to the second, so that instants compare as text.
function instant(value, field) {
  const ok = typeof value === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value);
  const date = ok ? new Date(value) : null;
  check(ok && !Number.isNaN(date.getTime()) && date.toISOString() === value.replace('Z', '.000Z'),
    `${field} must be a UTC instant such as "2026-12-31T23:59:59Z"`);
  return value;
}
const clock = () => new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const currentAt = ({ validFrom, validUntil }, at) => validFrom <= at && at <= validUntil;
function period({ validFrom, validUntil }) {
  check(instant(validFrom, 'validFrom') <= instant(validUntil, 'validUntil'), 'validUntil lies before validFrom');
}

const ISSUER = /^[a-z][a-z0-9_-]*$/, ID = /^[0-9a-f]{32}$/;
const issuerName = (name) => check(typeof name === 'string' && ISSUER.test(name), 'issuer must be a lowercase issuer name');
const ids = (list) => Array.isArray(list) && list.every((id) => typeof id === 'string' && ID.test(id));

// RFC 8785 fixes the signed bytes independently of object member order. The
// @type inside them keeps a signature on one kind of document from serving as
// a signature on another.
const signedCredential = ({ issuer, key, id, holder, holderKey, validFrom, validUntil, digests }) =>
  canonicalJson({ '@type': 'Credential', issuer, key, id, holder, holderKey, validFrom, validUntil, digests });
const signedList = ({ issuer, key, validFrom, validUntil, revoked }) =>
  canonicalJson({ '@type': 'RevocationList', issuer, key, validFrom, validUntil, revoked });
const signedPresentation = ({ signature, ...rest }) => canonicalJson(rest);

// ------------------------------------------------------------ Issuing

// The holder's copy of a credential: the signed digests, and for each claim
// its text, its committed form, its salt and the openings of its commitments.
function issue(sources, { issuer, holderKey, holderKeys, validFrom, validUntil }, key) {
  issuerName(issuer);
  check(isPublicKey(holderKey), `${holderKeys ? 'each of holderKeys' : 'holderKey'} must be ${holderKeys ? 'a' : 'the'} public key of the holder`);
  period({ validFrom, validUntil });
  let holder = null;
  const facts = sources.map(({ head: term, line, kind }) => {
    check(kind === 'fact' && term instanceof Struct && isGroundFact(term) && !hasCommitment(term),
      `statement ${line} must be a ground Fact`);
    check(typeof term.args[0] === 'string' && term.args[0].isWellFormed(), `statement ${line} must name its holder first`);
    check(holder === null || holder === term.args[0], `statement ${line} names a different holder`);
    holder = term.args[0];
    return { term, claim: text(term) };
  });
  // Salts and blindings are random, so that the issuer's key, if it ever
  // leaks, does not open what a holder kept hidden. A seed derives them, for
  // a demonstration only.
  const id = key.seeded ? hashHex('ls/credential/id', key.secret, issuer, holderKey, validFrom, validUntil, ...facts.map(({ claim }) => claim)).slice(0, 32) : randomHex(16);
  const blindingOf = (i, position) => (key.seeded ? hashScalar('ls/credential/blinding', key.secret, id, i, position) : randomScalar());
  const saltOf = (i) => (key.seeded ? hashHex('ls/credential/salt', key.secret, id, i).slice(0, 32) : randomHex(16));
  const claims = facts.map(({ term, claim }, i) => {
    const openings = [];
    const form = new Struct(term.name, term.args.map((arg, position) => {
      if (typeof arg !== 'bigint') return arg;
      check(inRange(arg), `an issuer signs integers from -${MAX_INTEGER} to ${MAX_INTEGER}, not ${arg}`);
      const blinding = blindingOf(i, position);
      openings.push({ position, value: String(arg), blinding: scalarHex(blinding) });
      return st(COMMITMENT, commit(arg, blinding).encode());
    }));
    const salt = saltOf(i);
    return { claim, form: text(form), salt, openings, digest: claimDigest(salt, text(form)) };
  });
  const credential = { '@type': 'Credential', issuer, key: key.public, id, holder, holderKey, validFrom, validUntil, digests: claims.map((c) => c.digest) };
  return { ...credential, signature: sign(key.secret, signedCredential(credential)), claims: claims.map(({ digest, ...rest }) => rest) };
}

// One credential for each key, alike in all that the claims and the period
// say, so that only the issuer can tell which ones belong together. A name or
// an odd instant would tell everybody.
function issueBatch(sources, config, key) {
  const { holderKeys, validFrom, validUntil } = config;
  check(Array.isArray(holderKeys) && holderKeys.length >= 1 && holderKeys.length <= MAX_BATCH && new Set(holderKeys).size === holderKeys.length,
    `holderKeys must be an array of 1 to ${MAX_BATCH} different public keys`);
  period({ validFrom, validUntil });
  check(validFrom.endsWith('T00:00:00Z') && validUntil.endsWith('T23:59:59Z'), 'a batch is valid for whole days, from T00:00:00Z until T23:59:59Z');
  for (const { head, line } of sources) {
    check(!(head instanceof Struct) || head.args[0] === ANYONE, `statement ${line} must call its subject '${ANYONE}', as a name links the credentials of a batch`);
  }
  return { '@type': 'CredentialBatch', credentials: holderKeys.map((holderKey) => issue(sources, { ...config, holderKey }, key)) };
}

// The signed list of an issuer's revoked credentials, current for a period.
function revoke({ issuer, seed, validFrom, validUntil, credentials }, pairs) {
  issuerName(issuer);
  period({ validFrom, validUntil });
  check(ids(credentials), 'credentials must be an array of credential ids');
  const key = signer(seed, pairs, 'an issuer');
  const list = { '@type': 'RevocationList', issuer, key: key.public, validFrom, validUntil, revoked: [...new Set(credentials)].sort() };
  return { ...list, signature: sign(key.secret, signedList(list)) };
}

// ------------------------------------------------------------ Deriving

// The conclusion a presentation's steps derive from its statements, as a
// verifier computes it: each step instantiates its rule by matching the body
// to the statements and earlier conclusions it cites, and a comparison on a
// hidden integer becomes a need for a range proof. Throws on any mismatch.
function derive(rules, steps, root, statements) {
  const conclusions = [], needs = [], used = new Set(), cited = new Set();
  steps.forEach((step, k) => {
    const where = `step ${k + 1}`;
    const rule = Number.isInteger(step?.rule) && rules[step.rule];
    if (!rule || !Array.isArray(step.body) || step.body.length !== rule.body.length) throw new EyemindError(`${where} does not cite a rule and one reference per condition`);
    const { head, body } = rule, env = new Env();
    const deferred = [];
    body.forEach((literal, i) => {
      const ref = step.body[i];
      if (ref === 'compare') {
        if (!comparison(literal)) throw new EyemindError(`${where}: condition ${i + 1} is not a comparison`);
        deferred.push(literal);
        return;
      }
      check(!comparison(literal), `${where}: a comparison needs a compare reference`);
      check(Number.isInteger(ref?.claim) !== Number.isInteger(ref?.step), `${where}: expected one claim or step reference`);
      const statement = Number.isInteger(ref?.claim) ? statements[ref.claim] : Number.isInteger(ref?.step) && ref.step < k ? conclusions[ref.step] : undefined;
      if (statement === undefined) throw new EyemindError(`${where}: condition ${i + 1} cites nothing it may cite`);
      if (Number.isInteger(ref.claim)) used.add(ref.claim); else cited.add(ref.step);
      if (!unify(literal, statement, env)) throw new EyemindError(`${where}: condition ${i + 1} does not match what it cites`);
    });
    for (const literal of deferred) {
      const need = obligation(literal.name, ...literal.args.map((x) => copyResolved(x, env)));
      if (need) needs.push(need);
    }
    const conclusion = copyResolved(head, env);
    if (!isGround(conclusion)) throw new EyemindError(`${where}: its conclusion ${text(conclusion)} is not ground`);
    if (hasCommitment(conclusion)) throw new EyemindError(`${where}: its conclusion would carry a hidden value`);
    conclusions.push(conclusion);
  });
  check(Number.isInteger(root?.claim) !== Number.isInteger(root?.step), 'the root must cite one claim or step');
  const conclusion = Number.isInteger(root?.step) && root.step === steps.length - 1 ? conclusions[root.step]
    : Number.isInteger(root?.claim) && !steps.length ? statements[root.claim] : undefined;
  if (conclusion === undefined) throw new EyemindError('the presentation\'s root is not its last step, or a claim when it has no steps');
  if (Number.isInteger(root.claim)) used.add(root.claim);
  if (hasCommitment(conclusion)) throw new EyemindError('the conclusion would carry a hidden value');
  if (used.size !== statements.length) throw new EyemindError('a claim of the presentation is not used by its steps');
  if (cited.size !== Math.max(0, steps.length - 1)) throw new EyemindError('a step of the presentation is not used by a later one');
  return { conclusion, needs };
}

// What an observer learns from a presentation: its conclusion, each revealed
// claim, each hidden claim's shape and the comparisons proved about it.
function leakage(conclusion, statements, issuers, needs) {
  const names = new Map(), lines = [text(conclusion)];
  statements.forEach((statement, i) => lines.push(`${text(shown(statement, names))}, from ${issuers[i]}`));
  return [...lines, ...needs.map((need) => comparisonText(need, names))];
}

// What a range proof is bound to, so that it serves in no other presentation.
const context = ({ audience, nonce, hash }, holderKey, commitment) => hashHex('ls/credential/context', audience, nonce, hash, holderKey, commitment);

// ------------------------------------------------------------ Presenting

function checkCredential(credential) {
  check(credential?.['@type'] === 'Credential' && typeof credential.issuer === 'string' &&
    ISSUER.test(credential.issuer) && typeof credential.key === 'string' &&
    typeof credential.id === 'string' && ID.test(credential.id) && isPublicKey(credential.holderKey) &&
    (typeof credential.holder === 'string' && credential.holder.isWellFormed() || credential.holder === null) &&
    Array.isArray(credential.digests) && credential.digests.every((d) => typeof d === 'string' && /^[0-9a-f]{64}$/.test(d)),
    'expected a credential with signed digests');
  period(credential);
  check(verify(credential.key, signedCredential(credential), credential.signature), `the credential of ${credential.issuer} has no valid signature`);
}

function openClaim(credential, claim, index, where) {
  check(Number.isInteger(index) && typeof claim?.salt === 'string' && typeof claim.form === 'string' &&
    claimDigest(claim.salt, claim.form) === credential.digests[index], `${where} is not one its credential signs`);
  const form = readTerm(claim.form);
  check(form instanceof Struct && isGroundFact(form) && form.args[0] === credential.holder,
    `${where} is not about the credential's holder`);
  if (claim.openings === undefined) return form;
  check(Array.isArray(claim.openings), `${where} needs an array of openings`);
  const args = [...form.args];
  for (const opening of claim.openings) {
    const { position, value, blinding } = opening ?? {};
    check(Number.isInteger(position) && isCommitment(args[position]) && typeof value === 'string' &&
      /^(?:0|-?[1-9][0-9]{0,15})$/.test(value) && inRange(BigInt(value)) && commit(BigInt(value), decodeScalar(blinding)).encode() === args[position].args[0],
      `${where} does not open its commitment`);
    args[position] = BigInt(value);
  }
  check(!args.some(hasCommitment), `${where} opens only some of its commitments`);
  return new Struct(form.name, args);
}

function holderFacts(credentials, at) {
  return credentials.flatMap((credential, c) => {
    checkCredential(credential);
    if (!currentAt(credential, at)) return [];
    check(Array.isArray(credential.claims) && credential.digests.length === credential.claims.length, 'expected a complete credential');
    return credential.claims.map((claim, index) => {
      const clear = openClaim(credential, claim, index, `claim ${index + 1}`);
      check(!hasCommitment(clear) && Array.isArray(claim.openings) && text(clear) === claim.claim, 'claim differs from its signed form');
      return { credential: c, index, clear, form: readTerm(claim.form), claim };
    });
  });
}

// Bound the search for a presentation. A branch beyond
// its depth contributes no candidate, even if other clauses can succeed.
class HolderSolver extends Solver {
  attempt(frame, env, choices, force) {
    if (frame.depth > MAX_DEPTH) return null;
    return super.attempt(frame, env, choices, force);
  }
}

// Input claims precede the public clauses in the holder's private program.
function flatten(tree, facts) {
  const claims = [], steps = [];
  const ref = (node) => {
    if (node.by === 'builtin') return 'compare';
    check(isTerm(node.by, 'clause', 1), 'unsupported evidence in a disclosure');
    const index = Number(node.by.args[0]) - 1;
    if (index < facts.length) {
      const fact = facts[index];
      let i = claims.indexOf(fact);
      if (i < 0) i = claims.push(fact) - 1;
      return { claim: i };
    }
    const body = node.children.map(ref);
    return { step: steps.push({ rule: index - facts.length, body }) - 1 };
  };
  return { claims, steps, root: ref(tree) };
}

function* proofTrees(solver, goal) {
  let count = 0;
  for (const [, [tree]] of solver.solve([goal])) {
    yield tree;
    if (++count === MAX_PROOFS) break;
  }
}

function present(request, credentials, key, at, policy, options) {
  const { rules, hash, goal, nonce, audience } = request;
  const facts = holderFacts(credentials, at);
  const program = new Program([...facts.map((f) => new Source('fact', f.clear, [])), ...rules]);
  const solver = new HolderSolver(program, { ...options, proof: true });
  let best;
  for (const tree of proofTrees(solver, goal)) {
    const plan = flatten(tree, facts);
    if (plan.claims.some((f) => policy.avoid.has(predicate(f.clear)))) continue;
    const hidden = plan.claims.map((f) => policy.hide.has(predicate(f.clear)));
    if (plan.claims.some((f, i) => hidden[i] && !f.claim.openings.length)) continue;
    const views = plan.claims.map((fact, i) => hidden[i] ? fact.form : fact.clear);
    let derived;
    try {
      derived = derive(rules, plan.steps, plan.root, views);
    } catch (error) {
      if (!(error instanceof EyemindError)) throw error;
      continue;
    }
    if (text(derived.conclusion) !== text(goal)) continue;
    const score = views.length + derived.needs.length;
    if (!best || score < best.score) best = { plan, hidden, derived, score };
  }
  const lapsed = credentials.filter((credential) => !currentAt(credential, at)).length;
  check(best, `no proof of ${text(goal)} is allowed by the policy${lapsed ? `; ${lapsed} of the credentials ${lapsed === 1 ? 'is' : 'are'} not valid at ${at}` : ''}`);
  // The used credentials, without the holder's secrets, and the claims as a
  // verifier sees them: hidden ones as committed forms, revealed ones opened.
  const used = [...new Set(best.plan.claims.map((fact) => fact.credential))];
  const openings = new Map(best.plan.claims.flatMap(({ form, claim }) => claim.openings.map((o) =>
    [form.args[o.position].args[0], { value: BigInt(o.value), blinding: decodeScalar(o.blinding) }])));
  const comparisons = best.derived.needs.map(({ terms, constant }) => {
    const { commitment, bits } = sumCommitment(terms, constant);
    const total = (member) => terms.reduce((sum, [of, coefficient]) => sum + coefficient * openings.get(of)[member], 0n);
    return proveRange(total('value') + constant, total('blinding'), bits, context(request, key.public, commitment));
  });
  const presentation = {
    '@type': 'Presentation',
    conclusion: text(best.derived.conclusion),
    rules: hash,
    audience,
    nonce,
    credentials: used.map((c) => {
      const { issuer, key: issuerKey, id, holder, holderKey, validFrom, validUntil, digests, signature } = credentials[c];
      return { '@type': 'Credential', issuer, key: issuerKey, id, holder, holderKey, validFrom, validUntil, digests, signature };
    }),
    claims: best.plan.claims.map((fact, i) => ({
      credential: used.indexOf(fact.credential), index: fact.index, salt: fact.claim.salt, form: fact.claim.form,
      ...(best.hidden[i] ? {} : { openings: fact.claim.openings.map(({ position, value, blinding }) => ({ position, value, blinding })) }),
    })),
    steps: best.plan.steps,
    root: best.plan.root,
    comparisons,
  };
  // The holder signs all of it, the nonce and the audience included. Without
  // credentials the steps rest on public facts, and nobody vouches for them.
  return used.length ? { ...presentation, signature: sign(key.secret, signedPresentation(presentation)) } : presentation;
}

// ------------------------------------------------------------ Verifying

// The ids each trusted issuer revoked, from its signed and current lists.
function revocations(lists, trust, at) {
  const revoked = new Map();
  for (const list of lists) {
    check(typeof list.issuer === 'string' && ISSUER.test(list.issuer) && ids(list.revoked), 'malformed revocation list');
    period(list);
    check(trust.get(list.issuer)?.key === list.key && verify(list.key, signedList(list), list.signature), `the revocation list of ${list.issuer} is not signed by a trusted issuer`);
    check(currentAt(list, at), `the revocation list of ${list.issuer} is not valid at ${at}`);
    revoked.set(list.issuer, new Set([...revoked.get(list.issuer) ?? [], ...list.revoked]));
  }
  return revoked;
}

function verifyPresentation(request, trust, lists, at, document) {
  const { rules, hash, nonce, audience, goal } = request;
  const lines = [];
  try {
    let p;
    try { p = JSON.parse(document); } catch { throw new EyemindError('the presentation is not JSON'); }
    if (p?.['@type'] !== 'Presentation') throw new EyemindError('the document is not an LS presentation');
    if (p.rules !== hash) throw new EyemindError('the presentation was made under other rules');
    if (p.audience !== audience) throw new EyemindError(`the presentation is for "${p.audience}", not "${audience}"`);
    if (p.nonce !== nonce) throw new EyemindError(`the presentation answers the nonce "${p.nonce}", not "${nonce}"`);
    check([p.credentials, p.claims, p.steps, p.comparisons].every(Array.isArray), 'malformed presentation arrays');
    const credentials = p.credentials, revoked = revocations(lists, trust, at), holderKey = credentials[0]?.holderKey;
    credentials.forEach((credential) => {
      const trusted = trust.get(credential.issuer);
      if (!trusted) throw new EyemindError(`the issuer ${credential.issuer} is not trusted`);
      if (trusted.key !== credential.key) throw new EyemindError(`the credential of ${credential.issuer} is signed with another key than the trusted one`);
      checkCredential(credential);
      check(currentAt(credential, at), `the credential of ${credential.issuer} is not valid at ${at}`);
      check(credential.holderKey === holderKey, 'the credentials are bound to different holder keys');
      check(!trusted.revocation || revoked.has(credential.issuer), `a current revocation list of ${credential.issuer} is needed`);
      check(!revoked.get(credential.issuer)?.has(credential.id), `${credential.issuer} revoked the credential ${credential.id}`);
    });
    if (credentials.length) check(verify(holderKey, signedPresentation(p), p.signature), 'the holder of the credentials did not sign this presentation');
    else check(p.signature === undefined, 'a presentation without credentials has no holder to sign it');
    const issuers = [];
    const views = p.claims.map((claim, i) => {
      const credential = credentials[claim.credential];
      check(Number.isInteger(claim.credential) && credential, `claim ${i + 1} has no credential`);
      const form = openClaim(credential, claim, claim.index, `claim ${i + 1}`);
      const allowed = trust.get(credential.issuer).predicates;
      if (allowed && !allowed.has(form.name)) throw new EyemindError(`${credential.issuer} is not trusted for ${form.name}`);
      issuers.push(credential.issuer);
      return form;
    });
    const { conclusion, needs } = derive(rules, p.steps, p.root, views);
    if (text(conclusion) !== p.conclusion) throw new EyemindError(`the steps conclude ${text(conclusion)}, not ${p.conclusion}`);
    check(text(goal) === p.conclusion, `expected the query ${text(goal)}`);
    const proofs = p.comparisons;
    if (proofs.length !== needs.length) throw new EyemindError(`the steps need ${needs.length} range proofs, and the presentation has ${proofs.length}`);
    const learned = leakage(conclusion, views, issuers, needs);
    needs.forEach(({ terms, constant }, i) => {
      const { commitment, bits } = sumCommitment(terms, constant), proof = proofs[i];
      check(proof?.commitment === commitment && proof.bits === bits && verifyRange(proof, context(request, holderKey, commitment)),
        `range proof ${i + 1} does not show that ${learned.at(i - needs.length)}`);
    });
    const resting = [...new Set(issuers)].map((issuer) => `${issuer} (${[...new Set(views.filter((_, i) => issuers[i] === issuer).map(predicate))].join(', ')})`);
    const evidence = [...new Set(issuers)].map((issuer) => `${revoked.has(issuer) ? 'checked' : 'not checked'} for ${issuer}`);
    lines.push('% LS presentation: checked.', `% conclusion: ${text(conclusion)}`, `% resting on: ${resting.join(', ')}`,
      ...(credentials.length ? [`% signed by the holder of: ${holderKey}`, `% valid at: ${at}`, `% revocation: ${evidence.join(', ')}`] : []), '% a verifier learns:',
      ...learned.map((line) => `%   ${line}`));
    const names = new Map(), claims = views.map((view, i) => [shown(view, names), issuers[i]]);
    return { valid: true, lines, learned: { conclusion, claims, comparisons: needs.map((need) => comparisonText(need, names)), holderKey, at,
      revocation: [...new Set(issuers)].map((issuer) => [issuer, revoked.has(issuer)]) } };
  } catch (error) {
    // A message may quote the presentation, which must not add lines to the report.
    if (!(error instanceof EyemindError)) return { valid: false, reason: 'malformed evidence', lines: ['% LS presentation: not checked: malformed evidence'] };
    const reason = error.message.replace(/^.*?LS credential: /, '').replace(/[\p{Cc}\u2028\u2029]/gu, ' ');
    return { valid: false, reason, lines: [`% LS presentation: not checked: ${reason}`] };
  }
}

function names(list, field) {
  check(Array.isArray(list) && list.every((name) => typeof name === 'string' && name.length),
    `${field} must be an array of predicate names`);
  return new Set(list);
}

function trustEntries(entries) {
  check(Array.isArray(entries), 'a verifier needs a trust array');
  const trust = new Map();
  for (const entry of entries) {
    check(typeof entry?.issuer === 'string' && typeof entry.key === 'string' && /^[0-9a-f]{64}$/.test(entry.key),
      'each trust entry needs an issuer and a public key');
    check(Object.keys(entry).every((field) => ['issuer', 'key', 'predicates', 'revocation'].includes(field)), 'unknown trust field');
    check(isPublicKey(entry.key), `the key of ${entry.issuer} is not a public key`);
    check(entry.revocation === undefined || typeof entry.revocation === 'boolean', 'revocation must be true or false');
    check(!trust.has(entry.issuer), `duplicate trust entry for ${entry.issuer}`);
    const predicates = entry.predicates === undefined ? null : names(entry.predicates, 'predicates');
    trust.set(entry.issuer, { key: entry.key, predicates, revocation: entry.revocation === true });
  }
  return trust;
}

// An operand with nothing but variables, integers and sums. What a variable
// stands for is known only when a rule is applied.
const comparable = (t) => (linear(t) ? t.args.every(comparable) : typeof t === 'bigint' || t instanceof Var);

// A verifier must check the actual LS question. A projected query would
// introduce private compiler clauses, which these requests do not support.
function question(program, { nonce, audience }) {
  for (const [field, value] of Object.entries({ nonce, audience })) {
    check(typeof value === 'string' && value.length && value.isWellFormed(), `${field} must be a nonempty string`);
  }
  const queries = program.clauses.filter((clause) => clause.forward);
  check(queries.length === 1 && queries[0].head === 'true' && queries[0].body.length === 1 &&
    isGroundFact(queries[0].body[0]), 'use one ground call in "and"');
  const goal = queries[0].body[0];
  const rules = program.clauses.filter((clause) => !clause.forward)
    .map(({ head, body, line }) => new Source(body.length ? 'backward' : 'fact', head, body, line));
  check(!hasCommitment(goal), 'a query cannot contain a commitment');
  for (const { head, body, line } of rules) {
    check(!hasCommitment(head) && (body.length || isGround(head)), `statement ${line} needs a public rule or a ground Fact`);
    for (const literal of body) {
      check(!comparison(literal) || literal.args.every(comparable), `statement ${line} supports only add, sub, mul and neg in comparisons`);
      check(isCallable(literal) && !hasCommitment(literal) && (comparison(literal) ||
        ![PRIMITIVE_KEYS, CONTROL_KEYS, RESERVED_KEYS].some((set) => set.has(key(literal)))),
      `statement ${line} supports only logical calls and lt, le, gt or ge comparisons`);
    }
  }
  return { goal, rules, hash: ruleHash(rules), nonce, audience };
}

const FIELDS = {
  GenerateKey: ['seed', 'count'],
  Issue: ['issuer', 'seed', 'holderKey', 'holderKeys', 'validFrom', 'validUntil'],
  Present: ['audience', 'nonce', 'seed', 'at', 'neverUse', 'neverReveal'],
  Verify: ['audience', 'nonce', 'at', 'trust'],
  Revoke: ['issuer', 'seed', 'validFrom', 'validUntil', 'credentials'],
};
// The JSON documents a statement takes, by their @type.
const INPUTS = {
  GenerateKey: [], Issue: ['KeyPair'],
  Present: ['KeyPair', 'KeyBatch', 'Credential', 'CredentialBatch', 'Presentation'],
  Verify: ['RevocationList'], Revoke: ['KeyPair'],
};

export function credentialRequest(program, config, inputs = [], file = '<program>') {
  check(program instanceof Program && program.sources.every(({ kind }) => ['fact', 'backward', 'query'].includes(kind)),
    'use only facts, backward rules and a query');
  check(!program.hasCases, 'alternatives are not supported here: use neither or in conclusions, never, certain nor open_case');
  const kind = config?.['@type'];
  check(typeof kind === 'string' && Object.hasOwn(FIELDS, kind), `${file}: expected ${CREDENTIAL_STATEMENTS.slice(0, -1).join(', ')} or ${CREDENTIAL_STATEMENTS.at(-1)}`);
  for (const field of Object.keys(config)) {
    check(field === '@type' || FIELDS[kind].includes(field), `${file}: unknown ${kind} field ${field}`);
  }
  const documents = inputs.map(([source, name]) => {
    let document;
    try { document = JSON.parse(source); } catch { throw new EyemindError(`LS credential: ${name} is not JSON`); }
    check(INPUTS[kind].includes(document?.['@type']), `${kind} takes ${INPUTS[kind].length ? `only ${INPUTS[kind].join(' and ')} documents` : 'no documents'}, and ${name} is not one`);
    return document;
  });
  const typed = (type) => documents.filter((document) => document['@type'] === type);
  const asks = kind === 'Present' || kind === 'Verify';
  check(asks || kind === 'Issue' || !program.sources.length, `${kind} takes no other statements`);
  const request = asks ? question(program, config) : null;
  const trust = kind === 'Verify' ? trustEntries(config.trust) : null;
  const at = asks && config.at !== undefined ? instant(config.at, 'at') : null;
  return {
    output(options = {}) {
      check(kind !== 'Verify', 'Verify needs --check-proof PRESENTATION');
      const pairs = typed('KeyPair'), json = (document) => JSON.stringify(document, null, 2) + '\n';
      if (kind === 'GenerateKey') {
        if (config.count !== undefined) return json(keyBatch(config.count, config.seed));
        const { public: publicKey, secret } = config.seed === undefined ? generateKey() : signer(config.seed, [], 'a key pair');
        return json({ '@type': 'KeyPair', public: publicKey, secret });
      }
      if (kind === 'Issue') {
        check((config.holderKey === undefined) !== (config.holderKeys === undefined), 'Issue needs either holderKey or holderKeys');
        const key = signer(config.seed, pairs, 'an issuer');
        return json(config.holderKeys ? issueBatch(program.sources, config, key) : issue(program.sources, config, key));
      }
      if (kind === 'Revoke') return json(revoke(config, pairs));
      const policy = { avoid: names(config.neverUse === undefined ? [] : config.neverUse, 'neverUse'),
        hide: names(config.neverReveal === undefined ? [] : config.neverReveal, 'neverReveal') };
      const now = at ?? clock(), batches = typed('KeyBatch'), held = [...typed('Credential'), ...typed('CredentialBatch').flatMap(({ credentials }) => {
        check(Array.isArray(credentials), 'a CredentialBatch needs an array of credentials');
        return credentials;
      })];
      const { key, own } = held.length || pairs.length || batches.length || config.seed !== undefined
        ? holderKeyOf(config.seed, pairs, batches, held, typed('Presentation'), now) : { key: null };
      for (const credential of held) check(own.has(credential?.holderKey), `the credential of ${credential?.issuer ?? 'an unnamed issuer'} is bound to another holder key`);
      const credentials = held.filter((credential) => credential.holderKey === key.public);
      const presentation = present(request, credentials, key, now, policy, options);
      const output = json(presentation);
      // Check the serialized evidence before returning it. The recipient
      // still has to establish trust in the keys independently.
      const keys = new Map(presentation.credentials.map(({ issuer, key: publicKey }) => [issuer, { key: publicKey }]));
      const checked = verifyPresentation(request, keys, [], now, output);
      check(checked.valid, checked.lines[0]);
      return output;
    },
    verify(document) {
      check(kind === 'Verify', '--check-proof requires Verify');
      const { lines, ...result } = verifyPresentation(request, trust, typed('RevocationList'), at ?? clock(), document);
      return { ...result, text: lines.join('\n') + '\n' };
    },
  };
}
