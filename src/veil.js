// Veil: reasoning in public about facts kept private. Rules are public; facts
// are claims an issuer signs about a holder; a holder discloses a conclusion
// with a presentation that a verifier checks while learning as little as the
// holder's policy allows.
//
// A .veil document is an issuer's (claims: to sign), a holder's (disclose: a
// goal) or a verifier's (trust: the issuers it accepts). The holder's reasoner
// searches every proof of the goal, works out for each what a verifier would
// learn from it, keeps the proofs the policy allows and presents the one that
// discloses least. A claim the policy keeps hidden is presented with its
// integers as Pedersen commitments, and a comparison on a hidden integer with
// a zero-knowledge range proof. Rules and claims are written as Prolog terms.
// No input text is executed.
import { EyemindError, Struct, Var } from './terms.js';
import { Parser, Reader } from './pl-reader.js';
import { writePlTerm } from './pl.js';
import { claimDigest, commit, decodeScalar, generateKey, hashHex, hashScalar, proveComparison, scalarHex, sign, verify, verifyComparison } from './veil-crypto.js';

const st = (name, ...args) => new Struct(name, args);
const COMMITMENT = 'veil:commitment';
const COMPARISONS = new Map([['<', 'lt'], ['=<', 'le'], ['>', 'gt'], ['>=', 'ge']]);
const SYMBOLS = { lt: '<', le: '=<', gt: '>', ge: '>=' };
const FLIP = { lt: 'gt', le: 'ge', gt: 'lt', ge: 'le' };
const SECTIONS = ['issuer', 'key', 'claims', 'rules', 'credentials', 'policy', 'disclose', 'nonce', 'trust'];
const MAX_DEPTH = 32, MAX_PROOFS = 64;

function fail(file, line, message) {
  throw new EyemindError(`${file}: line ${line}: Veil: ${message}`);
}

// ------------------------------------------------------------ Documents

// The sections of a document: a line "name:" at the start opens one, its
// text running to the next; whole-line % comments are skipped.
function readSections(text, file) {
  const sections = new Map();
  let current = null;
  String(text).split(/\r?\n/).forEach((raw, k) => {
    const line = k + 1;
    if (!raw.trim() || /^\s*%/.test(raw)) return;
    const header = /^([a-z]+):(.*)$/.exec(raw);
    if (header) {
      if (!SECTIONS.includes(header[1])) fail(file, line, `"${header[1]}:" is not a Veil section; the sections are ${SECTIONS.join(', ')}`);
      if (sections.has(header[1])) fail(file, line, `the section ${header[1]} is given twice`);
      sections.set(header[1], current = { line, lines: [] });
      if (header[2].trim()) current.lines.push({ text: header[2].trim(), line });
    } else {
      if (!current) fail(file, line, 'a line comes before any section');
      current.lines.push({ text: raw.trim(), line });
    }
  });
  return sections;
}

// The Prolog statements of a section, read with their own line numbers.
function statements(section, file) {
  const lines = [];
  for (const { text, line } of section.lines) lines[line - 1] = text;
  const text = Array.from({ length: lines.length }, (_, i) => lines[i] ?? '').join('\n');
  const parser = new Parser(new Reader(text, file).tokens(), file);
  const out = [];
  for (let s; (s = parser.statement()) !== null;) out.push(s);
  return out;
}

// A section of one value, such as a name or a quoted text.
function single(sections, name, file, { quoted = false } = {}) {
  const section = sections.get(name);
  if (!section) return null;
  if (section.lines.length !== 1) fail(file, section.line, `the section ${name} has one value`);
  const { text, line } = section.lines[0];
  if (!quoted) return text.replace(/\.$/, '');
  const match = /^"((?:[^"\\]|\\.)*)"\.?$/.exec(text);
  if (!match) fail(file, line, `the ${name} is a quoted text, such as "a demo seed"`);
  return match[1].replace(/\\(.)/g, '$1');
}

// ------------------------------------------------------------ Terms

const isCommitment = (t) => t instanceof Struct && t.name === COMMITMENT && t.args.length === 1;
function resolve(term, s) {
  while (term instanceof Var && s.has(term)) term = s.get(term);
  if (term instanceof Struct && !isCommitment(term)) return new Struct(term.name, term.args.map((a) => resolve(a, s)));
  return term;
}
function unify(a, b, s) {
  a = resolve(a, s); b = resolve(b, s);
  if (a instanceof Var) return a === b ? s : new Map(s).set(a, b);
  if (b instanceof Var) return new Map(s).set(b, a);
  if (a instanceof Struct && b instanceof Struct) {
    if (a.name !== b.name || a.args.length !== b.args.length) return null;
    for (let i = 0; i < a.args.length && s; i++) s = unify(a.args[i], b.args[i], s);
    return s;
  }
  return a === b ? s : null;
}
const ground = (t) => !(t instanceof Var) && (!(t instanceof Struct) || t.args.every(ground));
const hasCommitment = (t) => isCommitment(t) || (t instanceof Struct && t.args.some(hasCommitment));
function rename(term, map) {
  if (term instanceof Var) {
    if (!map.has(term)) map.set(term, new Var(`V${map.size}`));
    return map.get(term);
  }
  return term instanceof Struct ? new Struct(term.name, term.args.map((a) => rename(a, map))) : term;
}
const conjuncts = (t) => t instanceof Struct && t.name === ',' && t.args.length === 2 ? [...conjuncts(t.args[0]), ...conjuncts(t.args[1])] : [t];
const text = (t) => writePlTerm(t);
const predicate = (t) => t instanceof Struct ? t.name : String(t);

// A term as an observer sees it: committed integers as variables V1, V2, ...
function shown(term, names) {
  if (isCommitment(term)) {
    if (!names.has(term.args[0])) names.set(term.args[0], `V${names.size + 1}`);
    return new Var(names.get(term.args[0]));
  }
  return term instanceof Struct ? new Struct(term.name, term.args.map((a) => shown(a, names))) : term;
}

// The rules of a document: each { head, body, line }, and their hash, over
// the clauses' text with variables named in order of appearance.
function readRules(sections, file) {
  const section = sections.get('rules');
  if (!section) return null;
  const rules = statements(section, file).map(({ term, line }) => {
    const rule = term instanceof Struct && term.name === ':-' && term.args.length === 2;
    const head = rule ? term.args[0] : term, body = rule ? conjuncts(term.args[1]) : [];
    if (!(head instanceof Struct) && typeof head !== 'string') fail(file, line, `a rule concludes a term, not ${text(head)}`);
    return { head, body, line };
  });
  const canonical = rules.map(({ head, body }) => {
    const names = new Map();
    return text(body.length ? st(':-', rename(head, names), body.map((g) => rename(g, names)).reduce((a, b) => st(',', a, b))) : rename(head, names));
  }).join('\n');
  return { rules, hash: hashHex('veil/rules', canonical) };
}

// ------------------------------------------------------------ Issuing

// The key of an issuer, derived from its document's seed, so that a demo
// issues the same credential every time; a real issuer keeps its seed secret.
const keyOf = (seed) => generateKey(hashScalar('veil/key', seed));
const signed = (credential) => JSON.stringify([credential.issuer, credential.key, credential.holder, credential.digests]);

// The holder's copy of a credential: the signed digests, and for each claim
// its text, its committed form, its salt and the openings of its commitments.
function issue(sections, file) {
  const issuer = single(sections, 'issuer', file);
  if (!/^[a-z][a-z0-9_-]*$/.test(issuer ?? '')) fail(file, sections.get('issuer')?.line ?? 1, 'an issuer document names its issuer: "issuer: tax-office"');
  const seed = single(sections, 'key', file, { quoted: true });
  if (seed === null) fail(file, sections.get('issuer').line, 'an issuer document has a key: section with the seed of its key');
  const key = keyOf(seed);
  let holder = null;
  const claims = statements(sections.get('claims'), file).map(({ term, line }, i) => {
    if (!(term instanceof Struct) || !ground(term) || term.name === ':-') fail(file, line, `a claim is a ground fact, not ${text(term)}`);
    if (typeof term.args[0] !== 'string') fail(file, line, `a claim names its holder first, as in income(ana, 18000)`);
    if (holder !== null && term.args[0] !== holder) fail(file, line, `one credential is about one holder; ${term.args[0]} is not ${holder}`);
    holder = term.args[0];
    const claim = text(term), openings = [];
    const form = new Struct(term.name, term.args.map((arg, position) => {
      if (typeof arg !== 'bigint') return arg;
      const blinding = hashScalar('veil/blinding', key.secret, claim, position, i);
      openings.push({ position, value: String(arg), blinding: scalarHex(blinding) });
      return st(COMMITMENT, commit(arg, blinding).encode());
    }));
    const salt = hashHex('veil/salt', key.secret, claim, i).slice(0, 32);
    return { claim, form: text(form), salt, openings, digest: claimDigest(salt, text(form)) };
  });
  const credential = { '@type': 'VeilCredential', issuer, key: key.public, holder, digests: claims.map((c) => c.digest) };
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
    const rule = rules[step?.rule];
    if (!rule || !Array.isArray(step.body) || step.body.length !== rule.body.length) throw new EyemindError(`${where} does not cite a rule and one reference per condition`);
    const names = new Map(), head = rename(rule.head, names), body = rule.body.map((g) => rename(g, names));
    let s = new Map();
    const deferred = [];
    body.forEach((literal, i) => {
      const ref = step.body[i];
      if (ref === 'compare') {
        if (!(literal instanceof Struct && COMPARISONS.has(literal.name) && literal.args.length === 2)) throw new EyemindError(`${where}: condition ${i + 1} is not a comparison`);
        deferred.push(literal);
        return;
      }
      const statement = Number.isInteger(ref?.claim) ? statements[ref.claim] : Number.isInteger(ref?.step) && ref.step < k ? conclusions[ref.step] : undefined;
      if (statement === undefined) throw new EyemindError(`${where}: condition ${i + 1} cites nothing it may cite`);
      if (Number.isInteger(ref.claim)) used.add(ref.claim); else cited.add(ref.step);
      s = unify(literal, statement, s);
      if (!s) throw new EyemindError(`${where}: condition ${i + 1} does not match what it cites`);
    });
    for (const literal of deferred) {
      const op = COMPARISONS.get(literal.name), [a, b] = literal.args.map((x) => resolve(x, s));
      if (typeof a === 'bigint' && typeof b === 'bigint') {
        if (!{ lt: a < b, le: a <= b, gt: a > b, ge: a >= b }[op]) throw new EyemindError(`${where}: ${a} ${SYMBOLS[op]} ${b} does not hold`);
      } else if (isCommitment(a) && typeof b === 'bigint') needs.push({ op, commitment: a.args[0], bound: b });
      else if (typeof a === 'bigint' && isCommitment(b)) needs.push({ op: FLIP[op], commitment: b.args[0], bound: a });
      else throw new EyemindError(`${where}: a comparison needs an integer on one side and an integer or a hidden integer on the other`);
    }
    const conclusion = resolve(head, s);
    if (!ground(conclusion)) throw new EyemindError(`${where}: its conclusion ${text(conclusion)} is not ground`);
    if (hasCommitment(conclusion)) throw new EyemindError(`${where}: its conclusion would carry a hidden value`);
    conclusions.push(conclusion);
  });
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

const context = (nonce, rulesHash, commitment) => hashHex('veil/context', nonce, rulesHash, commitment);

// ------------------------------------------------------------ Presenting

// The holder's facts: each claim of each credential, checked against its
// signed digest and the openings of its commitments.
function holderFacts(credentials) {
  return credentials.flatMap((credential, c) => {
    if (!verify(credential.key, signed(credential), credential.signature)) throw new EyemindError(`Veil: the credential of ${credential.issuer} has no valid signature`);
    return (credential.claims ?? []).map((claim, j) => {
      if (claimDigest(claim.salt, claim.form) !== credential.digests[j]) throw new EyemindError(`Veil: claim ${j + 1} of ${credential.issuer} does not match its digest`);
      const clear = termOf(claim.claim), form = termOf(claim.form);
      for (const { position, value, blinding } of claim.openings) {
        const C = form.args[position];
        if (!isCommitment(C) || commit(BigInt(value), decodeScalar(blinding)).encode() !== C.args[0]) {
          throw new EyemindError(`Veil: claim ${j + 1} of ${credential.issuer} does not open its commitment`);
        }
      }
      return { credential: c, index: j, clear, form, claim };
    });
  });
}

function termOf(source) {
  const { term } = new Parser(new Reader(`${source}.`, 'claim').tokens(), 'claim').statement();
  return term;
}

// Every proof of a goal from the rules and the holder's claims, each a tree
// of { kind: 'claim', fact }, { kind: 'rule', rule, children } and
// { kind: 'compare' } nodes, found with the claims' clear values.
function* solve(goal, s, depth, rules, facts) {
  if (depth > MAX_DEPTH) return;
  const g = resolve(goal, s);
  if (g instanceof Struct && COMPARISONS.has(g.name) && g.args.length === 2) {
    const [a, b] = g.args, op = COMPARISONS.get(g.name);
    if (typeof a === 'bigint' && typeof b === 'bigint' && { lt: a < b, le: a <= b, gt: a > b, ge: a >= b }[op]) yield [s, { kind: 'compare' }];
    return;
  }
  for (const fact of facts) {
    const t = unify(g, fact.clear, s);
    if (t) yield [t, { kind: 'claim', fact }];
  }
  for (const [i, rule] of rules.entries()) {
    const names = new Map(), head = rename(rule.head, names), body = rule.body.map((b) => rename(b, names));
    const t = unify(g, head, s);
    if (t) for (const [u, children] of solveAll(body, t, depth + 1, rules, facts)) yield [u, { kind: 'rule', rule: i, children }];
  }
}
function* solveAll(goals, s, depth, rules, facts) {
  if (!goals.length) { yield [s, []]; return; }
  for (const [t, node] of solve(goals[0], s, depth, rules, facts)) {
    for (const [u, rest] of solveAll(goals.slice(1), t, depth, rules, facts)) yield [u, [node, ...rest]];
  }
}

// A proof tree as a presentation's claims, steps and root, children first.
function flatten(tree) {
  const claims = [], steps = [];
  const ref = (node) => {
    if (node.kind === 'compare') return 'compare';
    if (node.kind === 'claim') {
      let i = claims.indexOf(node.fact);
      if (i < 0) i = claims.push(node.fact) - 1;
      return { claim: i };
    }
    const body = node.children.map(ref);
    return { step: steps.push({ rule: node.rule, body }) - 1 };
  };
  return { claims, steps, root: ref(tree) };
}

// The policy of a holder: the predicates never revealed, and never used.
function readPolicy(sections, file) {
  const policy = { hide: new Set(), avoid: new Set() };
  for (const { text: line, line: at } of sections.get('policy')?.lines ?? []) {
    const rule = /^never (reveal|use) (.+?)\.?$/.exec(line);
    if (!rule) fail(file, at, `a policy line is "never reveal PREDICATE, ..." or "never use PREDICATE, ..."`);
    for (const name of rule[2].split(',').map((n) => n.trim())) {
      if (!/^[a-z][A-Za-z0-9_]*$/.test(name)) fail(file, at, `"${name}" is not a predicate name`);
      policy[rule[1] === 'reveal' ? 'hide' : 'avoid'].add(name);
    }
  }
  return policy;
}

// The holder's presentation of a disclosed goal: the proof the policy allows
// that discloses least, with a report of every proof considered.
function present(sections, file, io, given) {
  const ruleSet = readRules(sections, file);
  if (!ruleSet) fail(file, 1, 'a holder document has a rules: section');
  const disclosed = statements(sections.get('disclose'), file);
  if (disclosed.length !== 1 || !ground(disclosed[0].term)) fail(file, sections.get('disclose').line, 'disclose: names one ground goal');
  const goal = disclosed[0].term;
  const nonce = single(sections, 'nonce', file, { quoted: true }) ?? '';
  const policy = readPolicy(sections, file);
  // A credential is read from the inputs of the run, or else from its file,
  // relative to the document.
  const credentials = (sections.get('credentials')?.lines ?? []).flatMap(({ text: names, line }) => names.split(/[\s,]+/).filter(Boolean).map((name) => {
    const dir = String(file).includes('/') ? String(file).slice(0, String(file).lastIndexOf('/') + 1) : '';
    const supplied = [...given].find(([path]) => path === dir + name || path === name || path.endsWith(`/${name}`))?.[1];
    if (supplied === undefined && !io?.readFile) fail(file, line, `reading the credential ${name} needs file access; give it as an input`);
    try { return JSON.parse(supplied ?? io.readFile(dir + name)); } catch (error) { return fail(file, line, `cannot read the credential ${name}: ${error.message}`); }
  }));
  const facts = holderFacts(credentials);
  const report = [`% Veil: disclosing ${text(goal)}`], candidates = [];
  let n = 0;
  for (const [, tree] of solve(goal, new Map(), 0, ruleSet.rules, facts)) {
    if (++n > MAX_PROOFS) break;
    const plan = flatten(tree), label = `proof ${n}`;
    const avoided = plan.claims.find((fact) => policy.avoid.has(predicate(fact.clear)));
    if (avoided) { report.push(`% ${label}: not allowed; it uses ${text(avoided.clear)}, and the policy never uses ${predicate(avoided.clear)}`); continue; }
    const bare = plan.claims.find((fact) => policy.hide.has(predicate(fact.clear)) && !fact.claim.openings.length);
    if (bare) { report.push(`% ${label}: not allowed; ${text(bare.clear)} has no integer to hide, and the policy never reveals ${predicate(bare.clear)}`); continue; }
    const hidden = plan.claims.map((fact) => policy.hide.has(predicate(fact.clear)));
    const views = plan.claims.map((fact, i) => hidden[i] ? fact.form : fact.clear);
    let derived;
    try {
      derived = derive(ruleSet.rules, plan.steps, plan.root, views);
    } catch (error) {
      report.push(`% ${label}: not allowed; with ${plan.claims.filter((_, i) => hidden[i]).map((f) => predicate(f.clear)).join(', ')} hidden, ${error.message}`);
      continue;
    }
    const issuers = plan.claims.map((fact) => credentials[fact.credential].issuer);
    const learned = leakage(derived.conclusion, views, issuers, derived.needs);
    report.push(`% ${label}: allowed; a verifier learns ${learned.length - 1} thing${learned.length === 2 ? '' : 's'} besides the conclusion`);
    candidates.push({ plan, hidden, derived, learned, label });
  }
  if (!n) report.push('% no proof of the goal follows from the rules and the credentials');
  if (!candidates.length) throw new EyemindError(`${file}: Veil: no proof of ${text(goal)} is allowed by the policy\n${report.join('\n')}`);
  const best = candidates.reduce((a, b) => b.learned.length < a.learned.length ? b : a);
  report.push(`% presenting ${best.label}; a verifier learns:`, ...best.learned.map((line) => `%   ${line}`));
  // The used credentials, without the holder's secrets, and the claims as a
  // verifier sees them: hidden ones as committed forms, revealed ones opened.
  const used = [...new Set(best.plan.claims.map((fact) => fact.credential))];
  const comparisons = best.derived.needs.map(({ op, commitment, bound }) => {
    const owner = best.plan.claims.find((fact) => fact.claim.openings.some((o) => commit(BigInt(o.value), decodeScalar(o.blinding)).encode() === commitment));
    const opening = owner.claim.openings.find((o) => commit(BigInt(o.value), decodeScalar(o.blinding)).encode() === commitment);
    return proveComparison(op, BigInt(opening.value), decodeScalar(opening.blinding), bound, context(nonce, ruleSet.hash, commitment));
  });
  return {
    '@type': 'VeilPresentation',
    conclusion: text(best.derived.conclusion),
    rules: ruleSet.hash,
    nonce,
    credentials: used.map((c) => { const { claims, ...shown_ } = credentials[c]; return shown_; }),
    claims: best.plan.claims.map((fact, i) => ({
      credential: used.indexOf(fact.credential), index: fact.index, salt: fact.claim.salt, form: fact.claim.form,
      ...(best.hidden[i] ? {} : { openings: fact.claim.openings }),
    })),
    steps: best.plan.steps,
    root: best.plan.root,
    comparisons,
    report,
  };
}

// ------------------------------------------------------------ Verifying

// The issuers a verifier trusts: "NAME KEY for PREDICATE, ...", or without
// "for ..." for every predicate.
function readTrust(sections, file) {
  const trust = new Map();
  for (const { text: line, line: at } of sections.get('trust').lines) {
    const entry = /^([a-z][a-z0-9_-]*)\s+([0-9a-f]{64})(?:\s+for\s+(.+?))?\.?$/.exec(line);
    if (!entry) fail(file, at, 'a trust line is "ISSUER KEY for PREDICATE, ...", with the issuer\'s public key in hex');
    trust.set(entry[1], { key: entry[2], predicates: entry[3] ? new Set(entry[3].split(',').map((p) => p.trim())) : null });
  }
  return trust;
}

// Check a presentation against the verifier's rules, trust and nonce:
// { valid, lines }, never searching for a proof the presentation lacks.
export function verifyPresentation(sections, file, document) {
  // A mistake in the verifier's own document is an error, not a verdict.
  const ruleSet = readRules(sections, file);
  if (!ruleSet) fail(file, 1, 'a verifier document has a rules: section');
  const trust = readTrust(sections, file);
  const nonce = single(sections, 'nonce', file, { quoted: true }) ?? '';
  const lines = [];
  try {
    let p;
    try { p = JSON.parse(document); } catch { throw new EyemindError('the presentation is not JSON'); }
    if (p?.['@type'] !== 'VeilPresentation') throw new EyemindError('the document is not a Veil presentation');
    if (p.rules !== ruleSet.hash) throw new EyemindError('the presentation was made under other rules');
    if (p.nonce !== nonce) throw new EyemindError(`the presentation answers the nonce "${p.nonce}", not "${nonce}"`);
    const credentials = p.credentials ?? [];
    credentials.forEach((credential) => {
      const trusted = trust.get(credential.issuer);
      if (!trusted) throw new EyemindError(`the issuer ${credential.issuer} is not trusted`);
      if (trusted.key !== credential.key) throw new EyemindError(`the credential of ${credential.issuer} is signed with another key than the trusted one`);
      if (!verify(credential.key, signed(credential), credential.signature)) throw new EyemindError(`the credential of ${credential.issuer} has no valid signature`);
    });
    const issuers = [];
    const views = (p.claims ?? []).map((claim, i) => {
      const credential = credentials[claim.credential];
      if (!credential || claimDigest(claim.salt, claim.form) !== credential.digests[claim.index]) throw new EyemindError(`claim ${i + 1} is not one its credential signs`);
      const form = termOf(claim.form);
      if (!(form instanceof Struct) || form.args[0] !== credential.holder) throw new EyemindError(`claim ${i + 1} is not about the credential's holder`);
      const allowed = trust.get(credential.issuer).predicates;
      if (allowed && !allowed.has(form.name)) throw new EyemindError(`${credential.issuer} is not trusted for ${form.name}`);
      issuers.push(credential.issuer);
      if (!claim.openings) return form;
      const args = [...form.args];
      for (const { position, value, blinding } of claim.openings) {
        if (!isCommitment(args[position]) || commit(BigInt(value), decodeScalar(blinding)).encode() !== args[position].args[0]) throw new EyemindError(`claim ${i + 1} does not open its commitment`);
        args[position] = BigInt(value);
      }
      if (args.some(isCommitment)) throw new EyemindError(`claim ${i + 1} opens only some of its commitments`);
      return new Struct(form.name, args);
    });
    const { conclusion, needs } = derive(ruleSet.rules, p.steps ?? [], p.root, views);
    if (text(conclusion) !== p.conclusion) throw new EyemindError(`the steps conclude ${text(conclusion)}, not ${p.conclusion}`);
    const proofs = p.comparisons ?? [];
    if (proofs.length !== needs.length) throw new EyemindError(`the steps need ${needs.length} range proofs, and the presentation has ${proofs.length}`);
    needs.forEach(({ op, commitment, bound }, i) => {
      const proof = proofs[i];
      if (proof.op !== op || proof.commitment !== commitment || proof.bound !== String(bound) || !verifyComparison(proof, context(nonce, ruleSet.hash, commitment))) {
        throw new EyemindError(`range proof ${i + 1} does not show that a hidden value is ${SYMBOLS[op]} ${bound}`);
      }
    });
    const resting = [...new Set(issuers)].map((issuer) => `${issuer} (${[...new Set(views.filter((_, i) => issuers[i] === issuer).map(predicate))].join(', ')})`);
    lines.push('% Veil presentation: checked.', `% conclusion: ${text(conclusion)}`, `% resting on: ${resting.join(', ')}`, '% a verifier learns:',
      ...leakage(conclusion, views, issuers, needs).map((line) => `%   ${line}`));
    return { valid: true, lines };
  } catch (error) {
    if (!(error instanceof EyemindError)) throw error;
    return { valid: false, lines: [`% Veil presentation: not checked: ${error.message.replace(/^.*?Veil: /, '')}`] };
  }
}

// ------------------------------------------------------------ Loading

// A .veil document as loaded for a run: its kind, the output a run writes,
// and, for a verifier's document, the check of a presentation.
export function loadVeil(text, file, io = null, given = new Map()) {
  const sections = readSections(text, file);
  const roles = ['claims', 'disclose', 'trust'].filter((role) => sections.has(role));
  if (roles.length !== 1) fail(file, 1, 'a Veil document has exactly one of claims: (an issuer), disclose: (a holder) and trust: (a verifier)');
  const [role] = roles;
  return {
    kind: 'veil', role,
    output: () => {
      if (role === 'trust') throw new EyemindError(`${file}: Veil: a verifier's document checks a presentation; give it with --check-proof PRESENTATION`);
      return `${JSON.stringify(role === 'claims' ? issue(sections, file) : present(sections, file, io, given), null, 2)}\n`;
    },
    verify: (document) => {
      if (role !== 'trust') throw new EyemindError(`${file}: Veil: --check-proof checks a presentation against a verifier's document, with a trust: section`);
      const { valid, lines } = verifyPresentation(sections, file, document);
      return { valid, text: `${lines.join('\n')}\n` };
    },
  };
}
