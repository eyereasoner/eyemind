// Logic Markdown (MD-SPEC.md). Only reserved sections contribute clauses.
// A rule's variables are local, and all its values come from positive atoms.
import { caseStatements, connectedStatements } from './cases.js';
import { compareNumeric, dateText, isDate, isDecimal, isNegative, isNumber, markNative, mdDecimalRules, needsDecimals, numberText, readDate, readNumber } from './md-decimal.js';
import { VALUES, fields, linkParts, markdownLines } from './md-lines.js';
import { Program } from './program.js';
import { checkProof, readProof } from './proof.js';
import { readTerm } from './reader.js';
import { statements } from './statement.js';
import { EyemindError, Struct, Var, compareTerms, properListItems } from './terms.js';
import { write } from './writer.js';

const name = /^[A-Za-z][A-Za-z0-9_]*$/;
const comparisons = new Map([['=', 'identical'], ['!=', 'not_identical'], ['<', 'lt'], ['<=', 'le'], ['>', 'gt'], ['>=', 'ge']]);
// Between calculated numbers, equality compares the results.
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

const SCIENTIFIC = /^-?\d+(?:\.\d+)?[eE][-+]?\d+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

// Text that needs no quotes, with runs of spaces read as one, as Markdown
// shows them. Markup, a stray variable and digits that are no number
// have no plain reading, so they give null instead of a surprising string.
function plain(text) {
  if (!/^[\p{L}\p{N}][^"`*<>[\]\\|\p{C}\p{Zl}\p{Zp}]*$/u.test(text)) return null;
  if (/^[\d.,]+$/.test(text) || SCIENTIFIC.test(text) || DATE.test(text) || /^https?:\/\//i.test(text) || /(?:^|[^\p{L}\p{N}])\?[A-Za-z]/u.test(text)) return null;
  return text.replace(/\p{Zs}+/gu, ' ').normalize();
}

const NUMBER = /-?\d+(?:\.\d+)?(?:[eE][-+]?\d+)?/y;
function number(text, at) {
  // A telephone number or a product code is no quantity. Reading one as a
  // number would drop its zeros or change it altogether.
  if (/^-?0\d/.test(text)) fail(at, 'quote the code "' + text + '", or write the number without leading zeros');
  if (text.includes('E')) fail(at, 'quote the code "' + text + '", or write the number with a small e');
  const value = readNumber(text);
  if (typeof value === 'number' && !Number.isFinite(value)) fail(at, 'the number ' + text + ' is too large');
  return value;
}

function term(text, at, variables, labels) {
  NUMBER.lastIndex = 0;
  if (NUMBER.exec(text)?.[0] === text) return number(text, at);
  if (DATE.test(text)) return readDate(text) ?? fail(at, 'there is no date ' + text + '; quote it if it is something else');
  if (text.startsWith('"')) {
    try { return JSON.parse(text).normalize(); } catch { fail(at, 'invalid quoted string'); }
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
    const thing = link.href.startsWith('#') ? call('$local', at.number, link.href.slice(1).normalize()) : call('iri', link.href);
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

// An atom, or with never its denial.
function denial(text, at, variables, labels) {
  const never = /^never\s+(?=[A-Za-z])/.exec(text);
  return { ...atom(never ? text.slice(never[0].length) : text, at, variables, labels), never: never !== null };
}

// The parts between the words or outside values and parentheses.
function alternatives(text) {
  const parts = [];
  let depth = 0, start = 0;
  for (const match of text.matchAll(new RegExp(VALUES + '|([()])|(\\s+or\\s+)', 'g'))) {
    if (match[1]) depth += match[1] === '(' ? 1 : -1;
    else if (match[2] && depth === 0) {
      parts.push(text.slice(start, match.index));
      start = match.index + match[0].length;
    }
  }
  return [...parts, text.slice(start)];
}

// What a question or an expectation asks: a relation, or about every case.
function asked(text, at, variables, labels) {
  if (alternatives(text).length > 1) fail(at, 'ask about one relation; or belongs in a rule head');
  const [, asks, rest] = /^(?:(certain|open)\s+(?=[A-Za-z]))?(.*)$/.exec(text);
  const goal = denial(rest, at, variables, labels);
  if (goal.never && !asks) fail(at, 'ask certain ' + text + ' or open ' + text);
  return { ...goal, asks };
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
    return;
  }
  const [, not, certain, rest] = /^(not\s+)?(certain\s+(?=[A-Za-z]))?(.*)$/.exec(text);
  if (/^open\s+[A-Za-z]/.test(rest)) fail(at, 'open asks a question; a condition can use certain or not certain');
  if (not || certain || /^never\s+[A-Za-z]/.test(rest)) {
    const goal = { ...denial(rest, at, variables, labels), asks: certain && 'certain' };
    if (not && goal.never && !certain) fail(at, 'write not certain ' + rest + ', or the relation without not and never');
    (not ? rule.negative : certain ? rule.positive : rule.denied).push(goal);
  } else {
    const found = comparisonIn(text);
    if (!found && alternatives(text).length > 1) fail(at, 'or belongs in a rule head; write one rule for each alternative condition');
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
// calculates it, and later conditions and the head can use the result. A
// program with only integer calculations uses LS arithmetic as it is, and
// one with decimals or floats the rules of md-decimal.js.
function tests({ positive, tests, variables }, decimals) {
  const known = new Set(positive.flatMap((goal) => goal.args).filter((arg) => arg instanceof Var));
  const label = (variable) => [...variables].find(([, other]) => other === variable)[0];
  const goals = [], numbers = new Set();
  // A value of the wrong kind ends the run. Failing instead would give no
  // answer, which reads as a no.
  const require = (kind, variable, what) =>
    goals.push(call('once', call('or', call(kind, variable), call('raise_error', 'arithmetic: ' + label(variable) + ' must be ' + what))));
  let calculation = null;
  for (const { symbol, left, right, at } of tests) {
    const assigned = symbol === '=' && right.calculated && left.value instanceof Var && !known.has(left.value);
    const used = new Set([...(assigned ? [] : left.variables), ...right.variables]);
    for (const variable of used) {
      if (!known.has(variable)) fail(at, label(variable) + ' needs a positive body relation or an earlier calculation');
    }
    if (assigned || left.calculated || right.calculated || (symbol !== '=' && symbol !== '!=')) {
      const calculated = left.calculated || right.calculated;
      // Arithmetic also recognizes constants such as pi. A value in Markdown
      // with that text is a string, so only numbers may reach it.
      for (const side of [left, right]) {
        if (side.calculated || side.value instanceof Var || isNumber(side.value) || (isDate(side.value) && !calculated)) continue;
        fail(at, symbol + (calculated ? ' requires numbers' : ' requires numbers or dates'));
      }
      // One test per variable is enough, and a result is always a number.
      for (const variable of used) {
        if (numbers.has(variable)) continue;
        if (decimals && !calculated) require('md:ordered', variable, 'a number or a date');
        else {
          require(decimals ? 'md:number' : 'is_number', variable, calculated ? 'a number' : 'a number or a date');
          numbers.add(variable);
        }
      }
      const operation = assigned ? 'is' : numeric.get(symbol);
      const goal = !decimals ? call(operation, left.value, right.value) :
        assigned ? call('md:is', left.value, markNative(right.value)) : call('md:compare', operation, markNative(left.value), markNative(right.value));
      // LS sets a goal with an unbound variable aside when it raises an error.
      // Alone in once, an undefined calculation ends the run where it stands.
      goals.push(assigned ? call('once', goal) : goal);
    } else goals.push(call(comparisons.get(symbol), left.value, right.value));
    if (assigned) {
      known.add(left.value);
      numbers.add(left.value);
      calculation ??= at;
    }
  }
  return { goals, known, calculation };
}

// A thing that some introduces exists because the rule applies, so nothing in
// the body can know it. It is of use only in the head.
function introduced({ heads: [head], positive, negative, some, variables }, known, decided) {
  for (const [variable, at] of some) {
    if (decided) fail(at, 'some cannot introduce a thing in a conclusion that a case decides');
    const label = [...variables].find(([, other]) => other === variable)[0];
    if (known.has(variable) || [...positive, ...negative].some((goal) => goal.args.includes(variable))) {
      fail(at, 'some ' + label + ' introduces a new thing, so no other condition can use ' + label);
    }
    if (!head.args.includes(variable)) fail(at, 'some ' + label + ' needs ' + label + ' in the rule head');
  }
}

// Recursion through a calculation or a new thing could go on forever. Every
// other rule only recombines values, so refusing these keeps each run finite.
function checkCreation({ heads, positive, negative }, at, what, rules) {
  const pending = [...positive, ...negative].map((goal) => goal.name), seen = new Set();
  for (const relation of pending) {
    if (heads.some((head) => head.name === relation)) fail(at, what + ' cannot depend on its own result through ' + relation);
    if (seen.has(relation)) continue;
    seen.add(relation);
    for (const rule of rules) {
      if (rule.heads.some((head) => head.name === relation)) pending.push(...[...rule.positive, ...rule.negative].map((goal) => goal.name));
    }
  }
}

// The relations that a case decides (LS-SPEC Section 6.5): those of
// alternatives and denials, and all that follows from them.
function openRelations({ rules, questions, checks }) {
  const open = new Set([...questions, ...checks].flatMap(({ goal }) => (goal.never ? [goal.name] : [])));
  for (const { heads, positive, negative, denied } of rules) {
    for (const goal of [...heads, ...positive, ...negative, ...denied]) if (goal.never || (heads.length > 1 && heads.includes(goal))) open.add(goal.name);
  }
  for (let size = -1; size < open.size;) {
    size = open.size;
    for (const { heads, positive, denied } of rules) {
      if (denied.length || positive.some((goal) => !goal.asks && open.has(goal.name))) heads.forEach((head) => open.add(head.name));
    }
  }
  return open;
}

const SECTIONS = ['Facts', 'Rules', 'Questions', 'Expectations'];

// The section a title seems to mean, although it is not written as one.
function resembles(title) {
  const word = title.toLowerCase().replace(/[\s:.]+$/, '');
  return SECTIONS.find((section) => {
    const singular = section.toLowerCase().slice(0, -1);
    return word === singular || word === singular + 's' || (singular.length > 5 && word.length > 5 && distance(word, singular + 's') <= 2);
  });
}

// The number of letters to insert, delete or replace, from one word to another.
function distance(from, to) {
  let row = Array.from({ length: to.length + 1 }, (_, i) => i);
  for (const [i, letter] of [...from.slice(0, 20)].entries()) {
    const next = [i + 1];
    for (let j = 0; j < to.length; j++) next.push(Math.min(row[j + 1] + 1, next[j] + 1, row[j] + (letter === to[j] ? 0 : 1)));
    row = next;
  }
  return row[to.length];
}

// Prose is free, but a line that a reader takes for a list item or a table row
// must be one. A condition or fact that quietly disappears changes the
// answers, and the proof would still check.
function checkProse(text, at, section, { indented, bullet }) {
  const item = /^(?:[-*+]|\d{1,9}[.)])\s+\S/.test(text), row = text.startsWith('|');
  if (indented) {
    if (item || row || bullet) fail(at, 'an indented line is not read; remove the indentation, or put an example in a code fence');
    return;
  }
  if (/^\d{1,9}[.)]\s/.test(text)) fail(at, 'start a list item with - and not with a number');
  if (/^[-+](?=[?\p{L}([])/u.test(text) || /^\*(?=[?\p{L}([])[^*]*$/u.test(text)) fail(at, 'put a space after the ' + text[0] + ' of a list item');
  if (row) fail(at, 'a table belongs under ## Facts');
  if (section === 'Facts' && fields(text.replace(/`[^`]*`/g, ''), '|')?.length > 1) fail(at, 'start and end a table row with |');
  if (bullet) fail(at, 'write a list item on one line, and leave an empty line before other text');
}

function read(text, file, program) {
  const { labels } = program;
  const number = BigInt(++program.files);
  let section, table, rule;
  const finish = () => {
    if (table && !table.divider) fail(table.at, 'expected a header row and a separator row');
    // Alternatives and denials about named things need no condition.
    if (rule && !rule.positive.length && (rule.conditions || (rule.heads.length === 1 && !rule.heads[0].never))) {
      fail(rule.heads[0].at, 'a rule needs a positive relation');
    }
    table = rule = null;
  };
  let previous = null;
  for (const { line, kind, text: s, indented } of markdownLines(text)) {
    const at = { file, line, number };
    if (kind === 'unclosed') fail(at, 'unclosed code fence or comment');
    const before = previous?.line === line - 1 ? previous : null;
    previous = kind === 'text' ? { line, text: s, bullet: /^[-*+]\s+/.test(s) } : null;
    if (section && indented) checkProse(s.trim(), at, section, { indented, bullet: before?.bullet });
    if (kind !== 'text') continue;
    if (before && /^(?:=+|-+)$/.test(s) && resembles(before.text)) fail(at, 'write the heading as ## ' + resembles(before.text));
    const heading = /^(#{1,6})\s+(.+)$/.exec(s);
    if (heading) {
      finish();
      const title = heading[2].replace(/\s+#+$/, '');
      const meant = section && heading[1].length > 2 ? null : resembles(title);
      if (meant && (heading[1] !== '##' || title !== meant)) fail(at, 'write the heading as ## ' + meant);
      if (heading[1].length <= 2) section = heading[1] === '##' && SECTIONS.includes(title) ? title : null;
      else if (heading[1] === '###' && section === 'Facts') {
        if (!name.test(title)) fail(at, 'expected a table name');
        table = { name: title, at };
      } else if (heading[1] === '###' && section === 'Rules') {
        const variables = new Map();
        const heads = alternatives(title).map((part) => denial(part, at, variables, labels));
        rule = { heads, variables, labels, conditions: 0, positive: [], negative: [], denied: [], tests: [], some: new Map() };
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
      if (section === 'Facts') fail(at, 'write facts as the rows of a table');
      if (section === 'Rules') {
        if (!rule) fail(at, 'give the rule head in a ### heading');
        rule.conditions++;
        condition(rule, item, at);
      } else if (section === 'Questions') {
        const variables = new Map();
        program.questions.push({ goal: asked(item, at, variables, labels), variables, text: item });
      } else if (section === 'Expectations') {
        const box = /^\[([ xX])\]\s+(.+)$/.exec(item);
        if (!box) fail(at, 'expected [x] or [ ] before a ground relation');
        program.checks.push({ goal: asked(box[2], at, null, labels), expected: box[1] !== ' ', text: item });
      }
    } else if (section) checkProse(s, at, section, { bullet: before?.bullet });
  }
  finish();
}

export function compileMd(inputs) {
  const data = { tables: [], facts: [], rules: [], questions: [], checks: [], labels: new Map(), files: 0 };
  for (const [text, file] of inputs) read(text, file, data);
  const { tables, facts, rules, questions, checks } = data;
  if (!questions.length) throw new EyemindError('Logic Markdown: list at least one question under ## Questions');
  const arities = new Map();
  for (const { name, columns, args, at } of [...tables, ...rules.flatMap((rule) => rule.heads)]) {
    const count = columns ?? args.length;
    if (arities.has(name) && count !== arities.get(name)) fail(at, 'inconsistent arity for ' + name);
    arities.set(name, count);
  }
  const open = openRelations(data);
  const relation = ({ name, args, at, never, asks }) => {
    if (!arities.has(name)) fail(at, 'unknown relation ' + name);
    if (args.length !== arities.get(name)) fail(at, name + ' expects ' + arities.get(name) + ' arguments');
    const stated = new Struct('$md:' + name, args), about = never ? call('never', stated) : stated;
    return asks === 'certain' ? call('certain', about) : about;
  };
  // Absence says nothing about what a case decides.
  const settled = (goal, instead) => {
    if (!goal.asks && open.has(goal.name)) fail(goal.at, 'a case decides ' + goal.name + ', so ' + instead);
  };
  const { emit, clauses, sources, stateHelpers } = statements();
  const decimals = rules.some((rule) => rule.tests.length) && (facts.some(({ args }) => args.some((arg) => needsDecimals(arg, false))) ||
    rules.some(({ heads, positive, tests }) => [...heads, ...positive].some(({ args }) => args.some((arg) => needsDecimals(arg, false))) ||
      tests.some(({ left, right }) => [left, right].some(({ value, calculated }) => needsDecimals(value, calculated)))));
  const witnesses = new Map();
  for (const fact of facts) emit('fact', relation(fact), [], fact.at.line, fact.at.file);
  for (const rule of rules) {
    const { heads: [head], heads, variables, positive, negative, denied } = rule;
    const { goals, known, calculation } = tests(rule, decimals);
    for (const [label, variable] of variables) {
      if (!known.has(variable) && !rule.some.has(variable)) fail(head.at, label + ' needs a positive body relation, a calculation or some ' + label);
    }
    for (const [label, variable] of variables) {
      const goal = denied.find(({ args }) => args.includes(variable));
      if (goal && !positive.some(({ args }) => args.includes(variable))) fail(goal.at, label + ' needs a positive body relation besides never');
    }
    for (const goal of negative) settled(goal, 'write not certain ' + goal.name + '(...), or never ' + goal.name + '(...) where it is false');
    const about = [...positive, ...negative].find((goal) => goal.asks), concluded = heads.find((goal) => open.has(goal.name));
    if (about && concluded) fail(about.at, 'a condition with certain cannot lead to ' + concluded.name + ', which a case decides');
    introduced(rule, known, concluded !== undefined);
    if (calculation) checkCreation(rule, calculation, 'a calculation', rules);
    if (rule.some.size) checkCreation(rule, rule.some.values().next().value, 'a new thing', rules);
    const body = positive.map(relation);
    body.push(...denied.map(relation), ...goals, ...negative.map((goal) => call('not', relation(goal))));
    const conclusion = heads.length > 1 ? call('or', ...heads.map(relation)) : relation(head);
    emit(body.length ? 'forward' : 'fact', conclusion, body, head.at.line, head.at.file);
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
    settled(goal, 'ask certain ' + text + ' or open ' + text);
    const shown = [...variables.values()], columns = [...variables.keys()].map((v) => v.slice(1));
    let pattern = relation(goal);
    if (goal.asks === 'open') {
      // The case is a column of its own, with a name no variable can have.
      shown.push(new Var('V' + variables.size));
      columns.push('open case');
      pattern = call('open_case', pattern, shown.at(-1));
    }
    const answer = shown.length ? new Struct(key, shown) : key;
    emit('forward', answer, [pattern], goal.at.line, goal.at.file);
    emit('query', answer, [], null, null);
    outputs.set(key, { text, columns });
  }
  // A satisfied check has no solutions. A mismatch raises an error during
  // evaluation of the original questions, including in the proof checker.
  for (const { goal, expected, text } of checks) {
    settled(goal, 'expect certain or open');
    const pattern = goal.asks === 'open' ? call('open_case', relation(goal), new Var('_')) : relation(goal);
    const mismatch = expected ? call('not', pattern) : pattern;
    const message = goal.at.file + ': line ' + goal.at.line + ': Logic Markdown: unmet expectation ' + text;
    emit('query', call('and', mismatch, call('raise_error', message)), [], goal.at.line, goal.at.file);
  }
  if (decimals) stateHelpers('Logic Markdown decimal arithmetic', mdDecimalRules());
  // Only a program that mentions cases asks for their translation.
  if (open.size || [...questions, ...checks].some(({ goal }) => goal.asks) || rules.some(({ positive, negative }) => [...positive, ...negative].some((goal) => goal.asks))) {
    for (const source of sources) source.cases = true;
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
const literal = (arg) => isDate(arg) ? dateText(arg) : isNumber(arg) ? numberText(arg) : (plain(arg) === arg && !arg.includes(',')) ? arg : JSON.stringify(arg);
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
    if (!(arg instanceof Struct) || isDecimal(arg) || isDate(arg)) return escape(literal(arg));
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

// The order of answers: the LS order of terms, with decimals among the numbers.
function compareAnswers(left, right) {
  if (typeof left === 'string') return 0;
  for (const [i, l] of left.args.entries()) {
    const r = right.args[i];
    const order = isNumber(l) && isNumber(r) ? compareNumeric(l, r) : isNumber(l) ? -1 : isNumber(r) ? 1 : compareTerms(l, r);
    if (order) return order;
  }
  return 0;
}

export function writeMd(result, loaded) {
  return answers(result, loaded, presenter(loaded));
}

function answers(result, loaded, show) {
  if (result.answers.includes("'false'")) {
    return '## Answers\n\nThe facts and rules contradict each other, so no question has an answer.\n';
  }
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
      for (const answer of found.sort(compareAnswers)) lines.push(row(answer.args.map((arg) => cell(arg, show))));
    }
  }
  return lines.join('\n') + '\n';
}

// A value, or in the column of an open case its literals, the denials last.
function cell(arg, show) {
  if (!(arg instanceof Struct && arg.name === '.')) return show(arg);
  const denied = (goal) => goal.name === 'never';
  return properListItems(arg).sort((left, right) => denied(left) - denied(right)).map((goal) => describe(goal, show)).join(', ');
}

// Markdown for a premise, with its data escaped and its links live.
function describe(goal, show) {
  if (goal.name === 'once' || goal.name === 'md:native') return describe(goal.args[0], show);
  if (goal.name === 'md:is') return describe(call('is', ...goal.args), show);
  if (goal.name === 'md:compare') return describe(call(...goal.args), show);
  const inner = (arg) => describe(arg, show);
  if (!(goal instanceof Struct) || ['iri', '$local', 'skolem', 'decimal', '$date'].includes(goal.name)) return show(goal);
  if (goal.name === 'cases:clause') {
    // Of the literals of which one holds, the denied atoms read as conditions.
    const clause = properListItems(goal.args[1]), denied = clause.filter(({ name }) => name === 'never');
    const heads = denied.length < clause.length ? clause.filter((item) => !denied.includes(item)) : [denied.shift()];
    return heads.map(inner).join(' or ') + (denied.length ? ' if ' + denied.map(({ args: [atom] }) => inner(atom)).join(' and ') : '');
  }
  if (goal.name === 'open_case') return 'open ' + inner(goal.args[0]);
  if (['not', 'never', 'certain'].includes(goal.name)) return goal.name + ' ' + inner(goal.args[0]);
  if (goal.name.startsWith('$md:')) return escape(goal.name.slice(4)) + '(' + goal.args.map(inner).join(', ') + ')';
  const symbol = goal.name === 'is' ? '=' : symbols.get(goal.name);
  if (goal.name in precedence) {
    // Keep only the parentheses that the order of the operators needs.
    const rank = precedence[goal.name], power = goal.name === 'pow';
    const side = (arg, first) => {
      if (arg.name === 'md:native') arg = arg.args[0];
      const inside = arg instanceof Struct ? precedence[arg.name] ?? 4 : 4;
      const wrap = inside < rank || (inside === rank && first === power) || (power && first && isNumber(arg) && isNegative(arg));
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
  const { claims, certificate, stepOf } = readProof(document);
  const { program } = loaded, show = presenter(loaded);
  const lines = [answers(report, loaded, show).trimEnd(), '', '## Evidence', ''];
  const pending = claims.includes('false') ? [] : claims.flatMap((claim) => stepOf(claim).uses);
  const shown = new Set();
  const given = (statements) => statements.map((term) => describe(term, show)).join('; ');
  // A single literal of a case that holds is explained as that literal.
  const plainly = (goal) => {
    const by = goal.name === 'cases:clause' && stepOf(goal)?.by;
    return by && program.byId.get(Number(by.args[0])).origin === 0 ? properListItems(goal.args[1])[0] : goal;
  };
  if (claims.includes('false')) {
    const statements = connectedStatements(stepOf('false').uses.find(({ name }) => name === 'cases:connected')).map(plainly);
    lines.push('- No case is left, given ' + given(statements) + '.');
    pending.push(...statements);
  }
  for (const goal of pending) {
    const key = write(goal);
    if (shown.has(key)) continue;
    shown.add(key);
    const label = describe(goal, show);
    if (goal.name === 'certain' || goal.name === 'open_case') {
      const [about] = goal.args;
      const statements = caseStatements(certificate, about.name === 'never' ? about.args[0] : about)?.map(plainly);
      if (!statements) lines.push('- ' + label + ' because it holds without alternatives.');
      else if (goal.name === 'certain') lines.push('- ' + label + ' in every case, given ' + given(statements) + '.');
      else lines.push('- ' + label + ' in the case ' + cell(goal.args[1], show) + ', given ' + given(statements) + '.');
      pending.push(...(statements ?? [about]));
      continue;
    }
    const step = stepOf(goal);
    // A contradiction can stop the run before the proof records this step.
    if (!step && goal.name === 'cases:clause') continue;
    if (!step?.uses.length) lines.push('- ' + label + ' is a given fact.');
    else {
      const id = Number(step.by.args[0]);
      const source = program.sources[(program.byId.get(id).origin || id) - 1];
      const uses = step.uses.filter((term) => !['cases:possible', 'true'].includes(term.name ?? term));
      const reasons = uses.filter((term) => !(term.name === 'once' && term.args[0].name === 'or')).map((term) => describe(term, show));
      const place = ' (' + escape(source.file.replace(/[\r\n]+/g, ' ')) + ', line ' + source.line + ').';
      lines.push('- ' + label + (reasons.length ? ' follows from ' + reasons.join(' and ') : ' is stated') + place);
      for (const premise of uses) if (premise.name.startsWith('$md:') || ['never', 'certain'].includes(premise.name)) pending.push(premise);
    }
  }
  if (!claims.length) lines.push('No question has a matching fact.');
  return lines.join('\n') + '\n';
}
