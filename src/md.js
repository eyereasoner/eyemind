// Logic Markdown (MD-SPEC.md). Only reserved sections contribute clauses.
// A rule's variables are local, and all its values come from positive atoms.
import { SUM_RULES, isSum } from './amounts.js';
import { caseStatements, connectedStatements } from './cases.js';
import { dataFacts, dataRules, messageFacts, rdfValue, readsMessages, valueRules } from './md-data.js';
import { MOD_RULES, compareNumeric, dateText, hasDate, isDate, isDecimal, isNegative, isNumber, markNative, mdDecimalRules, needsDecimals, numberText, readDate, readNumber } from './md-decimal.js';
import { RELATION, VALUES, fields, linkParts, markdownLines, references, shortLinks, withLinks } from './md-lines.js';
import { LIST_RULES, counters, creates, isList, listTerm, places, readsAsList, showList, showParts, variablesOf } from './md-lists.js';
import { reasonsAgainst } from './md-why-not.js';
export { whyNotMd } from './md-why-not.js';
import { TOTALS, conjuncts, factsOf, isCollection, partsBetween, relabeled, replaced, totalGoals, totalOf, totalRules, totalTables } from './md-totals.js';
import { Program } from './program.js';
import { checkProof, readProof } from './proof.js';
import { DEFAULT_GRAPH } from './rdf.js';
import { readTerm } from './reader.js';
import { statements } from './statement.js';
import { Env, EyemindError, Struct, Var, compareTerms, compareText, flattenConjunction, freshTerm, key, properListItems, unify } from './terms.js';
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
...['log', 'atan2', 'min', 'max', 'mod'].map((name) => [name, [name, 2]])]);
const symbols = new Map([...comparisons, ...numeric, ...arithmetic].map(([symbol, predicate]) => [predicate, symbol]));
const fail = ({ file, line }, message) => { throw new EyemindError(line === null ? `${file}: ${message}` : `${file}: line ${line}: Logic Markdown: ${message}`); };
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

export function term(text, at, variables, labels) {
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
  if (text.startsWith('(')) return listTerm(text, (item) => term(item, at, variables, labels), (message) => fail(at, message), variables?.joins && ((parts) => {
    const result = new Var('Joined' + variables.joins.length);
    variables.joins.push({ parts, result });
    return result;
  }));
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

// Written with a parenthesis directly after its name, unlike a title such as Loans (2027).
const directAtom = new RegExp('^' + RELATION + '\\(.*\\)$', 's');
// A relation named by an address is the RDF property with that address. A name
// has no colon, so the address itself can stand for it.
const relationAtom = new RegExp('^(' + RELATION + ')\\s*\\((.*)\\)$', 's'), startsAtom = new RegExp('^' + RELATION + '\\s*\\(');
const isProperty = (name) => name.includes(':');
function atom(text, at, variables, labels) {
  const match = relationAtom.exec(text);
  if (!match) {
    const [, label] = /^(\[[^\[\]]+\])\([^,]*\)$/.exec(text) ?? [];
    if (label) fail(at, label + ' has one place here, and a property has a subject and a value; write a class as in [type](Ann, ' + label + '), with the address of rdf:type for [type]');
    fail(at, 'expected a relation such as parent(Alice, ?child)');
  }
  const link = linkParts(match[1]), args = (places(match[2]) ?? fail(at, 'unterminated quoted string')).map((value) => term(value, at, variables, labels));
  if (!link) return { name: match[1], at, args };
  if (link.href.startsWith('#')) fail(at, 'a relation is a name, or the address of an RDF property');
  if (args.length < 2 || args.length > 4) fail(at, 'a property such as ' + match[1] + ' has a subject and a value, and can have a third place for their graph or message, or two for both');
  term(match[1], at, null, labels);
  return { name: link.href, at, args };
}

// An atom, or with never its denial.
function denial(text, at, variables, labels) {
  const never = /^never\s+(?=[A-Za-z[<])/.exec(text);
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
  if (comparisonIn(text)) fail(at, 'a question or expectation asks about a relation; conclude one from the comparison in a rule');
  if (alternatives(text).length > 1) fail(at, 'ask about one relation; or belongs in a rule head');
  const [, asks, rest] = /^(?:(certain|open)\s+(?=[A-Za-z[<]))?(.*)$/.exec(text);
  const goal = denial(rest, at, variables, labels);
  if (goal.never && !asks) fail(at, 'ask certain ' + text + ' or open ' + text);
  return { ...goal, asks };
}

// One side of a comparison: a value, or a calculation. A calculation has a
// spaced operator or starts with a parenthesis or one of the functions.
const calculates = new RegExp('^\\(|^(?:' + [...functions.keys(), 'count', 'sum', 'list', 'length'].join('|') + ')\\(|\\s[-+*/^]\\s');
function operand(text, at, rule) {
  const { variables, labels, amounts, unknown } = rule;
  if (/^(?:avg|average|mean)\(/.test(text)) fail(at, 'divide a sum by a count for an average, as in sum(?price for price(?tool, ?price)) / count(price(?tool, ?price))');
  if (readsAsList(text)) {
    const value = term(text, at, variables, labels);
    return { value, calculated: false, variables: variablesOf([value]) };
  }
  const [, word] = /^([A-Za-z]\w*)\(/.exec(text) ?? [];
  if (!amounts.has(word) && (new RegExp('^(?:' + VALUES + ')$').test(text) || !calculates.test(text))) {
    if (/^(?:\?\w+|\d+)[-+*/^](?:\?\w+|\d+)$/.test(text)) fail(at, 'put spaces around an arithmetic operator, or quote the text ' + text);
    const value = term(text, at, variables, labels);
    return { value, calculated: false, variables: new Set(value instanceof Var ? [value] : []) };
  }
  const used = new Set();
  const value = expression(text, at, used, (name) => term(name, at, variables, labels), (name, args) => {
    if (!amounts.has(name) && name === 'length') {
      const list = term(args.trim(), at, variables, labels), result = new Var('Length' + rule.lengths.length);
      if (!(list instanceof Var) && !isList(list)) fail(at, 'length takes a list, as in length(?list)');
      rule.lengths.push({ list, result, at });
      return result;
    }
    if (!amounts.has(name)) return TOTALS.includes(name) ? total(name, args, at, rule) : null;
    const thing = call('$amount:' + name, ...split(args, ',', at).map((arg) => term(arg, at, variables, labels)));
    if (amounts.get(name) !== null && amounts.get(name) !== thing.args.length) fail(at, 'inconsistent arity for ' + name);
    amounts.set(name, thing.args.length);
    unknown.push(thing);
    return thing;
  });
  return { value, calculated: true, variables: used };
}

// The relations between the parentheses of count, or after the word for in
// sum, min and max, or null for min and max of two calculations.
function total(name, text, at, rule) {
  const written = (item) => name + '(' + item + ')', example = written(name === 'count' ? 'loan(?person, ?tool)' : '?price for price(?tool, ?price)');
  const parts = partsBetween(text, '\\s+for\\s+', VALUES);
  if (parts.length === 1 && functions.has(name)) return null;
  if (parts.length !== (name === 'count' ? 1 : 2)) fail(at, 'write ' + name + ' as in ' + example);
  const totals = rule.totals.length, unknown = rule.unknown.length;
  const atoms = partsBetween(parts.at(-1), ',', VALUES).map((part) => {
    const goal = part.trim();
    if (/^(?:not|never|certain|some|open)\s/.test(goal) || comparisonIn(goal) || !startsAtom.test(goal)) fail(at, name + ' takes relations, as in ' + example + '; conclude anything else in a rule of its own, and use that relation');
    return atom(goal, at, rule.variables, rule.labels);
  });
  const value = name === 'count' ? null : operand(parts[0].trim(), at, rule);
  if (rule.totals.length > totals) fail(at, 'a total inside another needs a rule of its own');
  if (rule.unknown.length > unknown) fail(at, name + ' takes known numbers, not an unknown amount');
  if (value && !value.variables.size) fail(at, name + ' needs a variable before for, as in ' + example);
  if (name !== 'list' && isList(value?.value)) fail(at, name + ' takes numbers' + (name === 'sum' ? '' : ' or dates') + ', not a list');
  const found = { name, atoms, value, at, result: new Var('Total' + rule.totals.length) };
  rule.totals.push(found);
  return found.result;
}

const isAmount = (term) => term instanceof Struct && term.name.startsWith('$amount:');
const hasAmount = (term) => isAmount(term) || (term instanceof Struct && term.args.some(hasAmount));

// A calculation as products of a known number and an unknown amount. The known
// part is the product with '1'.
function products(term, at) {
  if (isAmount(term)) return [[1n, term]];
  if (!hasAmount(term)) return [[term, '1']];
  const [left, right] = term.args;
  const times = (factor, parts) => parts.map(([known, amount]) => [multiplied(factor, known), amount]);
  if (term.name === 'add') return [...products(left, at), ...products(right, at)];
  if (term.name === 'sub') return [...products(left, at), ...times(-1n, products(right, at))];
  if (term.name === 'mul' && hasAmount(left) && hasAmount(right)) fail(at, 'an unknown amount can be multiplied only by a known number');
  if (term.name === 'mul') return hasAmount(left) ? times(right, products(left, at)) : times(left, products(right, at));
  if (term.name === 'div') fail(at, 'an unknown amount cannot be divided; multiply the other side instead');
  fail(at, 'an unknown amount can be added, subtracted and multiplied by a known number, and nothing else');
}

function multiplied(factor, known) {
  if (known === 1n) return factor;
  if (factor === 1n) return known;
  if (typeof factor === 'bigint' && typeof known === 'bigint') return factor * known;
  if (factor === -1n && isDecimal(known)) return call('decimal', -known.args[0], known.args[1]);
  return call('mul', factor, known);
}

// The comparison in a head or condition, when it is about unknown amounts.
function comparison(text, at, rule) {
  const { symbol, index } = comparisonIn(text);
  const before = rule.unknown.length, totals = rule.totals.length, lengths = rule.lengths.length;
  const [left, right] = [text.slice(0, index), text.slice(index + symbol.length)].map((side) => operand(side.trim(), at, rule));
  if (rule.unknown.length > before && rule.totals.length > totals) fail(at, 'an unknown amount cannot be compared with a total; calculate the total in a rule of its own');
  return { symbol, left, right, at, unknown: rule.unknown.length > before, totals: rule.totals.slice(totals), lengths: rule.lengths.slice(lengths) };
}

// Read a whole calculation by precedence: ^ from right to left, then * and /,
// then + and -, both from left to right.
function expression(text, at, used, variable, amount) {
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
    const [day] = /^\d{4}-\d{2}-\d{2}(?![\w-])/.exec(text.slice(index)) ?? [];
    if (day) {
      index += day.length;
      return term(day, at);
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
    if (!functions.has(word) || TOTALS.includes(word)) {
      const close = closing(text, index), thing = close < 0 ? null : amount(word, text.slice(index + 1, close));
      if (thing) {
        index = close + 1;
        return thing;
      }
    }
    if (!functions.has(word)) fail(at, 'unknown function ' + word + '; the functions are ' + [...functions.keys(), 'count', 'sum', 'list', 'length'].join(', '));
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

// Where the parenthesis at this position closes, outside values.
function closing(text, start) {
  let depth = 0;
  for (const match of text.slice(start).matchAll(new RegExp(VALUES + '|([()])', 'g'))) {
    if (match[1]) depth += match[1] === '(' ? 1 : -1;
    if (match[1] && depth === 0) return start + match.index;
  }
  return -1;
}

// The first comparison operator outside values and parentheses, if any.
export function comparisonIn(text) {
  let depth = 0;
  for (const match of text.matchAll(new RegExp(VALUES + '|([()])|(!=|<=|>=|=|<|>)', 'g'))) {
    if (match[1]) depth += match[1] === '(' ? 1 : -1;
    else if (match[2] && depth === 0) return { symbol: match[2], index: match.index };
  }
  return null;
}

// A fact is one relation of values.
function fact(text, at, labels) {
  if (comparisonIn(text) || alternatives(text).length > 1 || /^(?:not|never|certain|open)\s/.test(text)) fail(at, 'a fact is one relation such as parent(Alice, Ben); write anything else as a rule');
  return atom(text, at, null, labels);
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
  const [, not, certain, rest] = /^(not\s+)?(certain\s+(?=[A-Za-z[<]))?(.*)$/.exec(text);
  if (/^open\s+[A-Za-z[<]/.test(rest)) fail(at, 'open asks a question; a condition can use certain or not certain');
  if (not || certain || /^never\s+[A-Za-z[<]/.test(rest)) {
    const goal = { ...denial(rest, at, variables, labels), asks: certain && 'certain' };
    if (not && goal.never && !certain) fail(at, 'write not certain ' + rest + ', or the relation without not and never');
    (not ? rule.negative : certain ? rule.positive : rule.denied).push(goal);
  } else {
    const found = comparisonIn(text);
    if (!found && alternatives(text).length > 1) fail(at, 'or belongs in a rule head; write one rule for each alternative condition');
    if (!found && startsAtom.test(text)) {
      rule.positive.push(atom(text, at, variables, labels));
      return;
    }
    if (!found) {
      const parts = partsBetween(text, '\\s+(?:not\\s+)?in\\s+', VALUES);
      if (parts.length !== 2) fail(at, 'expected a relation or comparison');
      const [left, right] = parts.map((part) => term(part.trim(), at, variables, labels));
      if (!(right instanceof Var) && !isList(right)) fail(at, 'in needs a list after it, as in ?city in ?route');
      const symbol = text.slice(parts[0].length, text.length - parts[1].length).trim().replace(/\s+/, ' ');
      const side = (value) => ({ value, calculated: false, variables: variablesOf([value]) });
      rule.tests.push({ symbol, left: side(left), right: side(right), at, totals: [], lengths: [] });
      return;
    }
    const compared = comparison(text, at, rule);
    if (compared.unknown && compared.symbol === '!=') fail(at, 'write one rule with < and one with > instead of != about an unknown amount');
    (compared.unknown ? rule.sums : rule.tests).push(compared);
  }
}

// The variables of a calculation that must be numbers: all but those that are
// added or subtracted as they are, or compared, which can be dates.
function undatable(value, direct = true, found = new Set()) {
  if (value instanceof Var) { if (!direct) found.add(value); }
  else if (value instanceof Struct) for (const arg of value.args) undatable(arg, value.name === 'add' || value.name === 'sub', found);
  return found;
}

// Order the tests as written. An equality that starts with a new variable
// calculates it, and later conditions and the head can use the result. A
// program with only integer calculations uses LS arithmetic as it is, and
// one with decimals or floats the rules of md-decimal.js.
function tests({ positive, tests, variables, totals = [] }, decimals, dates, relation) {
  const known = variablesOf(positive.flatMap((goal) => goal.args));
  const label = (variable) => [...variables].find(([, other]) => other === variable)[0];
  const goals = [], numbers = new Set(), ordered = new Set();
  // A value of the wrong kind ends the run. Failing instead would give no
  // answer, which reads as a no.
  const require = (kind, variable, what) =>
    goals.push(call('once', call('or', call(kind, variable), call('raise_error', 'arithmetic: ' + label(variable) + ' must be ' + what))));
  let calculation = null;
  const inside = new Map(), locals = [];
  // The goals of a total. A variable that the rule does not know yet is its own.
  const collect = (total) => {
    const own = new Map();
    for (const variable of variablesOf(total.atoms.flatMap(({ args }) => args))) {
      if (known.has(variable)) continue;
      own.set(variable, new Var(variable.name + 'In' + totals.indexOf(total)));
      inside.set(variable, total.name);
      // A proof tells the variables of two totals apart, also with one name.
      let name = label(variable);
      while (locals.some(([other]) => other === name) || (name !== label(variable) && variables.has(name))) name += '_' + totals.indexOf(total);
      locals.push([name, own.get(variable)]);
    }
    const body = total.atoms.map((goal) => replaced(relation(goal), own));
    let item = null;
    if (total.value) {
      const { value, calculated } = total.value;
      for (const variable of total.value.variables) if (!known.has(variable) && !own.has(variable)) fail(total.at, label(variable) + ' needs a relation after for');
      item = calculated ? new Var('Value' + totals.indexOf(total)) : replaced(value, own);
      const inner = total.name === 'list' && !calculated ? [] : calculated ? testGoals({ positive: [{ args: [...known, ...own.keys()] }], tests: [{ symbol: '=', left: { value: item, variables: new Set() }, right: total.value, at: total.at, totals: [], lengths: [] }], variables }, decimals, dates).goals :
        [call('once', call('or', call(total.name === 'sum' ? 'md:number' : 'md:ordered', item), call('raise_error', 'arithmetic: ' + label(value) + ' must be a number' + (total.name === 'sum' ? '' : ' or a date'))))];
      body.push(...inner.map((goal) => replaced(goal, own)));
    }
    goals.push(...totalGoals({ ...total, value: item }, body, [...own.values()], new Var('List' + totals.indexOf(total))));
    if (total.name !== 'list') (['count', 'sum'].includes(total.name) ? numbers : ordered).add(total.result);
  };
  for (const { symbol, left, right, at, totals: before, lengths } of tests) {
    if (symbol.endsWith('in')) {
      for (const variable of [...right.variables, ...(symbol === 'in' ? [] : left.variables)]) {
        if (!known.has(variable)) fail(at, label(variable) + ' needs a positive body relation or an earlier calculation');
      }
      const goal = call('md:in', left.value, right.value);
      goals.push(symbol === 'in' ? goal : call('not', goal));
      for (const variable of left.variables) known.add(variable);
      continue;
    }
    const assigned = symbol === '=' && right.calculated && left.value instanceof Var && !known.has(left.value);
    if (assigned && inside.has(left.value)) fail(at, label(left.value) + ' already stands for the values inside ' + inside.get(left.value) + '; use another name');
    // A variable for the total itself needs no calculation.
    const [whole] = assigned ? before.filter(({ result }) => result === right.value) : [];
    if (whole) whole.result = left.value;
    const measured = assigned ? lengths.find(({ result }) => result === right.value) : undefined;
    if (measured) measured.result = left.value;
    for (const total of before) collect(total);
    for (const { list, result } of lengths) {
      for (const variable of variablesOf([list])) if (!known.has(variable)) fail(at, label(variable) + ' needs a positive body relation or an earlier calculation');
      goals.push(call('once', call('md:length', list, result)));
      known.add(result);
      numbers.add(result);
    }
    if (whole || measured) {
      known.add(left.value);
      calculation ??= at;
      continue;
    }
    const used = new Set([...(assigned ? [] : left.variables), ...right.variables]);
    for (const variable of used) {
      if (!known.has(variable)) fail(at, label(variable) + ' needs a positive body relation or an earlier calculation');
    }
    if (assigned || left.calculated || right.calculated || (symbol !== '=' && symbol !== '!=')) {
      const calculated = left.calculated || right.calculated;
      // Arithmetic also recognizes constants such as pi. A value in Markdown
      // with that text is a string, so only numbers may reach it.
      for (const side of [left, right]) {
        if (side.calculated || side.value instanceof Var || isNumber(side.value) || isDate(side.value)) continue;
        fail(at, symbol + ' requires numbers or dates');
      }
      // One test per variable is enough, and a result needs none: only adding
      // and subtracting can give a date, and those rules check their parts.
      const counted = dates ? new Set([left, right].flatMap(({ value }) => [...undatable(value)])) : used;
      for (const variable of used) {
        if (numbers.has(variable)) continue;
        if (decimals && (!calculated || !counted.has(variable))) {
          if (!ordered.has(variable)) require('md:ordered', variable, 'a number or a date');
          if (calculated) ordered.add(variable);
        } else {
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
      (dates && ['add', 'sub'].includes(right.value.name) ? ordered : numbers).add(left.value);
      calculation ??= at;
    }
  }
  return { goals, known, calculation, inside, locals };
}
const testGoals = tests;

// The literals of a comparison about unknown amounts, with the goals that add
// its products together. $sum(K, Terms) says that a sum is not negative, so
// the strict comparisons are denials.
function sums({ symbol, left, right, at }, { variables }, known, serial, goals) {
  const label = (variable) => [...variables].find(([, other]) => other === variable)[0];
  for (const side of [left, right]) {
    for (const variable of side.variables) if (!known.has(variable)) fail(at, label(variable) + ' needs a positive body relation or an earlier calculation');
    if (!side.calculated && !(side.value instanceof Var) && !isNumber(side.value)) fail(at, symbol + ' requires numbers');
  }
  const atom = (positive, negative) => {
    const parts = products(call('sub', positive.value, negative.value), at).map(([known, amount]) => {
      if (typeof known === 'number') fail(at, 'an unknown amount needs integers or decimals, not a float');
      if (isNumber(known)) return call('of', known, amount);
      const value = new Var('C' + serial.next++);
      for (const variable of new Set([...left.variables, ...right.variables])) {
        goals.push(call('once', call('or', call('md:number', variable), call('raise_error', 'arithmetic: ' + label(variable) + ' must be a number'))));
      }
      goals.push(call('once', call('md:is', value, markNative(known))));
      return call('of', value, amount);
    });
    const result = [new Var('K' + serial.next), new Var('T' + serial.next++)];
    goals.push(call('amounts:atom', call('products', ...parts, call('of', 0n, '1')), call('$sum', ...result)));
    return call('$sum', ...result);
  };
  const never = (term) => call('never', term);
  if (symbol === '>=') return [atom(left, right)];
  if (symbol === '<=') return [atom(right, left)];
  if (symbol === '>') return [never(atom(right, left))];
  if (symbol === '<') return [never(atom(left, right))];
  return symbol === '=' ? [atom(left, right), atom(right, left)] : [never(atom(left, right)), never(atom(right, left))];
}

// A thing that some introduces exists because the rule applies, so nothing in
// the body can know it. It is of use only in the head.
function introduced({ heads: [head], positive, negative, some, variables }, known, decided) {
  for (const [variable, at] of some) {
    if (decided) fail(at, 'some cannot introduce a thing in a conclusion that a case decides');
    const label = [...variables].find(([, other]) => other === variable)[0];
    if (known.has(variable) || [...positive, ...negative].some((goal) => variablesOf(goal.args).has(variable))) {
      fail(at, 'some ' + label + ' introduces a new thing, so no other condition can use ' + label);
    }
    if (!variablesOf(head.args).has(variable)) fail(at, 'some ' + label + ' needs ' + label + ' in the rule head');
  }
}

// A total waits for all facts of its relations, so none can depend on it.
function checkTotals({ heads, totals }, rules) {
  const bodyOf = ({ positive, negative, totals = [] }) => [...positive, ...negative, ...totals.flatMap(({ atoms }) => atoms)];
  const pending = totals.flatMap(({ atoms }) => atoms).map((goal) => goal.name), seen = new Set();
  for (const relation of pending) {
    if (heads.some((head) => head.name === relation)) fail(totals[0].at, totals[0].name + ' cannot depend on its own result through ' + relation);
    if (seen.has(relation)) continue;
    seen.add(relation);
    for (const rule of rules) {
      if (rule.heads.some((head) => head.name === relation)) pending.push(...bodyOf(rule).map((goal) => goal.name));
    }
  }
}

// The guards of a rule that makes new values from its own earlier results.
// Whole numbers that count its rounds up to a limit keep each run finite.
function counted(rule, at, what, rules) {
  const counting = counters(rule, rules);
  if (counting === undefined) {
    fail(at, what + ' cannot depend on its own result through ' + rule.heads[0].name + ' without a counter that has a limit; count the rounds in one place of the relation, as in ?next = ?round + 1 and ?next <= 100');
  }
  const label = (variable) => [...rule.variables].find(([, other]) => other === variable)[0];
  return (counting ?? []).map((variable) => call('once', call('or', call('is_int', variable), call('raise_error', 'arithmetic: ' + label(variable) + ' must be a whole number, because it counts'))));
}

// The relations that a case decides (LS-SPEC Section 6.5): those of
// alternatives and denials, and all that follows from them.
function openRelations({ rules, questions, expectations, checks }) {
  const open = new Set([...questions, ...expectations, ...checks.flatMap(({ positive, negative }) => [...positive, ...negative].map((goal) => ({ goal })))].flatMap(({ goal }) => (goal.never ? [goal.name] : [])));
  for (const { heads, bounds, positive, negative, denied } of rules) {
    for (const goal of [...heads, ...positive, ...negative, ...denied]) if (goal.never || (heads.length + bounds.length > 1 && heads.includes(goal))) open.add(goal.name);
  }
  for (let size = -1; size < open.size;) {
    size = open.size;
    for (const { heads, positive, denied, sums } of rules) {
      if (denied.length || sums.length || positive.some((goal) => !goal.asks && open.has(goal.name))) heads.forEach((head) => open.add(head.name));
    }
  }
  return open;
}

// An item under ## Data: a relation for the triples of one property, or for the
// instances of one class.
function selection(text, at, labels) {
  const [, about, isClass, link] = new RegExp('^(.*\\))\\s+is(\\s+an?)?\\s+(' + VALUES + ')$').exec(text) ?? [];
  const parts = link && linkParts(link);
  if (!parts || parts.href.startsWith('#')) fail(at, 'expected a relation and a property, as in age(?person, ?years) is [age](https://example.org/age), or a class after is a');
  const variables = new Map(), { name, args } = atom(about, at, variables, labels), least = isClass ? 1 : 2, most = least + 2;
  if (variables.size !== args.length) fail(at, 'the places of ' + name + ' are different variables');
  if (args.length < least || args.length > most) {
    fail(at, isClass ? 'the instances of a class need one place, and a second for their graph or message, or two for both' : 'a property needs a place for its subject and one for its value, and a third for their graph or message, or two for both');
  }
  term(link, at, null, labels);
  return { name, at, args, isClass: isClass !== undefined, iri: parts.href };
}

// The sections that make a page sign, present or check facts (md-credentials.js).
const ROLES = ['Credential', 'Presentation', 'Verification'];
const SECTIONS = ['Data', 'Facts', 'Rules', 'Questions', 'Checks', 'Expectations'];

// The section a title seems to mean, although it is not written as one.
function resembles(title) {
  const word = title.toLowerCase().replace(/[\s:.]+$/, '');
  const role = ROLES.find((section) => word === section.toLowerCase());
  if (role) return role;
  return SECTIONS.find((section) => {
    const singular = section === 'Data' ? 'data' : section.toLowerCase().slice(0, -1);
    if (section === 'Data') return word === singular;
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
  if (row) fail(at, section === 'Facts' ? 'write each fact as a list item, such as - passenger(Alice, 16), and not in a table' : 'a table is not read here');
  if (bullet) fail(at, 'write a list item on one line, and leave an empty line before other text');
}

// A heading of a rule or check without its last words: if before the conditions
// of a rule, only if before what the answers of a check must meet.
export function headingParts(title) {
  const [, head, word = null] = /^(.*?)(?:\s+(only\s+if|if))?$/s.exec(title);
  return { head, word: word && word.replace(/\s+/, ' ') };
}

// A heading that reads as a rule head, where it states no rule. Answers have
// their question as heading, so one relation above facts is no rule.
function strayHead(title, section) {
  const { head, word } = headingParts(title), parts = alternatives(head);
  if (word === 'if' && head === 'never') return true;
  if (section === 'Facts' && parts.length === 1 && !word && !/^never\s/.test(title) && !comparisonIn(title)) return false;
  return parts.every((part) => directAtom.test(part.replace(/^never\s+/, '')) || (comparisonIn(part) && /^[A-Za-z]\w*\(/.test(part)));
}

function read(text, file, program) {
  const { labels } = program;
  const number = BigInt(++program.files);
  const found = references(text, (label, line, first) => fail({ file, line }, label + ' already has another address, on line ' + first));
  const whole = (text, at) => withLinks(text, found, (label) =>
    fail(at, 'give ' + label + ' an address on a line of its own after an empty line, as in ' + label + ': https://example.org/name'));
  let section, rule;
  const started = (at) => ({ at, heads: [], bounds: [], variables: new Map(), labels, conditions: 0, positive: [], negative: [], denied: [], tests: [], sums: [], totals: [], lengths: [], joins: [], some: new Map(), amounts: program.amounts, unknown: [] });
  const finish = () => {
    if (rule?.text && !rule.conditions) fail(rule.at, 'a check needs a condition that its answers must meet');
    if (rule?.leads && !rule.conditions) fail(rule.at, 'list the conditions after if as bullets, or leave out if');
    // Alternatives and denials about named things need no condition.
    if (rule && !rule.positive.length && !rule.totals.length && (rule.conditions ? rule.variables.size > 0 || !rule.sums.length : rule.heads.length === 1 && !rule.bounds.length && !rule.heads[0].never)) {
      fail(rule.at, 'a rule needs a positive relation');
    }
    rule = null;
  };
  let previous = null;
  for (const { line, kind, text: s, indented } of markdownLines(text)) {
    const at = { file, line, number };
    if (kind === 'unclosed') fail(at, 'unclosed code fence or comment');
    if (kind === 'hidden' && (section || resembles(/^#{1,6}\s+(.+?)(?:\s+#+)?$/.exec(s)?.[1] ?? ''))) fail(at, 'text after a comment is not read; put the comment on a line of its own');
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
      if (heading[1].length <= 2) {
        section = heading[1] === '##' && (SECTIONS.includes(title) || ROLES.includes(title)) ? title : null;
        if (ROLES.includes(section)) {
          if (program.roles.has(section)) fail(at, 'write ## ' + section + ' once');
          program.roles.set(section, Object.assign([], { at }));
        }
      }
      else if (heading[1] === '###' && section === 'Rules') {
        rule = started(at);
        const { variables } = rule, { head, word } = headingParts(whole(title, at));
        if (word === 'only if') fail(at, 'a rule concludes its heading if its conditions hold, so end it with if; only if belongs under ## Checks');
        Object.assign(rule, { leads: word === 'if', fuse: head === 'never' });
        if (rule.fuse && !rule.leads) fail(at, 'write ### never if, with what must not happen together as bullets');
        const parts = rule.fuse ? [] : alternatives(head);
        // Only here every value of a list is known, so lists can be put together.
        variables.joins = rule.joins;
        for (const part of parts) {
          if (!comparisonIn(part)) rule.heads.push(denial(part, at, variables, labels));
          else {
            if (/^never\s/.test(part)) fail(at, 'turn the comparison around instead of writing never');
            const bound = comparison(part, at, rule);
            if (bound.totals.length) fail(at, 'calculate ' + bound.totals[0].name + ' in a condition, not in the rule head');
            if (!bound.unknown) fail(at, 'a comparison in a rule head is about an unknown amount such as income(?person)');
            if (bound.symbol === '=' && parts.length > 1) fail(at, 'an alternative cannot be an equality; write one rule with >= and one with <=');
            rule.bounds.push(bound);
          }
        }
        variables.joins = null;
        program.rules.push(rule);
      } else if (heading[1] === '###' && section === 'Checks') {
        // A check is a rule whose first condition is the relation it is about.
        const { head: text, word } = headingParts(whole(title, at));
        if (word === 'if' && text === 'never') fail(at, 'write ### never if under ## Rules, not under ## Checks');
        if (word !== 'only if') fail(at, 'a check says what must hold for its answers, so end its heading with only if, as in ### ' + text + ' only if');
        rule = Object.assign(started(at), { text });
        const goal = asked(text, at, rule.variables, labels);
        if (goal.asks === 'open') fail(at, 'a check is about a relation, or about certain with a relation');
        rule.positive.push(goal);
        program.checks.push(rule);
      } else if (section && strayHead(withLinks(title, found), section)) {
        fail(at, section === 'Rules' ? 'write this rule head as a ### heading' : 'write this rule under ## Rules, not under ## ' + section);
      }
    } else if (/^[-*+]\s+/.test(s)) {
      const source = s.slice(1).trim(), box = section === 'Expectations' && /^\[([ xX])\]\s+(.+)$/.exec(source);
      if (ROLES.includes(section)) {
        program.roles.get(section).push({ text: source, at });
        continue;
      }
      const item = section && !box ? whole(source, at) : source;
      if (section === 'Facts') program.facts.push(fact(item, at, labels));
      if (section === 'Data') program.relations.push(selection(item, at, labels));
      if (section === 'Rules' || section === 'Checks') {
        if (!rule) fail(at, section === 'Rules' ? 'give the rule head in a ### heading' : 'give the relation to check in a ### heading');
        if (section === 'Rules' && !rule.leads) fail(rule.at, 'conditions follow, so end the heading of this rule with if');
        rule.conditions++;
        condition(rule, item, at);
      } else if (section === 'Questions') {
        const variables = new Map();
        program.questions.push({ goal: asked(item, at, variables, labels), variables, text: item });
      } else if (section === 'Expectations') {
        if (!box) fail(at, 'expected [x] or [ ] before a ground relation');
        program.expectations.push({ goal: asked(whole(box[2], at), at, null, labels), expected: box[1] !== ' ', text: item });
      }
    } else if (section) checkProse(s, at, section, { bullet: before?.bullet });
  }
  finish();
  // An address without another label is shown with the one of its reference.
  for (const { label, href, line } of found.values()) term('[' + label + '](' + href + ')', { file, line, number }, null, labels);
}

// The amounts nobody states: the names a comparison in a rule head uses.
function amountNames(inputs) {
  const names = new Map();
  for (const [text] of inputs) {
    const found = references(text);
    let rules = false;
    for (const { kind, text: line } of markdownLines(text)) {
      const heading = kind === 'text' && /^(#{1,6})\s+(.+)$/.exec(line);
      if (!heading) continue;
      if (heading[1].length <= 2) rules = heading[1] === '##' && heading[2].replace(/\s+#+$/, '') === 'Rules';
      else if (rules && heading[1] === '###') {
        for (const part of alternatives(withLinks(heading[2], found)).filter(comparisonIn)) {
          for (const [, found] of part.matchAll(new RegExp(VALUES + '|([A-Za-z]\\w*)\\(', 'g'))) if (found && !functions.has(found)) names.set(found, null);
        }
      }
    }
  }
  return names;
}

// With another number of places, a property is another relation.
const relationKey = ({ name, args }) => (isProperty(name) ? name + ' ' + args.length : name);

export function readPages(inputs) {
  const data = { amounts: amountNames(inputs), relations: [], facts: [], rules: [], questions: [], checks: [], expectations: [], roles: new Map(), labels: new Map(), files: 0 };
  for (const [text, file] of inputs) read(text, file, data);
  // A property needs no item under ## Data: its triples are its facts.
  const properties = new Map();
  for (const goal of [...data.facts, ...[...data.rules, ...data.checks].flatMap(({ heads, positive, negative, denied, totals }) => [...heads, ...positive, ...negative, ...denied, ...totals.flatMap(({ atoms }) => atoms)]), ...[...data.questions, ...data.expectations].map(({ goal }) => goal)]) {
    const key = relationKey(goal);
    if (isProperty(goal.name) && !properties.has(key)) properties.set(key, { name: goal.name, at: goal.at, args: goal.args, isClass: false, iri: goal.name });
  }
  data.relations.push(...properties.values());
  return data;
}

// The properties and classes that pages read from RDF data.
export const selectedIris = (inputs) => new Set(readPages(inputs).relations.map(({ iri }) => iri));

// Whether pages have a relation with a place for the graph and one for the message.
export const hasMessagePlaces = (inputs) => readPages(inputs).relations.some(readsMessages);

// Whether pages may have a section that signs, presents or checks facts.
export const hasRole = (inputs) => inputs.some(([text]) => new RegExp('^\\s*##\\s+(?:' + ROLES.join('|') + ')\\b', 'm').test(text));

// The pages with one goal as their only question. It is read in the page that
// gives its labels their addresses.
function askedOf(inputs, ask) {
  const goal = ask.trim(), refused = (message) => { throw new EyemindError('--why-not: ' + message); };
  if (!goal || /[\r\n]/.test(goal)) refused('give one goal, such as discount(Bob)');
  const page = Math.max(0, inputs.findIndex(([text]) => {
    let known = true;
    withLinks(goal, references(text), () => { known = false; });
    return known;
  }));
  readPages(inputs);
  const [text, file] = inputs[page], start = text.replace(/\r\n?/g, '\n') + '\n\n## Questions\n\n', line = start.split('\n').length;
  try {
    const data = readPages(inputs.with(page, [start + '- ' + goal + '\n', file]));
    data.questions = data.questions.filter(({ goal: { at } }) => at.line === line && at.number === BigInt(page + 1));
    data.checks = data.expectations = [];
    // An error about the goal has no line of the page.
    for (const { goal } of data.questions) goal.at = { file: '--why-not', line: null, number: goal.at.number };
    return data;
  } catch (error) {
    if (!(error instanceof EyemindError)) throw error;
    return refused(error.message.replace(/^.*?: line \d+: Logic Markdown: /, ''));
  }
}

// What a check has in common with the relation it is about: the relations on
// which both rest. A mistake in one of their rules can escape the check. What
// a case decides rests on all that its rules mention, in both directions.
function sharedRelations({ positive: [about, ...conditions], negative, totals }, rules, open) {
  const mentioned = ({ positive, negative, denied, totals }) => [...positive, ...negative, ...denied, ...totals.flatMap(({ atoms }) => atoms)].map(relationKey);
  const uses = new Map(), concluded = new Set();
  for (const rule of rules) {
    const amounts = rule.unknown.map(({ name }) => name.slice(8)), heads = [...rule.heads.map(relationKey), ...(rule.bounds.length ? amounts : [])];
    const all = [...mentioned(rule), ...amounts];
    const deciding = [...heads, ...all].filter((name) => open.has(name) || amounts.includes(name));
    for (const name of heads) concluded.add(name);
    for (const name of [...heads, ...deciding]) uses.set(name, [...uses.get(name) ?? [], ...all, ...(deciding.length ? heads : [])]);
  }
  const reached = (names) => {
    const found = new Set(names);
    for (const name of found) for (const used of uses.get(name) ?? []) found.add(used);
    return found;
  };
  const known = reached([relationKey(about)]);
  const shared = [...reached(mentioned({ positive: conditions, negative, denied: [], totals }))].filter((name) => known.has(name));
  const own = shared.filter((name) => concluded.has(name));
  // A property with another number of places has the number in its key.
  return { rules: own.length > 0, names: [...new Set((own.length ? own : shared).map((name) => name.split(' ')[0]))] };
}

// The program of [text, file] pairs, with data, RDF inputs as { name, quads, log }
// whose triples are facts of the relations under ## Data. With RDF profiles,
// logic { program, text, triples, switches } is their compiled program, and
// the page reads the triples it concludes.
// ask is a goal that replaces the questions, for --why-not.
export function compileMd(inputs, rdf = [], logic = null, ask = null) {
  const data = ask === null ? readPages(inputs) : askedOf(inputs, ask);
  const { relations, facts, rules, questions, checks, expectations } = data, bodies = [...rules, ...checks];
  if (!questions.length) throw new EyemindError('Logic Markdown: list at least one question under ## Questions');
  const published = logic ? [] : dataFacts(rdf, relations);
  const arities = new Map();
  for (const { name, args, at } of [...relations, ...facts, ...rules.flatMap((rule) => rule.heads)]) {
    const key = relationKey({ name, args });
    if (arities.has(key) && args.length !== arities.get(key)) fail(at, 'inconsistent arity for ' + name);
    arities.set(key, args.length);
  }
  for (const { unknown, at } of rules) {
    const both = unknown.find((amount) => arities.has(amount.name.slice(8)));
    if (both) fail(at, both.name.slice(8) + ' is a relation, so an unknown amount needs another name');
  }
  const open = openRelations(data);
  const relation = ({ name, args, at, never, asks }) => {
    const count = arities.get(relationKey({ name, args }));
    if (count === undefined) fail(at, 'unknown relation ' + name);
    if (args.length !== count) fail(at, name + ' expects ' + count + ' arguments');
    const stated = new Struct('$md:' + name, args), about = never ? call('never', stated) : stated;
    return asks === 'certain' ? call('certain', about) : about;
  };
  // Absence says nothing about what a case decides.
  const settled = (goal, instead) => {
    if (!goal.asks && open.has(goal.name)) fail(goal.at, 'a case decides ' + goal.name + ', so ' + instead);
  };
  const { emit, clauses, sources, stateHelpers } = statements();
  const amounts = data.amounts.size > 0;
  // What a profile concludes can hold decimals that the data do not.
  const used = new Set(bodies.flatMap(({ totals }) => totals.map(({ name }) => name)));
  const decimals = amounts || [...used].some((name) => !['count', 'list'].includes(name)) || bodies.some((rule) => rule.tests.length) && (logic !== null || [...facts, ...published].some(({ args }) => args.some((arg) => needsDecimals(arg, false))) ||
    bodies.some(({ heads, positive, tests }) => [...heads, ...positive].some(({ args }) => args.some((arg) => needsDecimals(arg, false))) ||
      tests.some(({ left, right }) => [left, right].some(({ value, calculated }) => needsDecimals(value, calculated)))));
  const dates = logic !== null || [...facts, ...published, ...bodies.flatMap(({ heads, positive }) => [...heads, ...positive])].some(({ args }) => args.some(hasDate)) ||
    bodies.some((rule) => rule.tests.some(({ left, right }) => hasDate(left.value) || hasDate(right.value)) || rule.totals.some(({ value, atoms }) => (value && hasDate(value.value)) || atoms.some(({ args }) => args.some(hasDate))));
  const witnesses = new Map(), names = new Map();
  // The names a statement gives the variables of its clause, for its proofs.
  const named = (variables) => names.set(sources.length, new Map([...variables].map(([label, variable]) => [variable.name, label])));
  // Facts are a set, and a total must not count one twice that is written twice.
  const stated = new Set(), again = (fact) => used.size > 0 && stated.size === stated.add(write(fact)).size;
  for (const fact of facts) {
    const goal = relation(fact);
    if (!again(goal)) emit('fact', goal, [], fact.at.line, fact.at.file);
  }
  for (const fact of published) {
    const goal = new Struct('$md:' + fact.name, fact.args);
    if (!again(goal)) emit('fact', goal, [], null, fact.file);
  }
  // The conditions of a rule or a check as goals, with the names of its variables.
  const conditionsOf = (rule) => {
    const { at, heads, bounds, variables, positive, negative, denied } = rule;
    for (const { name, atoms } of rule.totals) for (const goal of atoms) settled(goal, 'use ' + name + ' on a relation that a rule concludes with certain ' + goal.name + '(...)');
    const { goals, known, calculation, inside, locals } = tests(rule, decimals, dates, relation);
    const outside = [...variablesOf([...[...heads, ...negative, ...denied].flatMap(({ args }) => args), ...rule.joins.map(({ parts }) => parts)])];
    const serial = { next: 0 };
    const compared = rule.sums.flatMap((item) => sums(item, rule, known, serial, goals));
    const bounded = bounds.map((item) => sums(item, rule, known, serial, goals));
    for (const [label, variable] of variables) {
      if (inside.has(variable) && !outside.includes(variable) && !rule.some.has(variable)) continue;
      if (inside.has(variable)) fail(at, label + ' has a value only inside ' + inside.get(variable) + '; it also needs a positive body relation, which then gives one total for each ' + label);
      if (!known.has(variable) && !rule.some.has(variable)) fail(at, label + ' needs a positive body relation, a calculation or some ' + label);
    }
    for (const [label, variable] of variables) {
      const goal = denied.find(({ args }) => variablesOf(args).has(variable));
      if (goal && !positive.some(({ args }) => variablesOf(args).has(variable))) fail(goal.at, label + ' needs a positive body relation besides never');
    }
    for (const goal of negative) settled(goal, 'write not certain ' + goal.name + '(...), or never ' + goal.name + '(...) where it is false');
    const about = [...positive, ...negative].find((goal) => goal.asks), concluded = heads.find((goal) => open.has(goal.name));
    if (about && concluded) fail(about.at, 'a condition with certain cannot lead to ' + concluded.name + ', which a case decides');
    if (about && bounds.length) fail(about.at, 'a condition with certain cannot lead to a comparison of unknown amounts, which a case decides');
    if (rule.fuse) {
      const decided = [...positive, ...denied].find((goal) => !goal.asks && open.has(goal.name)) ?? rule.sums[0];
      if (about && decided) fail(about.at, 'a rule never if cannot have certain beside a condition that a case decides');
      if (rule.some.size) fail(rule.some.values().next().value, 'a rule never if concludes nothing, so it cannot introduce a new thing');
    }
    introduced(rule, known, concluded !== undefined || bounds.length > 0);
    if (rule.totals.length) checkTotals(rule, rules);
    const growing = !rule.text && !rule.fuse && creates(rule);
    const body = positive.map(relation);
    if (growing) body.push(...counted(rule, calculation ?? rule.some.values().next().value ?? at, calculation ? 'a calculation' : rule.some.size ? 'a new thing' : 'a list', rules));
    body.push(...denied.map(relation), ...goals, ...compared, ...negative.map((goal) => call('not', relation(goal))), ...rule.joins.map(({ parts, result }) => call('once', call('md:join', parts, result))));
    return { body, bounded, locals };
  };
  for (const rule of rules) {
    const { at, heads, bounds, variables } = rule, { body, bounded, locals } = conditionsOf(rule);
    if (rule.fuse) {
      emit('contradiction', 'false', body, at.line, at.file);
      named([...variables, ...locals]);
      continue;
    }
    // An equality states two comparisons, and its opposite two alternatives.
    const equality = bounds[0]?.symbol === '=';
    const literals = [...heads.map(relation), ...bounded.flat()];
    for (const conclusion of equality ? literals : [literals.length > 1 ? call('or', ...literals) : literals[0]]) {
      emit(body.length ? 'forward' : 'fact', conclusion, body, at.line, at.file);
      named([...variables, ...locals]);
    }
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
    const shown = [...variables.values()];
    let pattern = relation(goal);
    if (goal.asks === 'open') {
      shown.push(new Var('V' + variables.size));
      pattern = call('open_case', pattern, shown.at(-1));
    }
    const answer = shown.length ? new Struct(key, shown) : key;
    emit('forward', answer, [pattern], goal.at.line, goal.at.file);
    named(variables);
    emit('query', answer, [], null, null);
    outputs.set(key, { text, shown, pattern, names: new Map([...variables].map(([label, variable]) => [variable.name, label.slice(1)])) });
  }
  // A check splits the answers of its relation into those that meet its
  // conditions and the others. Both are asked, so a proof establishes them.
  const checked = new Map();
  for (const [index, check] of checks.entries()) {
    const { at, variables, positive, denied, sums, some, text } = check, [about] = positive;
    if (some.size) fail(some.values().next().value, 'a check cannot introduce a new thing');
    if (sums.length) fail(sums[0].at, 'a check compares known numbers; conclude a relation from the comparison and check certain with it');
    for (const goal of [...positive, ...denied]) settled(goal, 'write certain ' + (goal.never ? 'never ' : '') + goal.name + '(...)');
    const { body, locals } = conditionsOf(check), pattern = body[0];
    const shown = [...variablesOf(about.args)];
    const [holds, fails] = ['$holds:', '$fails:'].map((name) => (shown.length ? new Struct(name + index, shown) : name + index));
    emit('forward', holds, body, at.line, at.file);
    named([...variables, ...locals]);
    emit('forward', fails, [pattern, call('not', holds)], at.line, at.file);
    named(variables);
    for (const goal of [holds, fails]) emit('query', goal, [], null, null);
    checked.set(index, { text, shown, pattern, at, shared: sharedRelations(check, rules, open) });
  }
  // A satisfied expectation has no solutions. A mismatch raises an error during
  // evaluation of the original questions, including in the proof checker.
  for (const { goal, expected, text } of expectations) {
    settled(goal, 'expect certain or open');
    const pattern = goal.asks === 'open' ? call('open_case', relation(goal), new Var('_')) : relation(goal);
    const mismatch = expected ? call('not', pattern) : pattern;
    const message = goal.at.file + ': line ' + goal.at.line + ': Logic Markdown: unmet expectation ' + text;
    emit('query', call('and', mismatch, call('raise_error', message)), [], goal.at.line, goal.at.file);
    sources.at(-1).last = true;
  }
  const page = sources.length, items = new Set();
  if (decimals || logic) stateHelpers('Logic Markdown decimal arithmetic', mdDecimalRules(dates));
  const remains = (term) => term instanceof Struct && (term.name === 'mod' || term.args.some(remains));
  if ((decimals || logic) && bodies.some(({ tests, totals }) => tests.some(({ left, right }) => remains(left.value) || remains(right.value)) || totals.some(({ value }) => value && remains(value.value)))) stateHelpers('Logic Markdown remainders', MOD_RULES);
  if (used.size) stateHelpers('Logic Markdown totals', totalRules(used));
  if (bodies.some(({ tests, lengths, joins }) => lengths.length || joins.length || tests.some(({ symbol }) => symbol.endsWith('in')))) stateHelpers('Logic Markdown lists', LIST_RULES);
  if (amounts) stateHelpers('Logic Markdown unknown amounts', SUM_RULES);
  if (logic) {
    const { facts, rules } = valueRules(rdf);
    for (const fact of [...facts, ...messageFacts(rdf, relations)]) emit('fact', fact, [], null, null);
    stateHelpers('Values of RDF terms', rules);
    for (const { head, body, at } of dataRules(rdf, relations, logic.triples)) {
      emit('forward', head, body, at.line, at.file);
      items.add(sources.at(-1));
    }
    // The page asks the questions, not the profiles.
    clauses.push(`// The RDF profiles ${logic.switches}.`, logic.text.replace(/^query\(.*\n/gm, ''));
    for (const source of logic.program.sources) if (source.kind !== 'query') sources.push(Object.assign(source, { line: null, file: null }));
  }
  // Only a program that mentions cases asks for their translation.
  if (open.size || amounts || [...questions, ...expectations].some(({ goal }) => goal.asks) || bodies.some(({ positive, negative }) => [...positive, ...negative].some((goal) => goal.asks))) {
    for (const source of sources.slice(0, page)) source.cases = true;
  }
  if (totalTables(used)) stateHelpers('Tables of totals', totalTables(used));
  const program = new Program(sources);
  program.locate = ({ id }, message) => {
    const { file, line } = program.sources[id - 1];
    return file + ': line ' + line + ': Logic Markdown: ' + message;
  };
  return { kind: 'md', program, prefixes: {}, compiled: { outputs, checks: checked, witnesses, variables: names, open, selected: new Set(relations.map(({ name }) => name)), labels: data.labels, published: publishedIn(rdf, published, logic), items, switches: logic?.switches, files: inputs.map(([, file]) => String(file)) },
    text: '// Compiled from Logic Markdown to Logic Script.\n\n' + clauses.join('\n') + '\n' };
}

// The file of each fact that RDF data states, for explanations.
function publishedIn(rdf, facts, logic) {
  if (!logic) return new Map(facts.map(({ name, args, file }) => [write(new Struct('$md:' + name, args)), file]));
  const files = new Map();
  for (const { name, quads } of rdf) {
    const file = String(name).replace(/^.*[\\/]/, '');
    for (const quad of quads) {
      for (const { name, arity } of logic.triples) {
        const key = write(new Struct(name, quad.slice(0, arity)));
        if (name !== 'ent_report' && !files.has(key)) files.set(key, file);
      }
    }
  }
  return files;
}

// Protect the literal text in rendered Markdown.
export const escape = (text) => text.replace(/[\\|`*_[\]<>!&~]/g, '\\$&');
// Write text bare when the compiler reads it back as the same string, also
// as an argument, where a comma would split it.
export const literal = (arg) => isDate(arg) ? dateText(arg) : isNumber(arg) ? numberText(arg) : (plain(arg) === arg && arg.trim() === arg && !arg.includes(',')) ? arg : JSON.stringify(arg);
// An IRI of RDF data with another scheme, such as javascript:, is shown as no link.
export const linked = (href, label) => /^(?!https?:\/\/|urn:|[^:]*#)/.test(href) ? '\\<' + escape(href) + '\\>' : label ? '[' + escape(label) + '](' + href + ')' : '<' + href + '>';

// How one document shows its values. A thing introduced by some has no name,
// so it is numbered in order of appearance, in emphasis that no value can have.
export function presenter({ compiled: { labels, witnesses, files } }) {
  const shared = new Map(), numbers = new Map(), counts = new Map();
  for (const key of labels.keys()) {
    const thing = readTerm(key);
    if (thing.name === '$local') shared.set(thing.args[1], (shared.get(thing.args[1]) ?? 0) + 1);
  }
  const show = (arg, quoted = false) => {
    if (quoted === true) return escape(JSON.stringify(arg));
    if (arg instanceof Var) return '?' + escape(arg.name);
    if (isList(arg)) return showList(arg, show);
    if (!(arg instanceof Struct) || isDecimal(arg) || isDate(arg)) return escape(literal(arg));
    const key = write(arg);
    if (arg.name === 'iri') return linked(arg.args[0], labels.get(key));
    if (arg.name === '$local') {
      // The same #name in two files is two things, told apart by file.
      const file = shared.get(arg.args[1]) > 1 ? encodeURI(files[Number(arg.args[0]) - 1]).replace(/[()#?|]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()) : '';
      return linked(file + '#' + arg.args[1], labels.get(key));
    }
    // The RDF term of a triple that is itself a value.
    if (arg.name === 'triple') return '\\<\\<( ' + arg.args.map((part) => show(part)).join(' ') + ' )\\>\\>';
    // A profile can make a literal, and blank nodes of its own.
    if (arg.name === 'literal') return show(rdfValue(arg));
    if (!numbers.has(key)) {
      const name = witnesses.get(arg.args[0] + ' ' + arg.args[1]) ?? 'blank node';
      counts.set(name, (counts.get(name) ?? 0) + 1);
      numbers.set(key, '*' + escape(name) + ' ' + counts.get(name) + '*');
    }
    return numbers.get(key);
  };
  return show;
}
// A question keeps its own wording, so its links stay links.
export const question = (text) => text.replace(new RegExp(VALUES + '|[^"[<]+|.', 'g'), (part) => {
  const link = linkParts(part);
  return link ? linked(link.href, link.label) : escape(part);
});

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

// The rule never if that ended a run, or null when a profile or the lack of a
// case did.
export function fuseOf({ program }, { by }) {
  const id = Number(by.args[0]), source = program.sources[(program.byId.get(id).origin || id) - 1];
  return source?.kind === 'contradiction' && source.line ? source : null;
}

// Where a statement stands: its line, with the file when there are several, or
// the file of RDF data.
function placeOf({ compiled: { files } }, { line, file }) {
  const name = file && escape(file.replace(/[\r\n]+/g, ' '));
  return line ? 'line ' + line + (files.length > 1 ? ' of ' + name : '') : name;
}

// The statements that leave no case, in the order of the page, or null when a
// profile finds the contradiction.
function clashText(loaded, { uses }, show) {
  const connected = uses.find(({ name }) => name === 'cases:connected');
  if (!connected) return null;
  const { program, compiled: { files } } = loaded;
  const meets = (left, right) => key(left) === key(right) && unify(freshTerm(left, 'l'), freshTerm(right, 'r'), new Env());
  // Every place that can say it: the steps do not always tell which one did.
  const placesOf = ({ name, args: [, clause] }) => {
    const [literal, ...others] = properListItems(clause), stated = program.sources.filter(({ line, file, kind }) => (line || file) && kind !== 'query');
    if (!others.length) {
      const given = stated.filter(({ kind, head }) => kind === 'fact' && compareTerms(head, literal) === 0);
      if (given.length) return given;
    }
    const states = (source) => !others.length && flattenConjunction(source.head).some((head) => meets(head, literal));
    const recorded = new Set(program.clauses.filter(({ origin, heads, head }) => origin && (heads ?? [head]).some((item) => meets(item, new Struct(name, [literal, clause])))).map(({ origin }) => program.sources[origin - 1]));
    return stated.filter((source) => recorded.has(source) || states(source));
  };
  // The numbers of a comparison of amounts are calculated, so any rule about amounts could have said it.
  const known = (statement, places) => (places.length <= (properListItems(statement.args[1]).some((item) => isSum(item) || isSum(item.args?.[0])) ? 1 : 3) ? places : []);
  const found = connectedStatements(connected).map((statement) => ({ text: describe(statement, show), places: known(statement, placesOf(statement)) }));
  const position = ({ places: [first] }) => (first ? files.indexOf(first.file) * 1e9 + (first.line || 0) : Infinity);
  found.sort((a, b) => Math.sign(position(a) - position(b)) || compareText(a.text, b.text));
  const said = found.slice(0, MAX_CLASHES).map(({ text, places }) => text + (places.length ? ' (' + places.map((source) => placeOf(loaded, source)).join(' or ') + ')' : ''));
  if (found.length > said.length) said.push(found.length - said.length + ' more');
  return 'These cannot all be true: ' + listed(said) + '.';
}

// What ended a halted run, or null when a profile did.
export const reasonText = (loaded, halt, show = presenter(loaded)) => (halt ? fuseText(loaded, halt, show) ?? clashText(loaded, halt, show) : null);

// What that rule says, with the conditions that all held.
function fuseText(loaded, { by, uses }, show) {
  const source = fuseOf(loaded, { by });
  if (!source) return null;
  return 'The rule never if on ' + placeOf(loaded, source) + ' says that this cannot be: ' + premises(loaded, { by, uses }, show).reasons.join(' and ') + '.';
}

export function writeMd(result, loaded) {
  return shortLinks(answers(result, loaded), loaded.compiled.labels);
}

// The answers with whole links, for a document that shortens them itself.
export function answers(result, loaded, show = presenter(loaded)) {
  if (result.answers.includes("'false'")) {
    const reason = reasonText(loaded, result.halt, show);
    return '## Answers\n\nThe facts and rules contradict each other, so no question has an answer.\n' + (reason ? '\n' + reason + '\n' : '');
  }
  const rows = new Map([...loaded.compiled.outputs.keys()].map((key) => [key, []]));
  for (const text of result.answers) {
    const answer = readTerm(text);
    const key = typeof answer === 'string' ? answer : answer.name;
    if (checkClaim(answer)) continue;
    if (!rows.has(key)) throw new EyemindError('Logic Markdown output requires answers to its questions');
    rows.get(key).push(answer);
  }
  const lines = ['## Answers'];
  for (const [key, output] of loaded.compiled.outputs) {
    const found = rows.get(key);
    lines.push('', '### ' + question(output.text), '');
    if (!output.shown.length) lines.push(found.length ? 'Yes.' : 'No.');
    else if (!found.length) lines.push('No answers.');
    else {
      for (const answer of found.sort(compareAnswers)) {
        const goal = answered(output, answer);
        lines.push('- ' + describe(goal, show) + (goal.name === 'open_case' && goal.args[1] instanceof Struct ? ': ' + inCase(goal.args[1], show) : ''));
      }
    }
  }
  const results = checkResults(result.answers, loaded);
  if (results.length) lines.push('', '## Check results', '');
  for (const { check: { text, shared }, holds, fails } of results) {
    const count = holds.length + fails.length, box = (mark, said) => lines.push('- [' + mark + '] ' + question(text) + ': ' + said);
    const names = listed(shared.names.map((name) => (isProperty(name) ? show(call('iri', name)) : escape(name))));
    const common = ', shares ' + (shared.rules ? 'the rules of ' + names : names ? 'only ' + names : 'nothing');
    if (!count) box(' ', 'nothing to check');
    else if (!fails.length) box('x', 'holds for ' + count + (count === 1 ? ' answer' : ' answers') + common);
    else {
      const some = fails.slice(0, MAX_FAILURES).map((goal) => describe(goal, show));
      if (fails.length > some.length) some.push(fails.length - some.length + ' more');
      box(' ', 'fails for ' + fails.length + ' of ' + count + ' answers' + common + ': ' + listed(some));
    }
  }
  return lines.join('\n') + '\n';
}

const MAX_FAILURES = 3, MAX_CLASHES = 10;
const listed = (items) => (items.length > 1 ? items.slice(0, -1).join(', ') + ' and ' + items.at(-1) : items.join(''));

// The check that a claim is about, and whether the claim says that it holds.
export function checkClaim(claim) {
  const [, says, index] = /^\$(holds|fails):(\d+)$/.exec(claim.name ?? claim) ?? [];
  return says ? { index: Number(index), holds: says === 'holds' } : null;
}

// Each check with the answers that meet its conditions and those that do not.
export function checkResults(claims, { compiled: { checks } }) {
  if (!checks?.size) return [];
  const results = [...checks.values()].map((check) => ({ check, holds: [], fails: [] }));
  for (const text of claims) {
    const claim = readTerm(text), about = checkClaim(claim);
    if (!about) continue;
    const { check, holds, fails } = results[about.index];
    (about.holds ? holds : fails).push(answered(check, claim));
  }
  for (const { holds, fails } of results) for (const goals of [holds, fails]) goals.sort(compareAnswers);
  return results;
}

// Each check that fails, with its place in the page and one line about it.
export const failedLines = (claims, loaded) => checkResults(claims, loaded).filter(({ fails }) => fails.length)
  .map(({ check: { at, text } }) => ({ at, message: at.file + ': line ' + at.line + ': Logic Markdown: failed check ' + text }));
export const failedChecks = (claims, loaded) => failedLines(claims, loaded).map(({ message }) => message);

// A question with the values of an answer in place of its variables.
function answered({ shown, pattern }, answer) {
  const values = new Map(shown.map(({ name }, i) => [name, answer.args[i]]));
  return instance(pattern, values);
}

export function instance(value, values) {
  if (value instanceof Var) return values.get(value.name) ?? value;
  return value instanceof Struct ? new Struct(value.name, value.args.map((arg) => instance(arg, values))) : value;
}

// The literals of an open case, the denials last.
export function inCase(literals, show) {
  const denied = (goal) => goal.name === 'never';
  return properListItems(literals).sort((left, right) => denied(left) - denied(right)).map((goal) => describe(goal, show)).join(', ');
}

// A comparison of sums as a reader writes it, with whole or decimal numbers
// where these are exact and every amount on the side where it is added.
function compared([constant, terms], strict, show) {
  const items = terms instanceof Struct ? terms.args.map(({ args }) => args) : [];
  const gcd = (a, b) => (b ? gcd(b, a % b) : a < 0n ? -a : a);
  const factor = items.reduce((result, [count]) => gcd(result, count), 0n) || 1n;
  const exact = exactQuotient(constant, factor), scale = exact === null ? 1n : factor;
  const side = (sign) => items.filter(([count]) => (sign > 0n ? count > 0n : count < 0n)).map(([count, amount]) => {
    const times = sign * count / scale;
    return (times === 1n ? '' : times + ' ' + escape('*') + ' ') + describe(amount, show);
  });
  const known = exact ?? constant, left = side(1n), right = side(-1n);
  // The amounts come first: K - A >= 0 reads as A <= K.
  const flip = !left.length && right.length > 0;
  const number = (negated) => {
    const value = negated ? multiplied(-1n, known) : known;
    return show(value);
  };
  if (flip) return right.join(' + ') + ' ' + escape(strict ? '>' : '<=') + ' ' + number(false);
  if (!isNumber(known) || known !== 0n) {
    if (isNegative(known) || !right.length) right.push(number(true));
    else left.push(number(false));
  }
  return (left.join(' + ') || '0') + ' ' + escape(strict ? '<' : '>=') + ' ' + (right.join(' + ') || '0');
}

// A quotient as an integer or decimal, or null when no decimal is exact.
function exactQuotient(numerator, denominator) {
  for (let scale = 0n, factor = 1n; scale <= 40n; scale++, factor *= 10n) {
    if (numerator * factor % denominator === 0n) return scale ? call('decimal', numerator * factor / denominator, scale) : numerator / denominator;
  }
  return null;
}

// A triple of the data or of an RDF profile.
const isTriple = (goal) => goal instanceof Struct && ['rdf', 'ent_report', 'odrl_input'].includes(goal.name);

// A guard of a calculation states what its error message asks for.
export function guardText({ name, args }) {
  const guard = name === 'once' && args[0].name === 'or' ? args[0].args[1] : null;
  return guard?.name === 'raise_error' ? escape(String(guard.args[0]).replace(/^(?:arithmetic|lists): /, '')) : null;
}

// Markdown for a premise, with its data escaped and its links live. A goal
// that Logic Markdown cannot write is shown by other.
export function describe(goal, show, other = (goal) => escape(write(goal))) {
  if (goal.name === 'once' || goal.name === 'md:native') return describe(goal.args[0], show, other);
  if (goal.name === 'md:is') return describe(call('is', ...goal.args), show, other);
  if (goal.name === 'md:compare') return describe(call(...goal.args), show, other);
  const inner = (arg) => describe(arg, show, other);
  if (goal.name === 'md:in') return inner(goal.args[0]) + ' in ' + inner(goal.args[1]);
  if (goal.name === 'md:join') return inner(goal.args[1]) + ' = ' + showParts(goal.args[0], inner);
  if (goal.name === 'md:length') return inner(goal.args[1]) + ' = length(' + inner(goal.args[0]) + ')';
  if (goal.name === 'not' && goal.args[0].name === 'md:in') return goal.args[0].args.map(inner).join(' not in ');
  if (!(goal instanceof Struct) || isList(goal) || ['iri', '$local', 'skolem', 'bnode', 'triple', 'literal', 'decimal', '$date'].includes(goal.name)) return show(goal);
  const collected = (list) => (list === '[]' ? '\\[\\]' : show(list));
  if (isCollection(goal)) {
    return 'every ' + show(goal.args[0]) + ' for ' + conjuncts(goal.args[1]).map((goal) => guardText(goal) ?? inner(goal)).join(', ') + ': ' + collected(goal.args[2]);
  }
  if (TOTALS.includes(goal.name.slice(3)) && goal.name.startsWith('md:') && goal.args.length === 2) return inner(goal.args[1]) + ' = ' + goal.name.slice(3) + '(' + collected(goal.args[0]) + ')';
  if (goal.name === 'cases:clause') {
    // Of the literals of which one holds, the denied atoms read as conditions.
    const clause = properListItems(goal.args[1]), denied = clause.filter(({ name }) => name === 'never');
    const heads = denied.length < clause.length ? clause.filter((item) => !denied.includes(item)) : [denied.shift()];
    return heads.map(inner).join(' or ') + (denied.length ? ' if ' + denied.map(({ args: [atom] }) => inner(atom)).join(' and ') : '');
  }
  if (goal.name.startsWith('$amount:')) return escape(goal.name.slice(8)) + '(' + goal.args.map(inner).join(', ') + ')';
  if (isSum(goal)) return compared(goal.args, false, show);
  if (goal.name === 'never' && isSum(goal.args[0])) return compared(goal.args[0].args, true, show);
  if (goal.name === '$equals') {
    const [amount, { args: [numerator, denominator] }] = goal.args, exact = exactQuotient(numerator, denominator);
    return inner(amount) + ' = ' + (exact === null ? numerator + ' / ' + denominator : show(exact));
  }
  if (goal.name === 'open_case') return 'open ' + inner(goal.args[0]);
  if (['not', 'never', 'certain'].includes(goal.name)) return goal.name + ' ' + inner(goal.args[0]);
  if (isTriple(goal)) return goal.args.slice(0, 3).map(inner).join(' ') + (goal.args.length === 4 && goal.args[3] !== DEFAULT_GRAPH ? ' in ' + inner(goal.args[3]) : '');
  if (goal.name.startsWith('$md:')) return (isProperty(goal.name.slice(4)) ? show(call('iri', goal.name.slice(4))) : escape(goal.name.slice(4))) + '(' + goal.args.map(inner).join(', ') + ')';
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
  return spelled ? spelled[0] + '(' + goal.args.map(inner).join(', ') + ')' : other(goal);
}

// A total in a step as its rule writes it, with the values of the other
// variables, and the facts that it is about.
export function describeTotal(total, show) {
  const { name, item, atoms, body, result } = total, last = body.at(-1);
  const calculated = item instanceof Var && last.name === 'once' && ['is', 'md:is'].includes(last.args[0].name) && last.args[0].args[0].name === item.name;
  const value = name === 'count' ? '' : describe(calculated ? last.args[0].args[1] : item, show) + ' for ';
  return show(result) + ' = ' + name + '(' + value + atoms.map((atom) => describe(atom, show)).join(', ') + ')';
}

// The premises of a step as its rule states them, and the facts behind its totals.
function premises({ program, compiled }, { by, uses }, show, known = () => new Map()) {
  const id = Number(by.args[0]), { body, origin } = program.byId.get(id), labels = compiled.variables.get(origin || id);
  const totals = new Map(), counted = [];
  for (const i of uses.keys()) {
    const total = totalOf(uses, i), written = total && totalOf(body, i);
    if (!total) continue;
    totals.set(uses[i], describeTotal(written ? relabeled(total, written, labels) : total, show));
    totals.set(uses[i - 1], null);
    counted.push(...factsOf(total.atoms, known()));
  }
  const left = uses.filter((term) => totals.get(term) !== null).filter((term) => !['cases:possible', 'amounts:atom', 'true'].includes(term.name ?? term));
  const reasons = left.filter((term) => !compiled.items.has(program.sources[(origin || id) - 1]) || isTriple(term))
    .filter((term) => !(term.name === 'once' && term.args[0].name === 'or')).map((term) => totals.get(term) ?? describe(term, show));
  return { uses: left, reasons, counted };
}

// Follow only the steps reachable from answers. A shared premise needs
// just one explanation, even when many paths reach it. A question without an
// answer gets the conditions that fail, which the check found complete.
export function explainMd(loaded, document, options = {}) {
  const report = checkProof(loaded.program, document);
  if (!report.valid) throw new EyemindError('cannot explain an invalid Logic Markdown proof');
  const { claims, certificate, stepOf, goals } = readProof(document);
  const { program } = loaded, show = presenter(loaded);
  const halted = claims.includes('false') ? stepOf('false') : null;
  const lines = [answers(report, loaded, show).trimEnd()];
  const asked = claims.filter((claim) => !checkClaim(claim));
  if (asked.length) lines.push('', '## Evidence', '');
  const pending = claims.includes('false') ? [] : asked.flatMap((claim) => stepOf(claim).uses);
  const { published, switches } = loaded.compiled;
  const shown = new Set(), explained = ({ name }) => name?.startsWith('$md:') || ['rdf', 'ent_report', 'odrl_input', 'never', 'certain'].includes(name);
  let known = null;
  const facts = () => (known ??= Map.groupBy([...program.sources.filter(({ kind }) => kind === 'fact').map(({ head }) => head), ...goals()].filter(({ name }) => name?.startsWith('$md:')), ({ name }) => name));
  const given = (statements) => statements.map((term) => describe(term, show)).join('; ');
  // A single literal of a case that holds is explained as that literal.
  const plainly = (goal) => {
    const by = goal.name === 'cases:clause' && stepOf(goal)?.by;
    return by && program.byId.get(Number(by.args[0])).origin === 0 ? properListItems(goal.args[1])[0] : goal;
  };
  const [contradiction] = claims.includes('false') ? stepOf('false').uses.filter(({ name }) => name === 'cases:connected') : [];
  if (contradiction) {
    const statements = connectedStatements(contradiction).map(plainly);
    lines.push('- No case is left, given ' + given(statements) + '.');
    pending.push(...statements);
  } else if (halted && fuseText(loaded, halted, show)) {
    const { uses, counted } = premises(loaded, halted, show, facts);
    pending.push(...uses.filter(explained), ...counted);
  } else if (claims.includes('false')) {
    const triples = stepOf('false').uses.filter(isTriple);
    lines.push('- ' + switches + ' finds a contradiction' + (triples.length ? ' in ' + given(triples) : '') + '.');
    pending.push(...triples);
  }
  for (const goal of pending) {
    const key = write(goal);
    if (shown.has(key)) continue;
    shown.add(key);
    const label = describe(goal, show);
    if (goal.name === 'certain' || goal.name === 'open_case') {
      const [about] = goal.args;
      const statements = caseStatements(certificate, about)?.map(plainly);
      if (!statements) lines.push('- ' + label + ' because it holds without alternatives.');
      else if (goal.name === 'certain') lines.push('- ' + label + ' in every case, given ' + given(statements) + '.');
      else lines.push('- ' + label + ' in the case ' + inCase(goal.args[1], show) + ', given ' + given(statements) + '.');
      pending.push(...(statements ?? [about]));
      continue;
    }
    const step = stepOf(goal);
    // A contradiction can stop the run before the proof records this step.
    if (!step && goal.name === 'cases:clause') continue;
    if (isTriple(goal)) {
      const triples = step?.uses.filter(isTriple) ?? [], source = published.get(key);
      lines.push('- ' + label + (source ? ' is given in ' + escape(source) : triples.length ? ' follows from ' + given(triples) + ' with ' + switches : ' is a result of ' + switches) + '.');
      if (!source) pending.push(...triples);
      continue;
    }
    if (!step?.uses.length) lines.push('- ' + label + (published.has(key) ? ' is given in ' + escape(published.get(key).replace(/[\r\n]+/g, ' ')) + '.' : ' is a given fact.'));
    else {
      const id = Number(step.by.args[0]);
      const source = program.sources[(program.byId.get(id).origin || id) - 1];
      const { uses, reasons, counted } = premises(loaded, step, show, facts);
      pending.push(...counted);
      const place = ' (' + escape(source.file.replace(/[\r\n]+/g, ' ')) + ', line ' + source.line + ').';
      lines.push('- ' + label + (reasons.length ? ' follows from ' + reasons.join(' and ') : ' is stated') + place);
      pending.push(...uses.filter(explained));
    }
  }
  const answered = new Set(claims.map((claim) => claim.name ?? claim));
  const unanswered = claims.includes('false') ? [] : [...loaded.compiled.outputs].filter(([key]) => !answered.has(key)).map(([, output]) => output);
  if (unanswered.length) lines.push('', '## Why not', '', ...reasonsAgainst(loaded, unanswered, options, show));
  const failed = claims.filter((claim) => checkClaim(claim)?.holds === false).slice(0, MAX_FAILURES);
  const unmet = failed.map((claim) => ({ pattern: claim instanceof Struct ? new Struct(claim.name.replace('fails', 'holds'), claim.args) : claim.replace('fails', 'holds'), names: new Map() }));
  if (unmet.length) lines.push('', '## Why checks fail', '', ...reasonsAgainst(loaded, unmet, options, show));
  return shortLinks(lines.join('\n') + '\n', loaded.compiled.labels);
}
