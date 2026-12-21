// The Issue, Present and Verify statements of LS-SPEC Section 24. An issuer
// signs claims; a holder runs the ordinary solver on their clear claims only;
// a verifier replays the selected clauses on disclosed terms, without
// calling the solver or receiving the private search tree.
import { PRIMITIVE_KEYS } from './builtins.js';
import { canonicalJson } from './jsonld.js';
import { Solver } from './engine.js';
import { CONTROL_KEYS, Program, RESERVED_KEYS, Source, isGroundFact } from './program.js';
import { readTerm } from './reader.js';
import { Env, EyemindError, Struct, Var, copyResolved, isCallable, isGround, isTerm, key, unify } from './terms.js';
import { Lettering, write } from './writer.js';
import { claimDigest, commit, decodeScalar, generateKey, hashHex, hashScalar, proveComparison, scalarHex, sign, verify, verifyComparison } from './credential-crypto.js';

const st = (name, ...args) => new Struct(name, args);
// The signed format fixes the type names, commitment functor and hash labels.
const COMMITMENT = 'ls:commitment';
const COMPARISONS = new Set(['lt', 'le', 'gt', 'ge']);
const comparison = (t) => t instanceof Struct && t.args.length === 2 && COMPARISONS.has(t.name);
const SYMBOLS = { lt: '<', le: '=<', gt: '>', ge: '>=' };
const FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' };
const MAX_PROOFS = 64, MAX_DEPTH = 32;
const text = (term) => write(term);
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

// Letter variables afresh for each clause. The order of premises and
// clauses is significant because a presentation cites both by position.
function ruleHash(rules) {
  const canonical = rules.map(({ head, body }) => write(st('clause', head, ...body), null, new Lettering()));
  return hashHex('ls/credential/rules', canonical.join('\n'));
}

// ------------------------------------------------------------ Issuing

// The key of an issuer, derived from its document's seed, so that a demo
// issues the same credential every time; a real issuer keeps its seed secret.
const keyOf = (seed) => generateKey(hashScalar('ls/credential/key', seed));
// RFC 8785 fixes the signed bytes independently of object member order.
const signed = ({ issuer, key, holder, digests }) => canonicalJson({ '@type': 'Credential', issuer, key, holder, digests });

// The holder's copy of a credential: the signed digests, and for each claim
// its text, its committed form, its salt and the openings of its commitments.
function issue(sources, { issuer, seed }) {
  check(typeof issuer === 'string' && /^[a-z][a-z0-9_-]*$/.test(issuer), 'issuer must be a lowercase issuer name');
  check(typeof seed === 'string' && seed.length, 'an issuer needs a nonempty seed');
  const key = keyOf(seed);
  let holder = null;
  const claims = sources.map(({ head: term, line, kind }, i) => {
    check(kind === 'fact' && term instanceof Struct && isGroundFact(term) && !hasCommitment(term),
      `statement ${line} must be a ground Fact`);
    check(typeof term.args[0] === 'string' && term.args[0].isWellFormed(), `statement ${line} must name its holder first`);
    check(holder === null || holder === term.args[0], `statement ${line} names a different holder`);
    holder = term.args[0];
    const claim = text(term), openings = [];
    const form = new Struct(term.name, term.args.map((arg, position) => {
      if (typeof arg !== 'bigint') return arg;
      const blinding = hashScalar('ls/credential/blinding', key.secret, claim, position, i);
      openings.push({ position, value: String(arg), blinding: scalarHex(blinding) });
      return st(COMMITMENT, commit(arg, blinding).encode());
    }));
    const salt = hashHex('ls/credential/salt', key.secret, claim, i).slice(0, 32);
    return { claim, form: text(form), salt, openings, digest: claimDigest(salt, text(form)) };
  });
  const credential = { '@type': 'Credential', issuer, key: key.public, holder, digests: claims.map((c) => c.digest) };
  return { ...credential, signature: sign(key.secret, signed(credential)), claims: claims.map(({ digest, ...rest }) => rest) };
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
      const op = literal.name, [a, b] = literal.args.map((x) => copyResolved(x, env));
      if (typeof a === 'bigint' && typeof b === 'bigint') {
        if (!{ lt: a < b, le: a <= b, gt: a > b, ge: a >= b }[op]) throw new EyemindError(`${where}: ${a} ${SYMBOLS[op]} ${b} does not hold`);
      } else if (isCommitment(a) && typeof b === 'bigint') needs.push({ op, commitment: a.args[0], bound: b });
      else if (typeof a === 'bigint' && isCommitment(b)) needs.push({ op: FLIP[op], commitment: b.args[0], bound: a });
      else throw new EyemindError(`${where}: a comparison needs an integer on one side and an integer or a hidden integer on the other`);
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
  const names = new Map();
  const lines = [text(conclusion)];
  statements.forEach((statement, i) => lines.push(`${text(shown(statement, names))}, from ${issuers[i]}`));
  for (const { op, commitment, bound } of needs) lines.push(`${text(shown(st(COMMITMENT, commitment), names))} ${SYMBOLS[op]} ${bound}`);
  return lines;
}

const context = (nonce, rulesHash, commitment) => hashHex('ls/credential/context', nonce, rulesHash, commitment);

// ------------------------------------------------------------ Presenting

function checkCredential(credential) {
  check(credential?.['@type'] === 'Credential' && typeof credential.issuer === 'string' &&
    /^[a-z][a-z0-9_-]*$/.test(credential.issuer) && typeof credential.key === 'string' &&
    (typeof credential.holder === 'string' && credential.holder.isWellFormed() || credential.holder === null) &&
    Array.isArray(credential.digests) && credential.digests.every((d) => typeof d === 'string' && /^[0-9a-f]{64}$/.test(d)),
    'expected a credential with signed digests');
  check(verify(credential.key, signed(credential), credential.signature), `the credential of ${credential.issuer} has no valid signature`);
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
      /^-?(0|[1-9][0-9]*)$/.test(value) && commit(BigInt(value), decodeScalar(blinding)).encode() === args[position].args[0],
      `${where} does not open its commitment`);
    args[position] = BigInt(value);
  }
  check(!args.some(hasCommitment), `${where} opens only some of its commitments`);
  return new Struct(form.name, args);
}

function holderFacts(credentials) {
  return credentials.flatMap((credential, c) => {
    checkCredential(credential);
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

function present({ rules, hash, goal, nonce }, credentials, policy, options) {
  const facts = holderFacts(credentials);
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
  check(best, `no proof of ${text(goal)} is allowed by the policy`);
  // The used credentials, without the holder's secrets, and the claims as a
  // verifier sees them: hidden ones as committed forms, revealed ones opened.
  const used = [...new Set(best.plan.claims.map((fact) => fact.credential))];
  const comparisons = best.derived.needs.map(({ op, commitment, bound }) => {
    const owner = best.plan.claims.find((fact) => fact.claim.openings.some((o) => commit(BigInt(o.value), decodeScalar(o.blinding)).encode() === commitment));
    const opening = owner.claim.openings.find((o) => commit(BigInt(o.value), decodeScalar(o.blinding)).encode() === commitment);
    return proveComparison(op, BigInt(opening.value), decodeScalar(opening.blinding), bound, context(nonce, hash, commitment));
  });
  return {
    '@type': 'Presentation',
    conclusion: text(best.derived.conclusion),
    rules: hash,
    nonce,
    credentials: used.map((c) => {
      const { issuer, key, holder, digests, signature: { r, s } } = credentials[c];
      return { '@type': 'Credential', issuer, key, holder, digests, signature: { r, s } };
    }),
    claims: best.plan.claims.map((fact, i) => ({
      credential: used.indexOf(fact.credential), index: fact.index, salt: fact.claim.salt, form: fact.claim.form,
      ...(best.hidden[i] ? {} : { openings: fact.claim.openings.map(({ position, value, blinding }) => ({ position, value, blinding })) }),
    })),
    steps: best.plan.steps,
    root: best.plan.root,
    comparisons,
  };
}

// ------------------------------------------------------------ Verifying

function verifyPresentation({ rules, hash, nonce, goal }, trust, document) {
  const lines = [];
  try {
    let p;
    try { p = JSON.parse(document); } catch { throw new EyemindError('the presentation is not JSON'); }
    if (p?.['@type'] !== 'Presentation') throw new EyemindError('the document is not an LS presentation');
    if (p.rules !== hash) throw new EyemindError('the presentation was made under other rules');
    if (p.nonce !== nonce) throw new EyemindError(`the presentation answers the nonce "${p.nonce}", not "${nonce}"`);
    check([p.credentials, p.claims, p.steps, p.comparisons].every(Array.isArray), 'malformed presentation arrays');
    const credentials = p.credentials;
    credentials.forEach((credential) => {
      const trusted = trust.get(credential.issuer);
      if (!trusted) throw new EyemindError(`the issuer ${credential.issuer} is not trusted`);
      if (trusted.key !== credential.key) throw new EyemindError(`the credential of ${credential.issuer} is signed with another key than the trusted one`);
      checkCredential(credential);
    });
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
    needs.forEach(({ op, commitment, bound }, i) => {
      const proof = proofs[i];
      if (proof.op !== op || proof.commitment !== commitment || proof.bound !== String(bound) || !verifyComparison(proof, context(nonce, hash, commitment))) {
        throw new EyemindError(`range proof ${i + 1} does not show that a hidden value is ${SYMBOLS[op]} ${bound}`);
      }
    });
    const resting = [...new Set(issuers)].map((issuer) => `${issuer} (${[...new Set(views.filter((_, i) => issuers[i] === issuer).map(predicate))].join(', ')})`);
    lines.push('% LS presentation: checked.', `% conclusion: ${text(conclusion)}`, `% resting on: ${resting.join(', ')}`, '% a verifier learns:',
      ...leakage(conclusion, views, issuers, needs).map((line) => `%   ${line}`));
    return { valid: true, lines };
  } catch (error) {
    if (!(error instanceof EyemindError)) return { valid: false, lines: ['% LS presentation: not checked: malformed evidence'] };
    return { valid: false, lines: [`% LS presentation: not checked: ${error.message.replace(/^.*?LS credential: /, '')}`] };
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
    check(Object.keys(entry).every((field) => ['issuer', 'key', 'predicates'].includes(field)), 'unknown trust field');
    check(!trust.has(entry.issuer), `duplicate trust entry for ${entry.issuer}`);
    const predicates = entry.predicates === undefined ? null : names(entry.predicates, 'predicates');
    trust.set(entry.issuer, { key: entry.key, predicates });
  }
  return trust;
}

// A verifier must check the actual LS question. A projected query would
// introduce private compiler clauses, which these requests do not support.
function question(program, nonce) {
  check(typeof nonce === 'string', 'nonce must be a string');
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
      check(isCallable(literal) && !hasCommitment(literal) && (comparison(literal) ||
        ![PRIMITIVE_KEYS, CONTROL_KEYS, RESERVED_KEYS].some((set) => set.has(key(literal)))),
      `statement ${line} supports only logical calls and lt, le, gt or ge comparisons`);
    }
  }
  return { goal, rules, hash: ruleHash(rules), nonce };
}

const FIELDS = {
  Issue: ['issuer', 'seed'],
  Present: ['nonce', 'neverUse', 'neverReveal'],
  Verify: ['nonce', 'trust'],
};

export function credentialRequest(program, config, inputs = [], file = '<program>') {
  check(program instanceof Program && program.sources.every(({ kind }) => ['fact', 'backward', 'query'].includes(kind)),
    'use only facts, backward rules and a query');
  const kind = config?.['@type'];
  check(typeof kind === 'string' && Object.hasOwn(FIELDS, kind), `${file}: expected Issue, Present or Verify`);
  for (const field of Object.keys(config)) {
    check(field === '@type' || FIELDS[kind].includes(field), `${file}: unknown ${kind} field ${field}`);
  }
  check(kind === 'Present' || !inputs.length, 'only a holder takes credential inputs');
  const request = kind === 'Issue' ? null : question(program, config.nonce === undefined ? '' : config.nonce);
  const trust = kind === 'Verify' ? trustEntries(config.trust) : null;
  return {
    output(options = {}) {
      check(kind !== 'Verify', 'Verify needs --check-proof PRESENTATION');
      if (kind === 'Issue') return JSON.stringify(issue(program.sources, config), null, 2) + '\n';
      const policy = { avoid: names(config.neverUse === undefined ? [] : config.neverUse, 'neverUse'),
        hide: names(config.neverReveal === undefined ? [] : config.neverReveal, 'neverReveal') };
      const credentials = inputs.map(([source, name]) => {
        try { return JSON.parse(source); } catch { throw new EyemindError(`LS credential: invalid JSON credential ${name}`); }
      });
      const presentation = present(request, credentials, policy, options);
      const output = JSON.stringify(presentation, null, 2) + '\n';
      // Check the serialized evidence before returning it. The recipient
      // still has to establish trust in the keys independently.
      const keys = new Map(presentation.credentials.map(({ issuer, key }) => [issuer, { key }]));
      const checked = verifyPresentation(request, keys, output);
      check(checked.valid, checked.lines[0]);
      return output;
    },
    verify(document) {
      check(kind === 'Verify', '--check-proof requires Verify');
      const { valid, lines } = verifyPresentation(request, trust, document);
      return { valid, text: lines.join('\n') + '\n' };
    },
  };
}
