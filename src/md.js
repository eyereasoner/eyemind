// Logic Markdown (MD-SPEC.md). Only reserved sections contribute clauses.
// A rule's variables are local, and all its values come from positive atoms.
import { VALUES, fields, linkParts, markdownLines } from './md-lines.js';
import { Program } from './program.js';
import { checkProof, readProof } from './proof.js';
import { readTerm } from './reader.js';
import { statements } from './statement.js';
import { EyemindError, Struct, Var, compareTerms } from './terms.js';
import { floatText, write } from './writer.js';

const name = /^[A-Za-z][A-Za-z0-9_]*$/;
const comparisons = new Map([['=', 'identical'], ['!=', 'not_identical'], ['<', 'lt'], ['<=', 'le'], ['>', 'gt'], ['>=', 'ge']]);
// Between calculated integers, equality compares the results.
const numeric = new Map([...comparisons, ['=', 'eq'], ['!=', 'ne']]);
const arithmetic = new Map([['+', 'add'], ['-', 'sub'], ['*', 'mul'], ['/', 'div'], ['^', 'pow']]);
const precedence = { add: 1, sub: 1, mul: 2, div: 2, pow: 3 };
// The functions of a calculation: the LS name and the number of arguments.
const functions = new Map([...['abs', 'sqrt', 'exp', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'degrees', 'radians', 'floor', 'round']
  .map((name) => [name, [name, 1]]), ['ceiling', ['ceil', 1]], ['ln', ['log', 1]],
...['log', 'atan2', 'min', 'max'].map((name) => [name, [name, 2]])]);
const symbols = new Map([...comparisons, ...numeric, ...arithmetic].map(([symbol, predicate]) => [predicate, symbol]));
const fail = ({ file, line }, message) => { throw new EyemindError(`${file}: line ${line}: Logic Markdown: ${message}`); };
const call = (name, ...args) => new Struct(name, args);

function split(text, separator, at) {
  return fields(text, separator) ?? fail(at, 'unterminated quoted string');
}

// Text that needs no quotes, with runs of spaces read as one, as Markdown
// shows them. Markup, a stray variable and digits that are no number
// have no plain reading, so they give null instead of a surprising string.
function plain(text) {
  if (!/^[\p{L}\p{N}][^"`*<>[\]\\|\p{C}\p{Zl}\p{Zp}]*$/u.test(text)) return null;
  if (/^[\d.,]+$/.test(text) || /^https?:\/\//i.test(text) || /(?:^|[^\p{L}\p{N}])\?[A-Za-z]/u.test(text)) return null;
  return text.replace(/\p{Zs}+/gu, ' ');
}

// An integer is exact. A fraction or an exponent makes a decimal number, which
// is a 64-bit float, as in JSON.
const NUMBER = /-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?/y;
function number(text, at) {
  if (/^-?\d+$/.test(text)) return BigInt(text);
  if (!Number.isFinite(Number(text))) fail(at, 'the number ' + text + ' is too large');
  return Number(text);
}

function term(text, at, variables, labels) {
  NUMBER.lastIndex = 0;
  if (NUMBER.exec(text)?.[0] === text) return number(text, at);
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
    // The address names the thing, and #name a thing of this file alone. The
    // first label only says how to show it.
    const thing = link.href.startsWith('#') ? call('$local', at.number, link.href.slice(1)) : call('iri', link.href);
    const key = write(thing);
    if (link.label && !labels.has(key)) labels.set(key, link.label);
    return thing;
  }
  const string = plain(text);
  if (string !== null) return string;
  if (/^https?:\/\//i.test(text)) fail(at, 'write a web address as <' + text + '> or as a link with a label');
  fail(at, 'expected text, a quoted string, a link, a number or ?variable, found ' + (text || 'an empty field'));
}

function atom(text, at, variables, labels) {
  const match = /^([A-Za-z]\w*)\s*\((.*)\)$/.exec(text);
  if (!match) fail(at, 'expected a relation such as parent(Alice, ?child)');
  return { name: match[1], at, args: split(match[2], ',', at).map((value) => term(value, at, variables, labels)) };
}

// One side of a comparison: a value, or a calculation. A calculation has a
// spaced operator or starts with a parenthesis or one of the functions.
const calculates = new RegExp('^\\(|^(?:' + [...functions.keys()].join('|') + ')\\(|\\s[-+*/^]\\s');
function operand(text, at, { variables, labels }) {
  if (new RegExp('^(?:' + VALUES + ')$').test(text) || !calculates.test(text)) {
    if (/^(?:\?\w+|\d+)[-+*/^](?:\?\w+|\d+)$/.test(text)) fail(at, 'put spaces around an arithmetic operator, or quote the text ' + text);
    const value = term(text, at, variables, labels);
    return { value, calculated: false, variables: new Set(value instanceof Var ? [value] : []) };
  }
  const used = new Set();
  return { value: expression(text, at, used, (name) => term(name, at, variables, labels)), calculated: true, variables: used };
}

// Read a whole calculation by precedence: ^ from right to left, then * and /,
// then + and -, both from left to right.
function expression(text, at, used, variable) {
  let index = 0, depth = 0;
  const space = () => { while (/\s/.test(text[index] ?? '')) index++; };
  const take = (mark) => {
    space();
    if (text[index] !== mark) fail(at, 'expected ' + mark + ' in the calculation, found ' + (text.slice(index) || 'its end'));
    index++;
  };
  const operator = (marks) => {
    const match = /^\s*([-+*/^])/.exec(text.slice(index));
    if (!match || !marks.includes(match[1])) return null;
    const end = index + match[0].length;
    if (match[0].length === 1 || !/\s/.test(text[end] ?? '')) fail(at, 'put spaces around the arithmetic operator ' + match[1]);
    index = end;
    return arithmetic.get(match[1]);
  };
  const unit = () => {
    space();
    if (text[index] === '(') {
      if (++depth > 100) fail(at, 'a calculation can nest at most 100 parentheses');
      index++;
      const value = sum();
      take(')');
      depth--;
      return value;
    }
    NUMBER.lastIndex = index;
    const digits = NUMBER.exec(text)?.[0];
    if (digits) {
      index += digits.length;
      return number(digits, at);
    }
    const [word] = /^\??[A-Za-z]\w*/.exec(text.slice(index)) ?? [];
    if (!word) fail(at, 'expected a number, ?variable or function in the calculation, found ' + (text.slice(index) || 'its end'));
    index += word.length;
    if (word.startsWith('?')) {
      const value = variable(word);
      used.add(value);
      return value;
    }
    if (text[index] !== '(') {
      if (word === 'pi' || word === 'e') return word;
      fail(at, 'arithmetic requires numbers, found ' + word);
    }
    if (!functions.has(word)) fail(at, 'unknown function ' + word + '; the functions are ' + [...functions.keys()].join(', '));
    if (++depth > 100) fail(at, 'a calculation can nest at most 100 parentheses');
    const [name, count] = functions.get(word), args = [];
    for (let i = 0; i < count; i++) {
      take(i ? ',' : '(');
      args.push(sum());
    }
    take(')');
    depth--;
    return call(name, ...args);
  };
  const power = () => {
    space();
    const negative = text[index] === '-';
    const base = unit();
    const name = operator('^');
    if (name === null) return base;
    // Mathematics reads -2 ^ 2 as -4, and other readers as 4.
    if (negative) fail(at, 'put a negative base of ^ in parentheses');
    if (++depth > 100) fail(at, 'a calculation can nest at most 100 powers');
    const value = call(name, base, power());
    depth--;
    return value;
  };
  const chain = (next, marks) => {
    let value = next();
    for (let name; (name = operator(marks)) !== null;) value = call(name, value, next());
    return value;
  };
  const sum = () => chain(() => chain(power, '*/'), '+-');
  const value = sum();
  space();
  if (index < text.length) fail(at, 'the calculation ends before ' + text.slice(index));
  return value;
}

// The first comparison operator outside values and parentheses, if any.
function comparisonIn(text) {
  let depth = 0;
  for (const match of text.matchAll(new RegExp(VALUES + '|([()])|(!=|<=|>=|=|<|>)', 'g'))) {
    if (match[1]) depth += match[1] === '(' ? 1 : -1;
    else if (match[2] && depth === 0) return { symbol: match[2], index: match.index };
  }
  return null;
}

function condition(rule, text, at) {
  const { variables, labels } = rule;
  const some = /^some\s+(\?.*)$/.exec(text);
  if (some) {
    const variable = term(some[1], at, variables, labels);
    if (rule.some.has(variable)) fail(at, some[1] + ' is already introduced by some');
    rule.some.set(variable, at);
  } else if (/^not\s+/.test(text)) rule.negative.push(atom(text.slice(3).trim(), at, variables, labels));
  else {
    const found = comparisonIn(text);
    if (!found && /^[A-Za-z]\w*\s*\(/.test(text)) {
      rule.positive.push(atom(text, at, variables, labels));
      return;
    }
    if (!found) fail(at, 'expected a relation or comparison');
    const { symbol, index } = found;
    const [left, right] = [text.slice(0, index), text.slice(index + symbol.length)].map((side) => operand(side.trim(), at, rule));
    rule.tests.push({ symbol, left, right, at });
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
      // Arithmetic also recognizes constants such as pi. A value in Markdown
      // with that text is a string, so only numbers may reach it.
      for (const { value, calculated } of [left, right]) {
        if (!calculated && (typeof value === 'string' || value instanceof Struct)) fail(at, symbol + ' requires numbers');
      }
      for (const variable of used) goals.push(call('is_number', variable));
      const goal = call(assigned ? 'is' : numeric.get(symbol), left.value, right.value);
      // LS sets a goal with an unbound variable aside when it raises an error.
      // Alone in once, an undefined calculation ends the run where it stands.
      goals.push(assigned ? call('once', goal) : goal);
    } else goals.push(call(comparisons.get(symbol), left.value, right.value));
    if (assigned) {
      known.add(left.value);
      calculation ??= at;
    }
  }
  return { goals, known, calculation };
}

// A thing that some introduces exists because the rule applies, so nothing in
// the body can know it. It is of use only in the head.
function introduced({ head, positive, negative, some, variables }, known) {
  for (const [variable, at] of some) {
    const label = [...variables].find(([, other]) => other === variable)[0];
    if (known.has(variable) || [...positive, ...negative].some((goal) => goal.args.includes(variable))) {
      fail(at, 'some ' + label + ' introduces a new thing, so no other condition can use ' + label);
    }
    if (!head.args.includes(variable)) fail(at, 'some ' + label + ' needs ' + label + ' in the rule head');
  }
}

// Recursion through a calculation or a new thing could go on forever. Every
// other rule only recombines values, so refusing these keeps each run finite.
function checkCreation({ head, positive, negative }, at, what, rules) {
  const pending = [...positive, ...negative].map((goal) => goal.name), seen = new Set();
  for (const relation of pending) {
    if (relation === head.name) fail(at, what + ' cannot depend on its own result through ' + head.name);
    if (seen.has(relation)) continue;
    seen.add(relation);
    for (const rule of rules) {
      if (rule.head.name === relation) pending.push(...[...rule.positive, ...rule.negative].map((goal) => goal.name));
    }
  }
}

function read(text, file, program) {
  const { labels } = program;
  const number = BigInt(++program.files);
  let section, table, rule;
  const finish = () => {
    if (table && !table.divider) fail(table.at, 'expected a header row and a separator row');
    if (rule && !rule.positive.length) fail(rule.head.at, 'a rule needs a positive relation');
    table = rule = null;
  };
  for (const { line, kind, text: s } of markdownLines(text)) {
    const at = { file, line, number };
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
        rule = { head: atom(title, at, variables, labels), variables, labels, positive: [], negative: [], tests: [], some: new Map() };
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
  const data = { tables: [], facts: [], rules: [], questions: [], checks: [], labels: new Map(), files: 0 };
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
  const witnesses = new Map();
  for (const fact of facts) emit('fact', relation(fact), [], fact.at.line, fact.at.file);
  for (const rule of rules) {
    const { head, variables, positive, negative } = rule;
    const { goals, known, calculation } = tests(rule);
    for (const [label, variable] of variables) {
      if (!known.has(variable) && !rule.some.has(variable)) fail(head.at, label + ' needs a positive body relation, a calculation or some ' + label);
    }
    introduced(rule, known);
    if (calculation) checkCreation(rule, calculation, 'a calculation', rules);
    if (rule.some.size) checkCreation(rule, rule.some.values().next().value, 'a new thing', rules);
    const body = positive.map(relation);
    body.push(...goals, ...negative.map((goal) => call('not', relation(goal))));
    emit('forward', relation(head), body, head.at.line, head.at.file);
    // A variable of the head that the body leaves open receives a Skolem term
    // with this rule's number and the variable's name in LS.
    for (const [label, variable] of variables) {
      if (rule.some.has(variable)) witnesses.set(sources.length + ' ' + variable.name, label.slice(1));
    }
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
  const program = new Program(sources);
  program.locate = ({ id }, message) => {
    const { file, line } = program.sources[id - 1];
    return file + ': line ' + line + ': Logic Markdown: ' + message;
  };
  return { kind: 'md', program, prefixes: {}, compiled: { outputs, witnesses, labels: data.labels, files: inputs.map(([, file]) => String(file)) },
    text: '// Compiled from Logic Markdown to Logic Script.\n\n' + clauses.join('\n') + '\n' };
}

// Protect the table structure and literal text in rendered Markdown.
const escape = (text) => text.replace(/[\\|`*_[\]<>!&~]/g, '\\$&');
// Write text bare when the compiler reads it back as the same string, also
// as an argument, where a comma would split it.
const literal = (arg) => typeof arg === 'number' ? floatText(arg) : typeof arg === 'bigint' || (plain(arg) === arg && !arg.includes(',')) ? String(arg) : JSON.stringify(arg);
const linked = (href, label) => label ? '[' + escape(label) + '](' + href + ')' : '<' + href + '>';

// How one document shows its values. A thing introduced by some has no name,
// so it is numbered in order of appearance, in emphasis that no value can have.
function presenter({ compiled: { labels, witnesses, files } }) {
  const shared = new Map(), numbers = new Map(), counts = new Map();
  for (const key of labels.keys()) {
    const thing = readTerm(key);
    if (thing.name === '$local') shared.set(thing.args[1], (shared.get(thing.args[1]) ?? 0) + 1);
  }
  return (arg) => {
    if (!(arg instanceof Struct)) return escape(literal(arg));
    const key = write(arg);
    if (arg.name === 'iri') return linked(arg.args[0], labels.get(key));
    if (arg.name === '$local') {
      // The same #name in two files is two things, told apart by file.
      const file = shared.get(arg.args[1]) > 1 ? encodeURI(files[Number(arg.args[0]) - 1]).replace(/[()#?|]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()) : '';
      return linked(file + '#' + arg.args[1], labels.get(key));
    }
    if (!numbers.has(key)) {
      const name = witnesses.get(arg.args[0] + ' ' + arg.args[1]);
      counts.set(name, (counts.get(name) ?? 0) + 1);
      numbers.set(key, '*' + escape(name) + ' ' + counts.get(name) + '*');
    }
    return numbers.get(key);
  };
}
// A question keeps its own wording, so its links stay links.
const question = (text) => text.replace(new RegExp(VALUES + '|[^"[<]+|.', 'g'), (part) => {
  const link = linkParts(part);
  return link ? linked(link.href, link.label) : escape(part);
});
const row = (cells) => '| ' + cells.join(' | ') + ' |';

export function writeMd(result, loaded) {
  return answers(result, loaded, presenter(loaded));
}

function answers(result, loaded, show) {
  const rows = new Map([...loaded.compiled.outputs.keys()].map((key) => [key, []]));
  for (const text of result.answers) {
    const answer = readTerm(text);
    const key = typeof answer === 'string' ? answer : answer.name;
    if (!rows.has(key)) throw new EyemindError('Logic Markdown output requires answers to its questions');
    rows.get(key).push(answer);
  }
  const lines = ['## Answers'];
  for (const [key, { text, columns }] of loaded.compiled.outputs) {
    const found = rows.get(key);
    lines.push('', '### ' + question(text), '');
    if (!columns.length) lines.push(found.length ? 'Yes.' : 'No.');
    else if (!found.length) lines.push('No answers.');
    else {
      lines.push(row(columns), row(columns.map(() => '---')));
      for (const answer of found.sort((a, b) => compareTerms(a, b))) lines.push(row(answer.args.map(show)));
    }
  }
  return lines.join('\n') + '\n';
}

// Markdown for a premise, with its data escaped and its links live.
function describe(goal, show) {
  if (goal.name === 'once') return describe(goal.args[0], show);
  const inner = (arg) => describe(arg, show);
  if (!(goal instanceof Struct) || ['iri', '$local', 'skolem'].includes(goal.name)) return show(goal);
  if (goal.name === 'not') return 'not ' + inner(goal.args[0]);
  if (goal.name.startsWith('$md:')) return escape(goal.name.slice(4)) + '(' + goal.args.map(inner).join(', ') + ')';
  const symbol = goal.name === 'is' ? '=' : symbols.get(goal.name);
  if (goal.name in precedence) {
    // Keep only the parentheses that the order of the operators needs.
    const rank = precedence[goal.name], power = goal.name === 'pow';
    const side = (arg, first) => {
      const inside = arg instanceof Struct ? precedence[arg.name] ?? 4 : 4;
      const wrap = inside < rank || (inside === rank && first === power) || (power && first && !(arg instanceof Struct) && arg < 0);
      return wrap ? '(' + inner(arg) + ')' : inner(arg);
    };
    return side(goal.args[0], true) + ' ' + escape(symbol) + ' ' + side(goal.args[1], false);
  }
  if (symbol) return goal.args.map(inner).join(' ' + escape(symbol) + ' ');
  const spelled = [...functions].find(([, [name, count]]) => name === goal.name && count === goal.args.length);
  return spelled ? spelled[0] + '(' + goal.args.map(inner).join(', ') + ')' : escape(write(goal));
}

// Follow only the steps reachable from answers. A shared premise needs
// just one explanation, even when many paths reach it.
export function explainMd(loaded, document) {
  const report = checkProof(loaded.program, document);
  if (!report.valid) throw new EyemindError('cannot explain an invalid Logic Markdown proof');
  const { claims, stepOf } = readProof(document);
  const show = presenter(loaded);
  const lines = [answers(report, loaded, show).trimEnd(), '', '## Evidence', ''];
  const pending = claims.flatMap((claim) => stepOf(claim).uses);
  const shown = new Set();
  for (const goal of pending) {
    const key = write(goal);
    if (shown.has(key)) continue;
    shown.add(key);
    const step = stepOf(goal);
    const label = describe(goal, show);
    if (!step?.uses.length) lines.push('- ' + label + ' is a given fact.');
    else {
      const source = loaded.program.sources[Number(step.by.args[0]) - 1];
      const reasons = step.uses.filter((term) => term.name !== 'is_number').map((term) => describe(term, show));
      lines.push('- ' + label + ' follows from ' + reasons.join(' and ') + ' (' + escape(source.file.replace(/[\r\n]+/g, ' ')) + ', line ' + source.line + ').');
      for (const premise of step.uses) if (premise.name.startsWith('$md:')) pending.push(premise);
    }
  }
  if (!claims.length) lines.push('No question has a matching fact.');
  return lines.join('\n') + '\n';
}
