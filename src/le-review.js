// The wording review of Logical English rules, for --review-le: references
// that may name another variable than their author meant.
import { spelling } from './le-compiler.js';
import { varsOf } from './le-goals.js';
import { isWord, phrase } from './le-words.js';
import { Struct } from './terms.js';
import { write } from './writer.js';

// A variable has to occur on both sides of an alternative to occur on
// every path. In a conjunction, either side can supply the occurrence.
function mentionsOnEveryPath(goal, variable) {
  if (goal instanceof Struct && goal.args.length === 2) {
    if (goal.name === 'or') return goal.args.every((branch) => mentionsOnEveryPath(branch, variable));
    if (goal.name === 'and') return goal.args.some((part) => mentionsOnEveryPath(part, variable));
  }
  return varsOf(goal).has(variable);
}

// A single edit or adjacent swap can turn a reference into a new name.
function nearVariableName(first, second) {
  if (first === second || Math.min(first.length, second.length) < 4 || Math.abs(first.length - second.length) > 1) return false;
  let at = 0;
  while (at < first.length && first[at] === second[at]) at++;
  if (first.length !== second.length) {
    const [longer, shorter] = first.length > second.length ? [first, second] : [second, first];
    return longer.slice(at + 1) === shorter.slice(at);
  }
  return first.slice(at + 1) === second.slice(at + 1) ||
    first[at] === second[at + 1] && first[at + 1] === second[at] && first.slice(at + 2) === second.slice(at + 2);
}

function reviewWording(tokens, scope, file, warnings) {
  const seen = new Set(), reported = new Set();
  const marks = [...scope.marks].sort((a, b) => a.at - b.at);
  for (const { at, length, variable, unresolved, mixed } of marks) {
    const line = tokens[at].line;
    if (mixed && !reported.has(at)) {
      warnings.push({ file, line, message: '“and” and “or” are mixed at the same indentation. Logical English combines them from left to right at that level. Use indentation or an explicit group to show which conditions belong together.' });
      reported.add(at);
    } else if (unresolved) {
      const name = spelling(tokens.slice(at + 1, at + length)).toLowerCase();
      const candidates = [...seen].map((v) => scope.variableWording.get(v)?.noun)
        .filter((noun) => noun && nearVariableName(name, noun.toLowerCase()));
      if (candidates.length === 1) {
        warnings.push({ file, line,
          message: `“${phrase(tokens.slice(at, at + length))}” is read as a name. If it refers to the earlier variable, write “the ${candidates[0]}”.` });
      }
    } else if (variable) {
      const wording = scope.variableWording.get(variable);
      if (seen.has(variable) && !reported.has(variable) && length > 1 && isWord(tokens[at], 'a', 'an') && wording && !wording.id) {
        warnings.push({ file, line,
          message: `“${phrase(tokens.slice(at, at + length))}” reuses the earlier variable. Use “the ${wording.noun}” to make that reference clear, or give the new variable a different name.` });
        reported.add(variable);
      }
      seen.add(variable);
    }
  }
}

function reviewNegations(goals, head) {
  const outside = varsOf(head), negated = new Map();
  const visit = (goal) => {
    if (goal instanceof Struct && goal.name === 'not' && goal.args.length === 1) {
      for (const variable of varsOf(goal.args[0])) negated.set(variable, (negated.get(variable) ?? 0) + 1);
    } else if (goal instanceof Struct && ['and', 'or'].includes(goal.name) && goal.args.length === 2) {
      for (const part of goal.args) visit(part);
    } else varsOf(goal, outside);
  };
  for (const goal of goals) visit(goal);
  return [...negated].filter(([variable, count]) => count > 1 && !outside.has(variable)).map(([variable]) => variable);
}

// Use the parser's successful variable matches so comments, names and
// failed template matches cannot introduce a warning.
export function reviewRule(tokens, scope, head, headEnd, goals, file, warnings) {
  reviewWording(tokens, scope, file, warnings);
  for (const variable of reviewNegations(goals, head)) {
    const mark = scope.marks.find((mark) => mark.variable === variable);
    if (!mark) continue;
    warnings.push({ file, line: tokens[mark.at].line,
      message: `“${phrase(tokens.slice(mark.at, mark.at + mark.length))}” occurs only in separate negated conditions. Each checks for any matching value independently. To check the same value in both, introduce it in a positive condition.` });
  }
  const reported = new Set();
  for (const { at, length, variable } of scope.marks) {
    const another = isWord(tokens[at], 'another') && length >= 2;
    const qualified = length >= 3 && isWord(tokens[at], 'a', 'an') &&
      isWord(tokens[at + 1], 'other', 'different', 'distinct', 'second');
    if ((!another && !qualified) || reported.has(variable)) continue;
    const words = tokens.slice(at + (another ? 1 : 2), at + length);
    const noun = phrase(words);
    const second = qualified && isWord(tokens[at + 1], 'second');
    const firstWords = second ? [{ ...tokens[at + 1], text: 'first' }, ...words] : words;
    const firstNamed = scope.find(firstWords), unqualified = scope.find(words);
    const earlier = (candidate) => candidate !== variable && scope.marks.some((mark) => mark.at < at && mark.variable === candidate);
    const first = earlier(firstNamed) ? firstNamed : earlier(unqualified) ? unqualified : null;
    if (!first) continue;
    if (goals.some((goal) => goal instanceof Struct && goal.name === 'not_unify' && goal.args.length === 2 &&
      (goal.args[0] === first && goal.args[1] === variable || goal.args[0] === variable && goal.args[1] === first))) continue;
    reported.add(variable);
    const firstNoun = scope.variableWording.get(first)?.noun ?? noun;
    const otherNoun = another ? `other ${noun}` : phrase(tokens.slice(at + 1, at + length));
    warnings.push({ file, line: tokens[at].line,
      message: `“${phrase(tokens.slice(at, at + length))}” can refer to the same value as “the ${firstNoun}”. If they must differ, add “and the ${otherNoun} is different from the ${firstNoun}” after both are introduced.` });
  }

  const inConditions = new Set();
  for (const goal of goals) varsOf(goal, inConditions);
  for (const variable of varsOf(head)) {
    if (goals.some((goal) => mentionsOnEveryPath(goal, variable))) continue;
    const mark = scope.marks.find((mark) => mark.at < headEnd && mark.variable === variable);
    if (!mark) continue;
    const wording = phrase(tokens.slice(mark.at, mark.at + mark.length));
    const omission = inConditions.has(variable) ? 'is missing from at least one alternative' : 'never appears in the conditions';
    warnings.push({ file, line: tokens[mark.at].line,
      message: `“${wording}” is a variable in the conclusion that ${omission}. If the conditions should determine its value, refer to it in each alternative or use the variable you meant in the conclusion.` });
  }
}
