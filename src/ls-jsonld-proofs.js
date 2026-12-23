// Proofs and check reports as Logic Script in JSON-LD documents.
//
// A LS in JSON-LD proof holds the statements of an LS proof document, in their order:
// claims, steps, listings of derived facts and call tables, each term in its
// canonical text with the variable names the document gives it. Reading a
// LS in JSON-LD proof gives back that LS proof document, which the LS checker checks,
// so a LS in JSON-LD proof establishes exactly what its LS proof does. Each term is
// read on its own and written again before the statement is put together,
// so no text inside a term can change the shape of a statement. A check
// report holds the fields of the LS check report and its EARL outcome.
import { LS_JSONLD, LS_JSONLD_CONTEXT_URL } from './jsonld-rules.js';
import { checkReport } from './proof.js';
import { readTerm, readTerms } from './reader.js';
import { EyemindError, isTerm, properListItems } from './terms.js';
import { quote, write } from './writer.js';

const PLAIN_KEY = /^[A-Za-z_][A-Za-z0-9_]*$/;

// The keys each kind of statement has, besides @type.
const FIELDS = {
  Claim: ['term'],
  Statement: ['term'],
  Step: ['fact', 'by', 'bindings', 'uses'],
  Listing: ['pattern', 'facts'],
  CallTable: ['goal', 'answers'],
};

// The LS in JSON-LD proof of an LS proof document.
export function proofToLsJson(document) {
  const statements = readTerms(document).map(([term]) => statementOf(term));
  return { '@context': LS_JSONLD_CONTEXT_URL, '@type': 'Proof', statements };
}

function statementOf(term) {
  if (isTerm(term, 'step', 4)) {
    const [goal, by, bindingList, useList] = term.args;
    const bindings = properListItems(bindingList);
    const uses = properListItems(useList);
    if (bindings !== null && uses !== null && bindings.every((pair) => isTerm(pair, '=', 2) && typeof pair.args[0] === 'string')) {
      return {
        '@type': 'Step', fact: write(goal), by: write(by),
        bindings: bindings.map(({ args: [name, value] }) => ({ variable: name, value: write(value) })),
        uses: uses.map((use) => write(use)),
      };
    }
  } else if (isTerm(term, 'derived', 2) || isTerm(term, 'called', 2)) {
    const items = properListItems(term.args[1]);
    if (items !== null) {
      return term.name === 'derived'
        ? { '@type': 'Listing', pattern: write(term.args[0]), facts: items.map((item) => write(item)) }
        : { '@type': 'CallTable', goal: write(term.args[0]), answers: items.map((item) => write(item)) };
    }
  }
  // A claim, and any statement a proof holds that has no other form here,
  // such as a malformed step, stays whole and reads back as itself.
  const kind = isTerm(term, 'step', 4) || isTerm(term, 'derived', 2) || isTerm(term, 'called', 2) ? 'Statement' : 'Claim';
  return { '@type': kind, term: write(term) };
}

// Whether a text is a LS in JSON-LD proof: a JSON object of type Proof.
export function isLsJsonProof(text) {
  if (!/^\s*\{/.test(text)) return false;
  try {
    return JSON.parse(text)?.['@type'] === 'Proof';
  } catch {
    return false;
  }
}

// The LS proof document a LS in JSON-LD proof holds.
export function lsJsonToProof(source) {
  let document;
  try {
    document = typeof source === 'string' ? JSON.parse(source) : source;
  } catch (error) {
    throw new EyemindError(`a LS in JSON-LD proof must be JSON: ${error.message}`);
  }
  if (document === null || typeof document !== 'object' || Array.isArray(document)) throw new EyemindError('a LS in JSON-LD proof must be a JSON object');
  const extra = Object.keys(document).filter((name) => !['@context', '@type', 'statements'].includes(name));
  if (extra.length) throw new EyemindError(`a LS in JSON-LD proof has no field ${extra[0]}`);
  if (document['@context'] !== LS_JSONLD_CONTEXT_URL) throw new EyemindError(`a LS in JSON-LD proof's @context must be ${LS_JSONLD_CONTEXT_URL}`);
  if (document['@type'] !== 'Proof') throw new EyemindError('a LS in JSON-LD proof must have the @type Proof');
  if (!Array.isArray(document.statements)) throw new EyemindError('a LS in JSON-LD proof must have an array of statements');
  // A proof repeats its facts, in steps, uses and listings: read each once.
  const known = new Map();
  return document.statements.map((statement, index) => statementText(statement, index + 1, known)).join('\n') + '\n';
}

function statementText(statement, number, known) {
  const where = `statement ${number} of a LS in JSON-LD proof`;
  if (statement === null || typeof statement !== 'object' || Array.isArray(statement)) throw new EyemindError(`${where} must be an object`);
  const kind = statement['@type'];
  const fields = FIELDS[kind];
  if (!fields) throw new EyemindError(`${where} must have the @type Claim, Step, Listing, CallTable or Statement`);
  const names = Object.keys(statement).filter((name) => name !== '@type');
  const odd = names.find((name) => !fields.includes(name)) ?? fields.find((name) => !names.includes(name));
  if (odd !== undefined) throw new EyemindError(`${where}, a ${kind}, must have exactly the fields ${fields.join(', ')}`);
  const term = (text) => {
    let canonical = known.get(text);
    if (canonical === undefined) known.set(text, canonical = termText(text, where));
    return canonical;
  };
  const terms = (list, name) => {
    if (!Array.isArray(list)) throw new EyemindError(`${where}: ${name} must be an array`);
    return list.map(term).join(', ');
  };
  if (kind === 'Claim' || kind === 'Statement') return term(statement.term);
  if (kind === 'Listing') return `derived(${term(statement.pattern)}, [${terms(statement.facts, 'facts')}])`;
  if (kind === 'CallTable') return `called(${term(statement.goal)}, [${terms(statement.answers, 'answers')}])`;
  if (!Array.isArray(statement.bindings)) throw new EyemindError(`${where}: bindings must be an array`);
  const bindings = statement.bindings.map((binding) => {
    const keys = binding !== null && typeof binding === 'object' ? Object.keys(binding).sort().join() : '';
    if (keys !== 'value,variable' || typeof binding.variable !== 'string') {
      throw new EyemindError(`${where}: each binding must be an object with a variable name and a value`);
    }
    return `${PLAIN_KEY.test(binding.variable) ? binding.variable : quote(binding.variable)}: ${term(binding.value)}`;
  });
  return `step(${term(statement.fact)}, ${term(statement.by)}, {${bindings.join(', ')}}, [${terms(statement.uses, 'uses')}])`;
}

// One term's canonical text, read and written again, so that it stands for
// one term whatever the text holds.
function termText(text, where) {
  if (typeof text !== 'string') throw new EyemindError(`${where}: a term must be a string of its canonical text`);
  // A clause or step number is written as it is.
  if (/^(?:0|[1-9][0-9]*)$/.test(text)) return text;
  try {
    return write(readTerm(text));
  } catch (error) {
    throw new EyemindError(`${where}: ${error.message}`);
  }
}

// The LS in JSON-LD check report of an LS check report: its fields, and the EARL
// outcome of the check.
export function reportToLsJson(report) {
  const { failureTerms, ...fields } = report; // eslint-disable-line no-unused-vars
  return { '@context': LS_JSONLD_CONTEXT_URL, '@type': 'CheckReport', outcome: report.valid ? 'earl:passed' : 'earl:failed', ...fields };
}

// The Logic Script text of a JSON-LD document eyemind writes, so that
// facts_from states the same facts as from its text form: a proof gives the
// proof it holds, a check report its report, and conclusions the terms of
// their answers.
export function documentTerms(source) {
  let document;
  try {
    document = JSON.parse(source);
  } catch (error) {
    throw new EyemindError(`not a JSON document: ${error.message}`);
  }
  const type = document?.['@type'];
  if (type === 'Proof') return lsJsonToProof(source);
  if (type === 'CheckReport') {
    const strings = (value, field) => {
      if (!Array.isArray(value) || !value.every((item) => typeof item === 'string')) throw new EyemindError(`a check report needs ${field} as strings`);
      return value;
    };
    const answers = strings(document.answers ?? [], 'answers');
    const entries = document.failures ?? [];
    if (!Array.isArray(entries)) throw new EyemindError('a check report needs an array of failures');
    const failures = strings(entries.map((failure) => failure?.detail), 'failure details').map((detail) => ({ detail }));
    for (const answer of answers) readTerm(answer);
    return checkReport({ valid: document.valid === true, halted: document.halted === true, answers, failures,
      note: strings([document.note ?? ''], 'its note')[0].replace(/\s+/g, ' ') });
  }
  const nodes = Array.isArray(document) ? document : document?.['@graph'];
  if (!Array.isArray(nodes)) throw new EyemindError('expected a JSON-LD proof, check report or the conclusions eyemind writes');
  const terms = [];
  for (const node of nodes) {
    if (!(node?.['@type'] ?? []).includes(`${LS_JSONLD}Answer`)) continue;
    for (const value of node[`${LS_JSONLD}term`] ?? []) {
      if (typeof value?.['@value'] !== 'string') throw new EyemindError('an answer needs its term as a string');
      terms.push(write(readTerm(value['@value'])));
    }
  }
  return `${terms.join('\n')}\n`;
}
