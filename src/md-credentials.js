// Pages that sign facts, present what follows from them, or check that
// (MD-SPEC Section 8): the Issue, Present and Verify statements of LS-SPEC
// Section 24 as ## Credential, ## Presentation and ## Verification. The page
// becomes the facts and backward rules of an LS program, and the documents
// it writes and reads are those of LS, whichever language made them.
import { credentialRequest } from './credentials.js';
import { escape, linked, literal } from './md.js';
import { fields } from './md-lines.js';
import { Program, Source } from './program.js';
import { EyemindError, Struct, Var, isGround } from './terms.js';

const fail = ({ file, line }, message) => { throw new EyemindError(`${file}: line ${line}: Logic Markdown: ${message}`); };

// The items of each section: the field of the LS statement and whether it is required.
const ITEMS = {
  Credential: { issuer: ['issuer', true], 'holder key': ['holderKey', true], 'valid from': ['validFrom', true], 'valid until': ['validUntil', true], seed: ['seed', false] },
  Presentation: { audience: ['audience', true], nonce: ['nonce', true], hide: ['neverReveal', false], 'never use': ['neverUse', false], seed: ['seed', false], at: ['at', false] },
  Verification: { audience: ['audience', true], nonce: ['nonce', true], trust: ['trust', true], 'revocation list': ['revocation', false], at: ['at', false] },
};
const STATEMENTS = { Credential: 'Issue', Presentation: 'Present', Verification: 'Verify' };
const COMPARED = new Map([['<', 'lt'], ['<=', 'le'], ['>', 'gt'], ['>=', 'ge']]);
const LINEAR = new Set(['add', 'sub', 'mul']);

// The names after hide, never use or trust, separated by commas.
const listed = (text) => text.split(',').map((name) => name.trim());

function settings(section, items) {
  const config = {}, trust = [], lists = [], lines = new Map();
  for (const { text, at } of items) {
    const [, field, value] = /^([a-z ]+?)\s*:\s*(\S.*)$/.exec(text) ?? [];
    if (!Object.hasOwn(ITEMS[section], field ?? '')) fail(at, `## ${section} has items such as - ${Object.keys(ITEMS[section])[0]}: value, for ${Object.keys(ITEMS[section]).join(', ')}`);
    const [name] = ITEMS[section][field];
    if (name === 'trust') {
      const [issuer, key, ...predicates] = listed(value);
      if (!/^[0-9a-f]{64}$/.test(key ?? '')) fail(at, 'write - trust: issuer, public key, and after them the relations it may sign, if not all');
      trust.push({ issuer, key, ...(predicates.length && { predicates }) });
    } else if (name === 'revocation') lists.push(...listed(value).map((issuer) => ({ issuer, at })));
    else {
      if (Object.hasOwn(config, name)) fail(at, `write ${field} once`);
      config[name] = name === 'neverReveal' || name === 'neverUse' ? listed(value) : value;
    }
    lines.set(name, at);
  }
  for (const [field, [name, required]] of Object.entries(ITEMS[section])) {
    if (required && !lines.has(name)) fail(items.at, `## ${section} needs an item - ${field}: value`);
  }
  for (const { issuer, at } of lists) {
    const entry = trust.find((entry) => entry.issuer === issuer);
    if (!entry) fail(at, `the revocation list of ${issuer} needs an item - trust for it`);
    entry.revocation = true;
  }
  if (section === 'Verification') config.trust = trust;
  return { config: { '@type': STATEMENTS[section], ...config }, lines };
}

// A value of a signed fact, or of a rule about it. Only integers can be hidden
// and compared, so a number of another kind would be shown to everybody.
function value(term, at) {
  if (typeof term === 'string' || typeof term === 'bigint' || term instanceof Var) return term;
  if (term instanceof Struct && term.name === 'iri') return term;
  fail(at, 'signed facts hold text, web addresses and whole numbers; write a date as a year, or as 20010514');
}
const relation = ({ name, args, at }) => {
  if (name.includes(':')) fail(at, 'a signed fact, and a rule about it, uses a relation with a name and not with an address');
  return new Struct(name, args.map((arg) => value(arg, at)));
};

function operand(term, at) {
  if (typeof term === 'bigint' || term instanceof Var) return term;
  if (term instanceof Struct && LINEAR.has(term.name)) return new Struct(term.name, term.args.map((arg) => operand(arg, at)));
  fail(at, 'a comparison here is about whole numbers, with +, - and *');
}

function clause({ at, heads, bounds, positive, negative, denied, tests, sums, totals, some, variables }) {
  if (heads.length !== 1 || heads[0].never || bounds.length || negative.length || denied.length || sums.length || totals.length || some.size || positive.some(({ asks }) => asks)) {
    fail(at, 'a rule about signed facts has one relation as its heading, and relations and comparisons as conditions');
  }
  const known = new Set(positive.flatMap(({ args }) => args));
  for (const [label, variable] of variables) if (!known.has(variable)) fail(at, `${label} needs a positive body relation`);
  const compared = tests.map(({ symbol, left, right, at }) => {
    if (!COMPARED.has(symbol)) fail(at, 'compare signed facts with <, <=, > or >=');
    return new Struct(COMPARED.get(symbol), [left, right].map((side) => operand(side.value, at)));
  });
  return new Source('backward', relation(heads[0]), [...positive.map(relation), ...compared], at.line, at.file);
}

// The request of pages with one of the three sections, and the JSON documents beside them.
export function credentialPages(data, documents) {
  const { facts, rules, questions, checks, expectations, relations, roles, labels } = data;
  const [[section, items], another] = [...roles];
  if (another) fail(another[1].at, `use one of ## Credential, ## Presentation and ## Verification in a run, not ## ${section} as well`);
  const at = items.at;
  if (relations.some(({ name, iri }) => name !== iri) || checks.length || expectations.length) fail(at, `## ${section} goes with facts, rules and a question, not with ## Data, ## Checks or ## Expectations`);
  const { config, lines } = settings(section, items);
  const sources = facts.map((fact) => new Source('fact', relation(fact), [], fact.at.line, fact.at.file));
  if (section === 'Credential') {
    if (rules.length || questions.length) fail(at, 'a credential signs the facts of its page, without rules and questions');
    if (!facts.length) fail(at, 'list the facts to sign under ## Facts');
  } else {
    sources.push(...rules.map(clause));
    if (questions.length !== 1) fail(at, `## ${section} needs exactly one question under ## Questions`);
    const [{ goal }] = questions, query = relation(goal);
    if (goal.asks || !isGround(query)) fail(goal.at, 'the question of a presentation is one relation without variables');
    // A misspelled name would hide nothing, and nobody would notice.
    const used = new Set([query, ...sources.flatMap(({ body }) => body)].map(({ name }) => name));
    for (const field of ['neverReveal', 'neverUse']) {
      for (const name of config[field] ?? []) if (!used.has(name)) fail(lines.get(field), `no rule or question uses the relation ${name}`);
    }
    sources.push(new Source('query', 'true', [query], goal.at.line, goal.at.file));
  }
  const program = new Program(sources);
  return { kind: 'md', program, prefixes: {}, compiled: { labels }, request: credentialRequest(program, config, documents, items.at.file) };
}

const show = (term) => {
  if (term instanceof Var) return '?' + term.name;
  if (term instanceof Struct && term.name === 'iri') return linked(term.args[0]);
  if (term instanceof Struct) return `${escape(term.name)}(${term.args.map(show).join(', ')})`;
  return escape(literal(term));
};

// The report of a verification as Logic Markdown.
export function checkReport({ valid, reason, learned }) {
  if (!valid) return `# Presentation check\n\nThe presentation is **not valid**, so it establishes nothing.\n\n## Failures\n\n- ${escape(reason)}\n`;
  const { conclusion, claims, comparisons, holderKey, at, revocation } = learned;
  const lines = ['# Presentation check', '', 'The presentation is **checked**. The answer follows from the rules and the signed facts.', '',
    '## Answers', '', `### ${show(conclusion)}`, '', 'Yes.'];
  if (claims.length) {
    lines.push('', '## What the verifier learns', '', ...claims.map(([claim, issuer]) => `- ${show(claim)}, signed by ${issuer}`),
      ...comparisons.map((text) => '- ' + escape(text.replace(/V\d+/g, '?$&').replace('=<', '<='))),
      '', '## What was checked', '', `- The holder of the key ${holderKey} signed this presentation.`, `- Every credential is valid at ${at}.`,
      ...revocation.map(([issuer, checked]) => `- ${checked ? `The revocation list of ${issuer} does not have its credential.` : `No revocation list of ${issuer} was asked for.`}`));
  }
  return lines.join('\n') + '\n';
}
