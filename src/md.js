// Logic Markdown (MD-SPEC.md). Only reserved sections contribute clauses.
// A rule's variables are local, and all its values come from positive atoms.
import { Program } from './program.js';
import { checkProof, readProof } from './proof.js';
import { readTerm } from './reader.js';
import { statements } from './statement.js';
import { EyemindError, Struct, Var, compareTerms } from './terms.js';
import { write } from './writer.js';

const name = /^[A-Za-z][A-Za-z0-9_]*$/;
const comparisons = new Map([['=', 'identical'], ['!=', 'not_identical'], ['<', 'lt'], ['<=', 'le'], ['>', 'gt'], ['>=', 'ge']]);
const fail = ({ file, line }, message) => { throw new EyemindError(`${file}: line ${line}: Logic Markdown: ${message}`); };
const call = (name, ...args) => new Struct(name, args);

// Split only outside JSON strings, including in a table cell.
function fields(text, separator, at) {
  const values = [];
  let quoted = false, start = 0;
  for (let i = 0; i < text.length; i++) {
    if (quoted && text[i] === '\\') i++;
    else if (text[i] === '"') quoted = !quoted;
    else if (!quoted && text[i] === separator) {
      values.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  if (quoted) fail(at, 'unterminated quoted string');
  values.push(text.slice(start).trim());
  return values;
}

function term(text, at, variables) {
  if (/^-?\d+$/.test(text)) return BigInt(text);
  if (text.startsWith('"')) {
    try { return JSON.parse(text); } catch { fail(at, 'invalid quoted string'); }
  }
  if (text.startsWith('?') && name.test(text.slice(1))) {
    if (!variables) fail(at, 'a fact or expectation must be ground');
    if (!variables.has(text)) variables.set(text, new Var('V' + variables.size));
    return variables.get(text);
  }
  if (name.test(text)) return text;
  fail(at, 'expected a name, quoted string, integer or ?variable, found ' + (text || 'an empty field'));
}

function atom(text, at, variables) {
  const match = /^([A-Za-z]\w*)\s*\((.*)\)$/.exec(text);
  if (!match) fail(at, 'expected a relation such as parent(Alice, ?child)');
  return { name: match[1], at, args: fields(match[2], ',', at).map((value) => term(value, at, variables)) };
}

function condition(rule, text, at) {
  const { variables } = rule;
  if (/^not\s+/.test(text)) rule.negative.push(atom(text.slice(3).trim(), at, variables));
  else if (/^[A-Za-z]\w*\s*\(/.test(text)) rule.positive.push(atom(text, at, variables));
  else {
    const match = /^("(?:[^"\\]|\\.)*"|[?\w-]+)\s*(!=|<=|>=|=|<|>)\s*(.+)$/.exec(text);
    if (!match) fail(at, 'expected a relation or comparison');
    const operands = [term(match[1], at, variables), term(match[3], at, variables)];
    if (match[2] !== '=' && match[2] !== '!=') {
      // Arithmetic also recognizes constants such as pi. Markdown names
      // always denote strings, so only integers may reach an order test.
      for (const arg of operands) {
        if (typeof arg === 'string') fail(at, match[2] + ' requires integers');
        if (arg instanceof Var) rule.tests.push(call('is_int', arg));
      }
    }
    rule.tests.push(new Struct(comparisons.get(match[2]), operands));
  }
}

function read(text, file, program) {
  let section, table, rule, fence, comment;
  const finish = () => {
    if (table && !table.divider) fail(table.at, 'expected a header row and a separator row');
    if (rule && !rule.positive.length) fail(rule.head.at, 'a rule needs a positive relation');
    table = rule = null;
  };
  for (const [index, raw] of text.replace(/^\uFEFF/, '').split(/\r\n?|\n/).entries()) {
    const at = { file, line: index + 1 };
    const s = raw.trim();
    if (fence) {
      if (fence.test(raw)) fence = null;
      continue;
    }
    if (comment || s.startsWith('<!--')) {
      comment = !s.includes('-->');
      continue;
    }
    const opening = /^ {0,3}(`{3,}|~{3,})/.exec(raw);
    if (opening) {
      fence = new RegExp('^ {0,3}' + opening[1][0] + '{' + opening[1].length + ',}\\s*$');
      continue;
    }
    if (!s || /^(?: {4}|\t)/.test(raw)) continue;
    const heading = /^(#{1,6})\s+(.+)$/.exec(s);
    if (heading) {
      finish();
      const title = heading[2].replace(/\s+#+$/, '');
      if (heading[1].length <= 2) section = heading[1] === '##' ? title : null;
      else if (heading[1] === '###' && section === 'Facts') {
        if (!name.test(title)) fail(at, 'expected a table name');
        table = { name: title, at };
      } else if (heading[1] === '###' && section === 'Rules') {
        const variables = new Map();
        rule = { head: atom(title, at, variables), variables, positive: [], negative: [], tests: [] };
        program.rules.push(rule);
      }
    } else if (section === 'Facts' && s.startsWith('|')) {
      if (!table || !s.endsWith('|')) fail(at, 'expected a named table with outer pipes');
      const cells = fields(s.slice(1, -1), '|', at);
      if (!table.columns) {
        if (cells.includes('') || new Set(cells).size !== cells.length) fail(at, 'expected distinct nonempty column labels');
        table.columns = cells.length;
        program.tables.push(table);
      } else if (cells.length !== table.columns) fail(at, table.name + ' expects ' + table.columns + ' columns');
      else if (!table.divider) {
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) fail(at, 'expected a table separator such as | --- |');
        table.divider = true;
      } else program.facts.push({ name: table.name, at, args: cells.map((cell) => term(cell, at)) });
    } else if (/^[-*+]\s+/.test(s)) {
      const item = s.slice(1).trim();
      if (section === 'Rules') {
        if (!rule) fail(at, 'give the rule head in a ### heading');
        condition(rule, item, at);
      } else if (section === 'Questions') {
        const variables = new Map();
        program.questions.push({ goal: atom(item, at, variables), variables, text: item });
      } else if (section === 'Expectations') {
        const box = /^\[([ xX])\]\s+(.+)$/.exec(item);
        if (!box) fail(at, 'expected [x] or [ ] before a ground relation');
        program.checks.push({ goal: atom(box[2], at), expected: box[1] !== ' ', text: item });
      }
    }
  }
  if (fence || comment) fail({ file, line: text.split(/\r\n?|\n/).length }, 'unclosed code fence or comment');
  finish();
}

export function compileMd(inputs) {
  const data = { tables: [], facts: [], rules: [], questions: [], checks: [] };
  for (const [text, file] of inputs) read(text, file, data);
  const { tables, facts, rules, questions, checks } = data;
  if (!questions.length) throw new EyemindError('Logic Markdown: list at least one question under ## Questions');
  const arities = new Map();
  for (const { name, columns, args, at } of [...tables, ...rules.map((rule) => rule.head)]) {
    const count = columns ?? args.length;
    if (arities.has(name) && count !== arities.get(name)) fail(at, 'inconsistent arity for ' + name);
    arities.set(name, count);
  }
  const relation = ({ name, args, at }) => {
    if (!arities.has(name)) fail(at, 'unknown relation ' + name);
    if (args.length !== arities.get(name)) fail(at, name + ' expects ' + arities.get(name) + ' arguments');
    return new Struct('$md:' + name, args);
  };
  const { emit, clauses, sources } = statements();
  for (const fact of facts) emit('fact', relation(fact), [], fact.at.line, fact.at.file);
  for (const { head, variables, positive, tests, negative } of rules) {
    const bound = new Set(positive.flatMap((goal) => goal.args));
    for (const [label, variable] of variables) {
      if (!bound.has(variable)) fail(head.at, label + ' needs a positive body relation');
    }
    const body = positive.map(relation);
    body.push(...tests, ...negative.map((goal) => call('not', relation(goal))));
    emit('forward', relation(head), body, head.at.line, head.at.file);
  }
  // Project once per question. Independent names keep overlapping questions
  // separate even when their answers have the same values.
  const outputs = new Map();
  for (const { goal, variables, text } of questions) {
    const key = '$answer:' + outputs.size;
    const answer = variables.size ? new Struct(key, [...variables.values()]) : key;
    emit('forward', answer, [relation(goal)], goal.at.line, goal.at.file);
    emit('query', answer, [], null, null);
    outputs.set(key, { text, columns: [...variables.keys()].map((v) => v.slice(1)) });
  }
  // A satisfied check has no solutions. A mismatch raises an error during
  // evaluation of the original questions, including in the proof checker.
  for (const { goal, expected, text } of checks) {
    const pattern = relation(goal);
    const mismatch = expected ? call('not', pattern) : pattern;
    const message = goal.at.file + ': line ' + goal.at.line + ': Logic Markdown: unmet expectation ' + text;
    emit('query', call('and', mismatch, call('raise_error', message)), [], goal.at.line, goal.at.file);
  }
  return { kind: 'md', program: new Program(sources), prefixes: {}, compiled: { outputs },
    text: '// Compiled from Logic Markdown to Logic Script.\n\n' + clauses.join('\n') + '\n' };
}

// Protect the table structure and literal text in rendered Markdown.
const escape = (text) => text.replace(/[\\|`*_[\]<>!&~]/g, '\\$&');
const value = (arg) => typeof arg === 'bigint' || name.test(arg) ? String(arg) : JSON.stringify(arg);
const row = (cells) => '| ' + cells.join(' | ') + ' |';

export function writeMd(result, loaded) {
  const rows = new Map([...loaded.compiled.outputs.keys()].map((key) => [key, []]));
  for (const text of result.answers) {
    const answer = readTerm(text);
    const key = typeof answer === 'string' ? answer : answer.name;
    if (!rows.has(key)) throw new EyemindError('Logic Markdown output requires answers to its questions');
    rows.get(key).push(answer);
  }
  const lines = ['## Answers'];
  for (const [key, { text, columns }] of loaded.compiled.outputs) {
    const answers = rows.get(key);
    lines.push('', '### ' + escape(text), '');
    if (!columns.length) lines.push(answers.length ? 'Yes.' : 'No.');
    else if (!answers.length) lines.push('No answers.');
    else {
      lines.push(row(columns), row(columns.map(() => '---')));
      for (const answer of answers.sort((a, b) => compareTerms(a, b))) lines.push(row(answer.args.map((arg) => escape(value(arg)))));
    }
  }
  return lines.join('\n') + '\n';
}

function describe(goal) {
  if (goal.name === 'not') return 'not ' + describe(goal.args[0]);
  if (goal.name.startsWith('$md:')) return goal.name.slice(4) + '(' + goal.args.map(value).join(', ') + ')';
  for (const [operator, predicate] of comparisons) if (goal.name === predicate) return goal.args.map(value).join(' ' + operator + ' ');
  return write(goal);
}

// Follow only the steps reachable from answers. A shared premise needs
// just one explanation, even when many paths reach it.
export function explainMd(loaded, document) {
  const report = checkProof(loaded.program, document);
  if (!report.valid) throw new EyemindError('cannot explain an invalid Logic Markdown proof');
  const { claims, stepOf } = readProof(document);
  const lines = [writeMd(report, loaded).trimEnd(), '', '## Evidence', ''];
  const pending = claims.flatMap((claim) => stepOf(claim).uses);
  const shown = new Set();
  for (const goal of pending) {
    const key = write(goal);
    if (shown.has(key)) continue;
    shown.add(key);
    const step = stepOf(goal);
    const label = escape(describe(goal));
    if (!step?.uses.length) lines.push('- ' + label + ' is a given fact.');
    else {
      const source = loaded.program.sources[Number(step.by.args[0]) - 1];
      const reasons = step.uses.filter((term) => term.name !== 'is_int').map((term) => escape(describe(term)));
      lines.push('- ' + label + ' follows from ' + reasons.join(' and ') + ' (' + escape(source.file.replace(/[\r\n]+/g, ' ')) + ', line ' + source.line + ').');
      for (const premise of step.uses) if (premise.name.startsWith('$md:')) pending.push(premise);
    }
  }
  if (!claims.length) lines.push('No question has a matching fact.');
  return lines.join('\n') + '\n';
}
