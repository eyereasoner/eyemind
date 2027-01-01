// Proofs and check reports as Logic Markdown documents (MD-SPEC Section 6.1).
//
// The document holds the statements of an LS proof document, in their order
// but for the claims, which stand under their questions.
// A step reads as its rule with the variables filled in: the conclusion, the
// clause, the values and the conditions. Values are read back as terms, and
// everything else must be what the program gives for them: the document read
// is written again, and has to come out the same. So no line of it can say
// anything other than what the checker checks. Terms Logic Markdown has no
// notation for stand in their canonical LS text, as code.
import { answers, checkClaim, describe, escape, guardText, instance, linked, literal, question, term } from './md.js';
import { isCollection } from './md-totals.js';
import { fullLinks, shortLinks } from './md-lines.js';
import { readTerm, readTerms } from './reader.js';
import { EyemindError, Struct, Var, compareTerms, isTerm, listFromItems, properListItems } from './terms.js';
import { quote, write } from './writer.js';

export const HEADING = '# Proof in Logic Markdown';
const CONTROL = 'By its parts:';
const HALTED = 'The facts and rules contradict each other, so no question has an answer.';
const SECTIONS = ['## Answers', '## Steps', '## Derived facts', '## Calls', '## Check results'];

// The relations of the rules eyemind adds, which no Logic Markdown name can have.
const HELPER = /^[a-z]+:[a-z_]+$/;
const RENAMED = new Map([['terms', 'sum:terms'], ['of', 'sum:of'], ['products', 'sum:products']]);
const ORIGINAL = new Map([...RENAMED].map(([name, shown]) => [shown, name]));

// Quoted text, code, links and escaped characters, which the marks between
// them do not separate.
const TOKEN = /"(?:[^"\\]|\\\\(?:\\\\|[^\\])|\\[^\\])*"|`[^`]*`|\[(?:[^[\]\\]|\\.)*\]\([^()\s]*\)|<[^<>\s]*>|\\[<>]=?|\\.|[(),:+]/g;
function split(text, separator) {
  const parts = [];
  let depth = 0, start = 0;
  for (const { 0: token, index } of text.matchAll(TOKEN)) {
    if (token === '(' || token === '\\[') depth++;
    else if (token === ')' || token === '\\]') depth--;
    else if (token === separator && depth === 0) {
      parts.push(text.slice(start, index).trim());
      start = index + 1;
    }
  }
  return [...parts, text.slice(start).trim()];
}

// The comparison sign of a text and what stands on both sides, or null.
function comparisonIn(text) {
  let depth = 0;
  for (const { 0: token, index } of text.matchAll(TOKEN)) {
    if (token === '(' || token === '\\[') depth++;
    else if (token === ')' || token === '\\]') depth--;
    else if (depth === 0 && /^\\[<>]/.test(token)) return [text.slice(0, index).trim(), token.slice(1), text.slice(index + token.length).trim()];
  }
  return null;
}

const same = (left, right) => write(left) === write(right);
const unescape = (text) => text.replace(/\\([\\|`*_[\]<>!&~])/g, '$1');
const code = (value) => '`' + write(value).replace(/`/g, '\\u0060').replace(/\|/g, '\\u007c') + '`';

// How one program's proofs write a term, and read it back. A term is written
// in Logic Markdown only when that reads back as the same term.
function notation({ compiled: { labels, witnesses } }) {
  const written = new Map(), things = new Map();
  for (const key of labels.keys()) things.set(link(readTerm(key)), readTerm(key));

  function link(thing) {
    return linked(thing.name === 'iri' ? thing.args[0] : '#' + thing.args[1], labels.get(write(thing)));
  }
  function plainly(value) {
    if (value instanceof Var) return '?' + value.name;
    if (!(value instanceof Struct) || value.name === 'decimal' || value.name === '$date') {
      // A pattern can have a variable inside a decimal, which no text shows.
      const shown = variablesOf(value).size ? null : literal(value);
      return shown === null ? null : escape(shown);
    }
    const items = properListItems(value);
    if (items !== null) return '\\[' + items.map(say).join(', ') + '\\]';
    const { name, args } = value, inner = () => '(' + args.map(say).join(', ') + ')';
    if (name === 'iri' || name === '$local') return link(value);
    if (name === '$equals' || name === '$sum' || (name === 'never' && isTerm(args[0], '$sum', 2))) return variablesOf(value).size ? null : describe(value, say);
    if (name === 'skolem' && witnesses.has(args[0] + ' ' + args[1])) {
      const from = properListItems(args[2]);
      return 'some ' + escape(witnesses.get(args[0] + ' ' + args[1])) + (from.length ? '(' + from.map(say).join(', ') + ')' : '');
    }
    if (name === 'never' || name === 'certain') return name + ' ' + say(args[0]);
    if (name.startsWith('$answer:')) return 'question ' + (Number(name.slice(8)) + 1) + inner();
    const check = checkClaim(value);
    if (check) return 'check ' + (check.index + 1) + (check.holds ? ' holds' : ' fails') + inner();
    if (name.startsWith('$md:')) return (name.includes(':', 4) ? say(new Struct('iri', [name.slice(4)])) : escape(name.slice(4))) + inner();
    if (name.startsWith('$amount:')) return 'amount:' + escape(name.slice(8)) + inner();
    if (RENAMED.has(name) || HELPER.test(name)) return escape(RENAMED.get(name) ?? name) + inner();
    return null;
  }
  function say(value) {
    const key = write(value);
    if (written.has(key)) return written.get(key);
    let text = plainly(value);
    try {
      if (text === null || !same(hear(text), value)) text = code(value);
    } catch (error) {
      if (!(error instanceof EyemindError)) throw error;
      text = code(value);
    }
    written.set(key, text);
    return text;
  }
  function hear(text) {
    if (/^`[^`]*`$/.test(text)) return readTerm(text.slice(1, -1));
    if (things.has(text)) return things.get(text);
    if (/^\?\w+$/.test(text)) return new Var(text.slice(1));
    if (text.startsWith('\\[') && text.endsWith('\\]')) return listFromItems(text === '\\[\\]' ? [] : split(text.slice(2, -2), ',').map(hear));
    const [, about, rest] = /^(never|certain) (.*)$/.exec(text) ?? [];
    if (about) return new Struct(about, [hear(rest)]);
    const compared = comparisonIn(text);
    if (compared) return sum(...compared);
    const [, amount, over, under] = /^(.*\)) = (-?[\d.]+)(?: \/ (\d+))?$/.exec(text) ?? [];
    if (amount) return new Struct('$equals', [new Struct('$amount:' + hear(amount).name.slice(4), hear(amount).args), rational(over, under)]);
    const [, made, from] = /^some ((?:\w|\\_)+)(?:\((.*)\))?$/.exec(text) ?? [];
    if (made) {
      // When two rules use this name for a new thing, only the first reads
      // back as itself, and the other is written as code.
      const [key] = [...witnesses].find(([, label]) => label === unescape(made)) ?? [];
      if (!key) throw new EyemindError('no rule introduces ' + text);
      const [rule, variable] = key.split(' ');
      return new Struct('skolem', [BigInt(rule), variable, listFromItems(from ? split(from, ',').map(hear) : [])]);
    }
    const [, property, bare, places] = /^(?:\[(?:[^[\]\\]|\\.)+\]\(([^()\s]+)\)|<([^<>\s]+)>)\((.*)\)$/.exec(text) ?? [];
    if (places !== undefined) return new Struct('$md:' + (property ?? bare), split(places, ',').map(hear));
    const [, name, args] = /^(question \d+|check \d+ (?:holds|fails)|(?:\w|:|\\_)+)\((.*)\)$/.exec(text) ?? [];
    if (name) {
      const plain = unescape(name), inner = split(args, ',').map(hear);
      if (plain.startsWith('question ')) return new Struct('$answer:' + (Number(plain.slice(9)) - 1), inner);
      const [, number, says] = /^check (\d+) (holds|fails)$/.exec(plain) ?? [];
      if (says) return new Struct('$' + says + ':' + (Number(number) - 1), inner);
      if (plain.startsWith('amount:')) return new Struct('$' + plain, inner);
      return new Struct(ORIGINAL.get(plain) ?? (HELPER.test(plain) ? plain : '$md:' + plain), inner);
    }
    return term(unescape(text), { file: 'proof', line: 0 }, null, new Map());
  }
  // A comparison of amounts as the sum its rules keep: whole numbers, the
  // amounts in the standard order, not negative, or for < and > denied.
  function sum(left, symbol, right) {
    const parts = [], sign = symbol.startsWith('>') === (symbol.length === 2) ? 1n : -1n;
    for (const [side, times] of [[left, sign], [right, -sign]]) {
      for (const part of split(side, '+')) {
        if (/^-?[\d.]+$/.test(part)) parts.push([times, rational(part).args, null]);
        else {
          const [, count, amount] = /^(?:(\d+) \\\* )?(.*\))$/.exec(part) ?? [];
          if (!amount) throw new EyemindError('expected amounts and numbers, found ' + part);
          const { name, args } = hear(amount);
          parts.push([times * BigInt(count ?? 1), [1n, 1n], new Struct('$amount:' + name.slice(4), args)]);
        }
      }
    }
    const scale = parts.reduce((most, [, [, under]]) => (under > most ? under : most), 1n);
    const counted = parts.map(([times, [over, under], amount]) => [times * over * scale / under, amount]);
    const constant = counted.reduce((total, [count, amount]) => (amount ? total : total + count), 0n);
    const terms = counted.filter(([, amount]) => amount).sort(([, a], [, b]) => compareTerms(a, b));
    const stated = new Struct('$sum', [constant, new Struct('terms', terms.map((item) => new Struct('of', item)))]);
    return symbol.length === 2 ? stated : new Struct('never', [stated]);
  }
  return { say, hear };
}

// A shown amount as the quotient in lowest terms that the rules calculate.
function rational(over, under) {
  const [whole, digits = ''] = over.split('.');
  let numerator = BigInt(whole + digits), denominator = BigInt(under ?? 1) * 10n ** BigInt(digits.length);
  let [a, b] = [numerator < 0n ? -numerator : numerator, denominator];
  while (b) [a, b] = [b, a % b];
  if (a) [numerator, denominator] = [numerator / a, denominator / a];
  return new Struct('value', [numerator, denominator]);
}

// The variables of a term, in the order they first appear.
function variablesOf(value, found = new Map()) {
  if (value instanceof Var && !found.has(value.name)) found.set(value.name, value);
  if (value instanceof Struct) for (const arg of value.args) variablesOf(arg, found);
  return found;
}

// The values of a pattern's variables in an answer, or false when it is no instance.
function matching(pattern, answer, values) {
  if (pattern instanceof Var) {
    if (values.has(pattern.name)) return same(values.get(pattern.name), answer);
    values.set(pattern.name, answer);
    return true;
  }
  if (!(pattern instanceof Struct)) return same(pattern, answer);
  return answer instanceof Struct && answer.name === pattern.name && answer.args.length === pattern.args.length &&
    pattern.args.every((arg, i) => matching(arg, answer.args[i], values));
}

function writer(loaded) {
  const { program, compiled } = loaded, { say, hear } = notation(loaded);
  const fail = (message) => { throw new EyemindError('a Logic Markdown proof ' + message); };

  const condition = (goal) => {
    const guard = goal instanceof Struct ? guardText(goal) : null;
    return guard !== null ? guard : variablesOf(goal).size && !isCollection(goal) ? say(goal) : describe(goal, say, say);
  };
  const clauseOf = (id) => program.byId.get(id) ?? fail('cites clause ' + id + ', which the program does not have');
  // The conclusions a clause can have, each with a heading of its own.
  const conclusions = (clause, values) => {
    const heads = (clause.heads || [clause.head]).map((head) => instance(head, values));
    const shown = heads.map(condition);
    return heads.map((head, i) => [shown.indexOf(shown[i]) === shown.lastIndexOf(shown[i]) ? shown[i] : say(head), head]);
  };
  const labelsOf = (id) => compiled.variables.get(clauseOf(id).origin || id) ?? new Map();
  const variable = (id, name) => labelsOf(id).get(name) ?? '`' + name + '`';
  const stepParts = (id, values) => {
    const clause = clauseOf(id), source = program.sources[(clause.origin || id) - 1], file = compiled.files.indexOf(source?.file) + 1;
    return {
      uses: (clause.body ?? []).map((goal) => instance(goal, values)),
      place: source?.line ? ', line ' + source.line + (compiled.files.length > 1 ? ' of file ' + file : '') : source?.file ? ', from ' + escape(source.file.replace(/[\r\n]+/g, ' ')) : '',
      heads: conclusions(clause, values),
    };
  };

  const step = (statement) => {
    const [goal, by, bindingList, useList] = statement.args;
    const values = new Map(properListItems(bindingList).map(({ args }) => args));
    // A disjunction or a call that an RDF profile makes, solved by its parts.
    if (by === 'control' && !values.size) return ['### ' + say(goal), '', CONTROL, '', ...properListItems(useList).map((use) => '- ' + say(use))];
    if (!isTerm(by, 'clause', 1)) fail('cannot hold a step by ' + write(by));
    const id = Number(by.args[0]), { uses, place, heads } = stepParts(id, values);
    const stated = heads.find(([, head]) => same(head, goal));
    if (!stated || !same(listFromItems(uses), useList)) fail('cannot hold a step that is no instance of its clause ' + id);
    const lines = ['### ' + stated[0], '', 'Clause ' + id + place + (values.size || uses.length ? ':' : '.')];
    if (values.size) lines.push('', [...values].map(([name, value]) => variable(id, name) + ' = ' + say(value)).join(', '));
    if (uses.length) lines.push('', ...uses.map((use) => '- ' + condition(use)));
    return lines;
  };
  // The answers of a call, or the facts of a listing, as those of a question.
  const listing = ({ args: [pattern, items] }) => {
    const ground = !variablesOf(pattern).size, answers = properListItems(items);
    const lines = ['### ' + say(pattern), ''];
    if (!answers.length) lines.push(ground ? 'No.' : 'No answers.');
    else lines.push(...answers.map((answer) => (ground && same(pattern, answer) ? 'Yes.' : '- ' + say(answer))));
    return lines;
  };
  // An answer as its question with the values filled in. An answer to open
  // has its case after a colon, without the brackets of a list.
  const answer = (goal) => {
    if (goal.name !== 'open_case') return say(goal);
    const literals = say(goal.args[1]);
    return 'open ' + say(goal.args[0]) + (literals === '\\[\\]' ? '' : ': ' + (literals.startsWith('\\[') ? literals.slice(2, -2) : literals));
  };
  const heardAnswer = (text, { name }) => {
    if (name !== 'open_case') return hear(text);
    if (!text.startsWith('open ')) fail('needs open before each answer to open');
    const [about] = split(text.slice(5), ':'), literals = text.slice(5 + about.length + 1).trim();
    return new Struct(name, [hear(about), literals.startsWith('`') ? hear(literals) : hear('\\[' + literals + '\\]')]);
  };

  function claimLines(claims) {
    if (!claims.every((claim) => (claim.name ?? claim).startsWith('$answer:') || checkClaim(claim))) return ['', HALTED, '', ...claims.map((claim) => '- ' + say(claim))];
    const lines = [];
    for (const [key, { text, shown, pattern }] of compiled.outputs) {
      const found = claims.filter((claim) => (claim.name ?? claim) === key);
      lines.push('', '### ' + question(text), '');
      if (!shown.length) lines.push(found.length ? 'Yes.' : 'No.');
      else if (!found.length) lines.push('No answers.');
      else lines.push(...found.map(({ args }) => '- ' + answer(instance(pattern, new Map(shown.map(({ name }, i) => [name, args[i]]))))));
    }
    if (compiled.checks.size) lines.push('', SECTIONS[4]);
    for (const [index, { text, shown, pattern }] of compiled.checks) {
      const found = claims.filter((claim) => checkClaim(claim)?.index === index);
      lines.push('', '### ' + question(text), '');
      if (!found.length) lines.push('Nothing to check.');
      lines.push(...found.map((claim) => '- [' + (checkClaim(claim).holds ? 'x' : ' ') + '] ' + say(instance(pattern, new Map(shown.map(({ name }, i) => [name, claim.args[i]]))))));
    }
    return lines;
  }

  // The Logic Markdown document of the statements of an LS proof.
  const document = (statements) => {
    const is = (name, arity) => ([statement]) => isTerm(statement, name, arity);
    const steps = statements.filter(is('step', 4)), derived = statements.filter(is('derived', 2)), called = statements.filter(is('called', 2));
    const claims = statements.slice(0, statements.length - steps.length - derived.length - called.length).map(([claim]) => claim);
    const lines = [HEADING, '', SECTIONS[0], ...claimLines(claims)];
    for (const [heading, items, write] of [[SECTIONS[1], steps, step], [SECTIONS[2], derived, listing], [SECTIONS[3], called, listing]]) {
      if (items.length) lines.push('', heading);
      for (const [item] of items) lines.push('', ...write(item));
    }
    return lines.join('\n') + '\n';
  };

  // Read the blocks of a document into the LS statements they stand for.
  function read(text) {
    const lines = text.replace(/\r\n?/g, '\n').split('\n');
    const blocks = [];
    let section = null;
    for (const [index, line] of lines.entries()) {
      if (SECTIONS.includes(line)) section = SECTIONS.indexOf(line);
      else if (line.startsWith('### ')) blocks.push({ section, heading: line.slice(4), line: index + 1, items: [], text: [] });
      else if (line && section !== null) {
        if (!blocks.length) blocks.push({ section, heading: null, line: index + 1, items: [], text: [] });
        const block = blocks.at(-1);
        if (line.startsWith('- ')) block.items.push(line.slice(2));
        else block.text.push(line);
      }
    }
    const outputs = [...compiled.outputs];
    let asked = 0, checked = 0;
    const statements = [];
    for (const block of blocks) {
      try {
        if (block.section === 0) statements.push(...(block.heading === null ? block.items.map(hear) : claimsOf(block, outputs[asked++])));
        else if (block.section === 4) statements.push(...resultsOf(block, checked++));
        else if (block.section === 1) statements.push(stepOf(block));
        else if (block.section !== null) statements.push(new Struct(block.section === 2 ? 'derived' : 'called', listingOf(block)));
      } catch (error) {
        if (!(error instanceof EyemindError)) throw error;
        throw new EyemindError('line ' + block.line + ' of the Logic Markdown proof: ' + error.message.replace(/^proof: line 0: /, ''));
      }
    }
    return statements;
  }
  function claimsOf(block, output) {
    if (!output) fail('answers a question the program does not ask');
    const [key, { shown, pattern }] = output;
    if (!shown.length) return block.text[0] === 'Yes.' ? [key] : [];
    return block.items.map((item) => {
      const values = new Map();
      if (!matching(pattern, heardAnswer(item, pattern), values)) fail('has an answer to another question');
      return new Struct(key, shown.map(({ name }) => values.get(name)));
    });
  }
  function resultsOf(block, index) {
    const { shown, pattern } = compiled.checks.get(index) ?? fail('has the result of a check that the program does not have');
    return block.items.map((item) => {
      const [, mark, text] = /^\[([x ])\] (.*)$/.exec(item) ?? fail('needs [x] or [ ] before each result of a check');
      const values = new Map(), name = (mark === 'x' ? '$holds:' : '$fails:') + index;
      if (!matching(pattern, hear(text), values)) fail('has the result of another check');
      return shown.length ? new Struct(name, shown.map(({ name }) => values.get(name))) : name;
    });
  }
  function stepOf(block) {
    if (block.text[0] === CONTROL) return new Struct('step', [hear(block.heading), 'control', listFromItems([]), listFromItems(block.items.map(hear))]);
    const id = Number(/^Clause (\d+)/.exec(block.text[0] ?? '')?.[1] ?? fail('needs the clause of each step'));
    const names = new Map([...labelsOf(id)].map(([name, label]) => [label, name]));
    const values = new Map();
    if (block.text[1]) {
      for (const text of split(block.text[1], ',')) {
        const [, label, value] = /^(\?\w+|`[^`]+`) = (.+)$/s.exec(text) ?? fail('needs a value for each variable');
        values.set(names.get(label) ?? label.replace(/`/g, ''), hear(value));
      }
    }
    const { heads, uses } = stepParts(id, values);
    const [, goal] = heads.find(([shown]) => shown === block.heading) ?? fail('has a step that clause ' + id + ' does not give');
    return new Struct('step', [goal, new Struct('clause', [BigInt(id)]),
      listFromItems([...values].map(([name, value]) => new Struct('=', [name, value]))), listFromItems(uses)]);
  }
  function listingOf(block) {
    const pattern = hear(block.heading);
    const answers = block.items.length ? block.items.map(hear) : block.text.filter((line) => line === 'Yes.').map(() => pattern);
    return [pattern, listFromItems(answers)];
  }
  return { document, read };
}

// The Logic Markdown document of an LS proof of a Logic Markdown program.
export function proofToMd(loaded, proof) {
  return shortLinks(writer(loaded).document(readTerms(proof)), loaded.compiled.labels);
}

export function isMdProof(text) {
  return text.replace(/^\uFEFF/, '').startsWith(HEADING + '\n') || text.startsWith(HEADING + '\r\n');
}

// The LS proof document a Logic Markdown proof holds, when every line of it
// is what the program gives for the values it states.
export function mdToProof(loaded, text) {
  const given = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'), whole = fullLinks(given);
  const { document, read } = writer(loaded), statements = read(whole);
  // A proof can also have its links in place, without references.
  const again = document(statements.map((statement) => [statement]));
  const expected = (whole === given ? again : shortLinks(again, loaded.compiled.labels)).split('\n'), found = given.split('\n');
  const line = expected.findIndex((text, i) => text !== found[i]);
  if (line >= 0 || found.length !== expected.length) {
    const at = line < 0 ? expected.length : line;
    throw new EyemindError('line ' + (at + 1) + ' of the Logic Markdown proof is not what the program gives: expected ' +
      excerpt(expected[at]) + ', found ' + excerpt(found[at]));
  }
  return statements.map(statementText).join('\n') + '\n';
}

// A line without the escapes of Markdown, which a report adds again.
export function excerpt(line) {
  if (line === undefined) return 'the end of the document';
  if (!line) return 'an empty line';
  const text = unescape(line);
  return text.length > 200 ? text.slice(0, 200) + '...' : text;
}

function statementText(statement) {
  if (!isTerm(statement, 'step', 4)) return write(statement);
  const [goal, by, bindings, uses] = statement.args;
  return `step(${write(goal)}, ${write(by)}, {${properListItems(bindings).map(({ args: [name, value] }) => `${/^[A-Za-z_]\w*$/.test(name) ? name : quote(name)}: ${write(value)}`).join(', ')}}, ${write(uses)})`;
}

// A check report with the answers it certifies, as their questions show them.
export function reportToMd(loaded, report) {
  const lines = ['# Proof check', ''];
  if (!report.valid) {
    lines.push('The proof is **not valid**, so it establishes nothing.', '', '## Failures', '', ...report.failures.map(({ detail }) => '- ' + escape(detail)));
    return lines.join('\n') + '\n';
  }
  lines.push('The proof is **checked**. ' + (report.halted ? 'The facts and rules really contradict each other.' : 'These are all the answers, and they follow from the program.'));
  lines.push('', answers(report, loaded).trimEnd(), '', '## What was checked', '');
  if (report.halted) lines.push('- Every claim follows, including the contradiction. Whether the claims are complete is not established.');
  else lines.push('- Every claim is an answer, and no answer is missing.');
  lines.push('- Every call has exactly the answers that the rules give it.', '- Every list of derived facts is complete under the rules.',
    '- Every step was repeated, with its calculations, comparisons and conditions.', '- Nothing in the proof is left unused.');
  if (report.note) lines.push('- ' + escape(report.note));
  return shortLinks(lines.join('\n') + '\n', loaded.compiled.labels);
}
