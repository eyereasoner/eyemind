// Logic Markdown (MD-SPEC.md). Only reserved sections contribute clauses.
// A rule's variables are local, and all its values come from positive atoms.
import { VALUES, fields, linkParts, markdownLines } from './md-lines.js';
import { Program } from './program.js';
import { checkProof, readProof } from './proof.js';
import { readTerm } from './reader.js';
import { statements } from './statement.js';
import { EyemindError, Struct, Var, compareTerms } from './terms.js';
import { write } from './writer.js';

const name = /^[A-Za-z][A-Za-z0-9_]*$/;
const comparisons = new Map([['=', 'identical'], ['!=', 'not_identical'], ['<', 'lt'], ['<=', 'le'], ['>', 'gt'], ['>=', 'ge']]);
// Between calculated integers, equality compares the results.
const numeric = new Map([...comparisons, ['=', 'eq'], ['!=', 'ne']]);
const arithmetic = new Map([['+', 'add'], ['-', 'sub'], ['*', 'mul']]);
const symbols = new Map([...comparisons, ...numeric, ...arithmetic].map(([symbol, predicate]) => [predicate, symbol]));
const fail = ({ file, line }, message) => { throw new EyemindError(`${file}: line ${line}: Logic Markdown: ${message}`); };
const call = (name, ...args) => new Struct(name, args);

function split(text, separator, at) {
  return fields(text, separator) ?? fail(at, 'unterminated quoted string');
}

// Text that needs no quotes, with runs of spaces read as one, as Markdown
// shows them. Markup, a stray variable and a number that is not an integer
// have no plain reading, so they give null instead of a surprising string.
function plain(text) {
  if (!/^[\p{L}\p{N}][^"`*<>[\]\\|\p{C}\p{Zl}\p{Zp}]*$/u.test(text)) return null;
  if (/^[\d.,]+$/.test(text) || /^https?:\/\//i.test(text) || /\s\?[A-Za-z]/.test(text)) return null;
  return text.replace(/\p{Zs}+/gu, ' ');
}

function term(text, at, variables, labels) {
  if (/^-?\d+$/.test(text)) return BigInt(text);
  if (text.startsWith('"')) {
    try { return JSON.parse(text); } catch { fail(at, 'invalid quoted string'); }
  }
  if (text.startsWith('?') && name.test(text.slice(1))) {
    if (!variables) fail(at, 'a fact or expectation must be ground');
    if (!variables.has(text)) variables.set(text, new Var('V' + variables.size));
    return variables.get(text);
  }
  const link = linkParts(text);
  if (link) {
    // The address names the thing. The first label only says how to show it.
    if (link.label && !labels.has(link.href)) labels.set(link.href, link.label);
    return call('iri', link.href);
  }
  const string = plain(text);
  if (string !== null) return string;
  if (/^https?:\/\//i.test(text)) fail(at, 'write a web address as <' + text + '> or as a link with a label');
  fail(at, 'expected text, a quoted string, a link, an integer or ?variable, found ' + (text || 'an empty field'));
}

function atom(text, at, variables, labels) {
  const match = /^([A-Za-z]\w*)\s*\((.*)\)$/.exec(text);
  if (!match) fail(at, 'expected a relation such as parent(Alice, ?child)');
  return { name: match[1], at, args: split(match[2], ',', at).map((value) => term(value, at, variables, labels)) };
}

// One side of a comparison: a value, or integers and variables joined by
// spaced operators, * before + and -.
function operand(text, at, { variables, labels }) {
  const parts = new RegExp('^(?:' + VALUES + ')$').test(text) ? [text] : text.split(/\s+([-+*/])\s+/);
  if (parts.includes('/')) fail(at, 'there is no division, only +, - and *');
  if (parts.length === 1 && /^-?\d+[-+*/]\d+$/.test(text)) fail(at, 'put spaces around an arithmetic operator, or quote the text ' + text);
  const values = parts.map((part, i) => i % 2 ? part : term(part, at, variables, labels));
  const calculated = parts.length > 1;
  if (calculated && values.some((arg, i) => i % 2 === 0 && !(arg instanceof Var) && typeof arg !== 'bigint')) {
    fail(at, 'arithmetic requires integers');
  }
  const sum = [values[0]];
  for (let i = 1; i < values.length; i += 2) {
    if (values[i] === '*') sum.push(call('mul', sum.pop(), values[i + 1]));
    else sum.push(values[i], values[i + 1]);
  }
  let value = sum[0];
  for (let i = 1; i < sum.length; i += 2) value = call(arithmetic.get(sum[i]), value, sum[i + 1]);
  return { value, calculated, variables: new Set(values.filter((arg) => arg instanceof Var)) };
}

function condition(rule, text, at) {
  const { variables, labels } = rule;
  if (/^not\s+/.test(text)) rule.negative.push(atom(text.slice(3).trim(), at, variables, labels));
  else if (/^[A-Za-z]\w*\s*\(/.test(text)) rule.positive.push(atom(text, at, variables, labels));
  else {
    const found = [...text.matchAll(new RegExp(VALUES + '|(!=|<=|>=|=|<|>)', 'g'))].find((match) => match[1]);
    if (!found) fail(at, 'expected a relation or comparison');
    const [left, right] = [text.slice(0, found.index), text.slice(found.index + found[1].length)]
      .map((side) => operand(side.trim(), at, rule));
    rule.tests.push({ symbol: found[1], left, right, at });
  }
}

// Order the tests as written. An equality that starts with a new variable
// calculates it, and later conditions and the head can use the result.
function tests({ positive, tests, variables }) {
  const known = new Set(positive.flatMap((goal) => goal.args).filter((arg) => arg instanceof Var));
  const label = (variable) => [...variables].find(([, other]) => other === variable)[0];
  const goals = [];
  let calculation = null;
  for (const { symbol, left, right, at } of tests) {
    const assigned = symbol === '=' && right.calculated && left.value instanceof Var && !known.has(left.value);
    const used = new Set([...(assigned ? [] : left.variables), ...right.variables]);
    for (const variable of used) {
      if (!known.has(variable)) fail(at, label(variable) + ' needs a positive body relation or an earlier calculation');
    }
    if (assigned || left.calculated || right.calculated || (symbol !== '=' && symbol !== '!=')) {
      // Arithmetic also recognizes constants such as pi. Text in Markdown
      // always denotes a string, so only integers may reach it.
      for (const { value } of [left, right]) {
        if (typeof value === 'string' || value.name === 'iri') fail(at, symbol + ' requires integers');
      }
      for (const variable of used) goals.push(call('is_int', variable));
      goals.push(call(assigned ? 'is' : numeric.get(symbol), left.value, right.value));
    } else goals.push(call(comparisons.get(symbol), left.value, right.value));
    if (assigned) {
      known.add(left.value);
      calculation ??= at;
    }
  }
  return { goals, known, calculation };
}

// A recursive calculation could produce new integers forever. Every other
// rule only recombines values, so refusing these keeps each run finite.
function checkCalculation({ head, positive, negative }, at, rules) {
  const pending = [...positive, ...negative].map((goal) => goal.name), seen = new Set();
  for (const relation of pending) {
    if (relation === head.name) fail(at, 'a calculation cannot depend on its own result through ' + head.name);
    if (seen.has(relation)) continue;
    seen.add(relation);
    for (const rule of rules) {
      if (rule.head.name === relation) pending.push(...[...rule.positive, ...rule.negative].map((goal) => goal.name));
    }
  }
}

function read(text, file, program) {
  const { labels } = program;
  let section, table, rule;
  const finish = () => {
    if (table && !table.divider) fail(table.at, 'expected a header row and a separator row');
    if (rule && !rule.positive.length) fail(rule.head.at, 'a rule needs a positive relation');
    table = rule = null;
  };
  for (const { line, kind, text: s } of markdownLines(text)) {
    const at = { file, line };
    if (kind === 'unclosed') fail(at, 'unclosed code fence or comment');
    if (kind !== 'text') continue;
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
        rule = { head: atom(title, at, variables, labels), variables, labels, positive: [], negative: [], tests: [] };
        program.rules.push(rule);
      }
    } else if (section === 'Facts' && s.startsWith('|')) {
      if (!table || !s.endsWith('|')) fail(at, 'expected a named table with outer pipes');
      const cells = split(s.slice(1, -1), '|', at);
      if (!table.columns) {
        if (cells.includes('') || new Set(cells).size !== cells.length) fail(at, 'expected distinct nonempty column labels');
        table.columns = cells.length;
        program.tables.push(table);
      } else if (cells.length !== table.columns) fail(at, table.name + ' expects ' + table.columns + ' columns');
      else if (!table.divider) {
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) fail(at, 'expected a table separator such as | --- |');
        table.divider = true;
      } else program.facts.push({ name: table.name, at, args: cells.map((cell) => term(cell, at, null, labels)) });
    } else if (/^[-*+]\s+/.test(s)) {
      const item = s.slice(1).trim();
      if (section === 'Rules') {
        if (!rule) fail(at, 'give the rule head in a ### heading');
        condition(rule, item, at);
      } else if (section === 'Questions') {
        const variables = new Map();
        program.questions.push({ goal: atom(item, at, variables, labels), variables, text: item });
      } else if (section === 'Expectations') {
        const box = /^\[([ xX])\]\s+(.+)$/.exec(item);
        if (!box) fail(at, 'expected [x] or [ ] before a ground relation');
        program.checks.push({ goal: atom(box[2], at, null, labels), expected: box[1] !== ' ', text: item });
      }
    }
  }
  finish();
}

export function compileMd(inputs) {
  const data = { tables: [], facts: [], rules: [], questions: [], checks: [], labels: new Map() };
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
  for (const rule of rules) {
    const { head, variables, positive, negative } = rule;
    const { goals, known, calculation } = tests(rule);
    for (const [label, variable] of variables) {
      if (!known.has(variable)) fail(head.at, label + ' needs a positive body relation or a calculation');
    }
    if (calculation) checkCalculation(rule, calculation, rules);
    const body = positive.map(relation);
    body.push(...goals, ...negative.map((goal) => call('not', relation(goal))));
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
  return { kind: 'md', program: new Program(sources), prefixes: {}, compiled: { outputs, labels: data.labels },
    text: '// Compiled from Logic Markdown to Logic Script.\n\n' + clauses.join('\n') + '\n' };
}

// Protect the table structure and literal text in rendered Markdown.
const escape = (text) => text.replace(/[\\|`*_[\]<>!&~]/g, '\\$&');
// Write text bare when the compiler reads it back as the same string, also
// as an argument, where a comma would split it.
const literal = (arg) => typeof arg === 'bigint' || (plain(arg) === arg && !arg.includes(',')) ? String(arg) : JSON.stringify(arg);
const linked = (href, label) => label ? '[' + escape(label) + '](' + href + ')' : '<' + href + '>';
const value = (arg, labels) => arg.name === 'iri' ? linked(arg.args[0], labels.get(arg.args[0])) : escape(literal(arg));
// A question keeps its own wording, so its links stay links.
const question = (text) => text.replace(new RegExp(VALUES + '|[^"[<]+|.', 'g'), (part) => {
  const link = linkParts(part);
  return link ? linked(link.href, link.label) : escape(part);
});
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
    lines.push('', '### ' + question(text), '');
    if (!columns.length) lines.push(answers.length ? 'Yes.' : 'No.');
    else if (!answers.length) lines.push('No answers.');
    else {
      lines.push(row(columns), row(columns.map(() => '---')));
      for (const answer of answers.sort((a, b) => compareTerms(a, b))) lines.push(row(answer.args.map((arg) => value(arg, loaded.compiled.labels))));
    }
  }
  return lines.join('\n') + '\n';
}

// Markdown for a premise, with its data escaped and its links live.
function describe(goal, labels) {
  const show = (arg) => describe(arg, labels);
  if (!(goal instanceof Struct) || goal.name === 'iri') return value(goal, labels);
  if (goal.name === 'not') return 'not ' + show(goal.args[0]);
  if (goal.name.startsWith('$md:')) return escape(goal.name.slice(4)) + '(' + goal.args.map(show).join(', ') + ')';
  const symbol = goal.name === 'is' ? '=' : symbols.get(goal.name);
  return symbol ? goal.args.map(show).join(' ' + escape(symbol) + ' ') : escape(write(goal));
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
    const label = describe(goal, loaded.compiled.labels);
    if (!step?.uses.length) lines.push('- ' + label + ' is a given fact.');
    else {
      const source = loaded.program.sources[Number(step.by.args[0]) - 1];
      const reasons = step.uses.filter((term) => term.name !== 'is_int').map((term) => describe(term, loaded.compiled.labels));
      lines.push('- ' + label + ' follows from ' + reasons.join(' and ') + ' (' + escape(source.file.replace(/[\r\n]+/g, ' ')) + ', line ' + source.line + ').');
      for (const premise of step.uses) if (premise.name.startsWith('$md:')) pending.push(premise);
    }
  }
  if (!claims.length) lines.push('No question has a matching fact.');
  return lines.join('\n') + '\n';
}
