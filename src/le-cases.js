// Reasoning by cases in Logical English (LE-SPEC Section 7.1): conclusions
// joined by "or", sentences that are never the case, and the questions what is
// certain and what is open. The clauses use the or, never, certain and
// open_case of LS-SPEC Section 6.5, which cases.js translates. LE's rules run
// backward, while what a case decides follows forward, so the rules about it
// become forward rules here.
import { flatten, keyOf, varsOf } from './le-goals.js';
import { SCENARIO, languageError, st } from './le-words.js';
import { Struct, Var } from './terms.js';

// The words of English and Dutch; le-languages.js has those of the others.
export const CASE_WORDS = {
  en: { never: [['it', 'is', 'never', 'the', 'case', 'that']], certain: [['it', 'is', 'certain', 'that']],
    openWhether: [['it', 'is', 'open', 'whether']], asIn: [['as', 'in']] },
  nl: { never: [['het', 'is', 'nooit', 'zo', 'dat'], ['het', 'nooit', 'zo', 'is', 'dat']],
    certain: [['het', 'staat', 'vast', 'dat'], ['het', 'vaststaat', 'dat']],
    openWhether: [['het', 'is', 'open', 'of'], ['het', 'open', 'is', 'of']], asIn: [['zoals', 'in']] },
};

// The same words as written in answers, explanations and messages. After
// another "that", the last form of never has the word order it needs there.
export const casePhrases = (code, locale) => Object.fromEntries(Object.entries(CASE_WORDS.en).map(([key]) => {
  const written = locale?.phrases[key][0] ?? CASE_WORDS[code][key][0].join(' ');
  return [key, comma(written, code)];
}).concat([['neverNested', comma(['nl', 'de', 'sv', 'da'].includes(code) ? locale?.phrases.never.at(-1) ?? CASE_WORDS[code].never.at(-1).join(' ') : locale?.phrases.never[0] ?? CASE_WORDS[code].never[0].join(' '), code)]]));
const comma = (words, code) => code === 'de' ? words.replace(/ (dass|ob)$/, ', $1') : words;

const CONTROLS = new Set(['not/1', 'findall/3', 'findall_sorted/3']);
const ASKED = new Set(['certain/1', 'open_case/2']);
const isNever = (term) => term instanceof Struct && term.name === 'never' && term.args.length === 1;
// A relation as name/arity. A sentence without places is an atom.
const relationOf = (term) => {
  const atom = isNever(term) ? term.args[0] : term;
  return typeof atom === 'string' ? `${atom}/0` : keyOf(atom);
};
const isOr = (term) => keyOf(term) === 'or/2';
const literalsOf = (term) => isOr(term) ? term.args.flatMap(literalsOf) : [term];

// The goals of a body with every "or" that holds a match for test written out:
// one body per combination of its parts.
function bodies(goals, test) {
  return goals.reduce((all, goal) => {
    const parts = isOr(goal) && test(goal) ? goal.args.flatMap((part) => bodies(flatten(part), test)) : [[goal]];
    return all.flatMap((body) => parts.map((part) => [...body, ...part]));
  }, [[]]);
}

// Makes forward rules of the clauses about what a case decides, and returns
// the relations it decides, as name/arity.
export function caseRules(pending, { templates, variableWording, threaded, dutch, locale, phrases }) {
  const texts = new Map(templates.map((t) => [`${t.name}/${t.arity + (threaded ? 1 : 0)}`, t.text.replace(/\* ([^*]+?) \*/g, '$1')]));
  const fail = ({ line, file }, message) => languageError(file, line, dutch, message, locale);
  const open = new Set();
  // Every literal a goal holds in the open, and those a control hides.
  const visit = (goal, take, hidden = false) => {
    const id = keyOf(goal);
    if (id === 'and/2' || id === 'or/2') for (const arg of goal.args) visit(arg, take, hidden);
    else if (ASKED.has(id)) take(goal.args[0], 'asked');
    else if (CONTROLS.has(id)) visit(goal.args[id === 'not/1' ? 0 : 1], take, true);
    else take(goal, hidden ? 'hidden' : 'premise');
  };
  for (const { head, body } of pending) {
    const literals = literalsOf(head);
    for (const literal of literals) if (literals.length > 1 || isNever(literal)) open.add(relationOf(literal));
    for (const goal of body ?? []) visit(goal, (literal) => { if (isNever(literal)) open.add(relationOf(literal)); });
  }
  const rests = (goal) => {
    let found = false;
    visit(goal, (literal, how) => { found ||= how === 'premise' && open.has(relationOf(literal)); });
    return found;
  };
  const isRule = (clause) => clause.kind !== 'query' && !String(clause.head.name ?? clause.head).startsWith('le:');
  for (let size = -1; size !== open.size;) {
    size = open.size;
    for (const clause of pending) if (isRule(clause) && clause.body?.some(rests)) for (const literal of literalsOf(clause.head)) open.add(relationOf(literal));
  }
  const clauses = pending.splice(0);
  for (const clause of clauses) {
    const ask = (literal, how) => {
      if (how === 'asked' || !open.has(relationOf(literal)) || (how === 'premise' && isRule(clause))) return;
      const sentence = texts.get(relationOf(literal)) ?? relationOf(literal);
      fail(clause, `a case decides "${sentence}", so ask "${phrases.certain} ..." or "${phrases.openWhether} ..."`);
    };
    for (const goal of clause.body ?? []) visit(goal, ask);
    if (clause.kind === 'query' || clause.kind === 'fact' || !literalsOf(clause.head).some((literal) => open.has(relationOf(literal)))) {
      pending.push(clause);
      continue;
    }
    const scenario = threaded ? varOfScenario(clause.head) : null;
    for (const body of bodies(clause.body.filter((goal) => goal !== 'true'), rests)) {
      const bound = new Set();
      for (const goal of body) if (!CONTROLS.has(keyOf(goal))) varsOf(goal, bound);
      if (scenario && !bound.has(scenario)) { body.unshift(st(SCENARIO, scenario)); bound.add(scenario); }
      const loose = [...varsOf(clause.head)].find((v) => !bound.has(v));
      if (loose) {
        const { article, noun } = variableWording.get(loose) ?? {};
        fail(clause, `a conclusion that a case decides needs a condition about "${noun ? `${article ? `${article} ` : ''}${noun}` : loose.name}"`);
      }
      pending.push({ ...clause, kind: 'forward', body: body.length ? body : ['true'],
        guard: clause.guard && { ...clause.guard, counter: { ...clause.guard.counter } } });
    }
  }
  return open;
}

const varOfScenario = (head) => {
  const [first] = literalsOf(head).map((literal) => (isNever(literal) ? literal.args[0] : literal).args?.[0]);
  return first instanceof Var ? first : null;
};

// A conclusion of several literals, at least one of which holds.
export const alternativesOf = (literals) => literals.reduce((left, right) => st('or', left, right));

