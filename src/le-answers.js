// The answers of a Logical English run as LE sentences, each written through
// the template of its query, with the values LE writes.

import { decimalText, matchesDecimal } from './le-decimal.js';
import { readTerm } from './reader.js';
import { EMPTY, Struct, Var } from './terms.js';
import { write } from './writer.js';
import {
  ANSWER, BOOLEAN_DATATYPE, BOOLEAN_WORDS, LN_NEGATION, LOCAL_NAME, NEGATION, joined, matches, quoteBooleanWord, subordinate,
} from './le-words.js';

// A value as LE writes it: names as they are, dates as YYYY-MM-DD, lists in
// brackets and a sentence through its template.
export function leValue(term, templates) {
  if (term instanceof Var) return '_';
  const booleanWords = templates.booleanWords ?? BOOLEAN_WORDS.le;
  if (typeof term === 'string') return term === EMPTY ? '[]' : quoteBooleanWord(term, booleanWords);
  if (typeof term === 'bigint' || typeof term === 'number') {
    const text = write(term);
    return templates.locale ? text.replace('.', ',') : text;
  }
  if (term instanceof Struct) {
    if (term.name === 'literal' && term.args.length === 2) {
      const [lexical, kind] = term.args;
      if (kind instanceof Struct && kind.name === 'datatype' && kind.args[0] === BOOLEAN_DATATYPE) {
        const boolean = BOOLEAN_WORDS.le.indexOf(lexical);
        if (boolean >= 0) return booleanWords[boolean];
      }
    }
    const decimal = decimalText(term);
    if (decimal !== null) return templates.locale ? decimal.replace('.', ',') : decimal;
    if (term.name === 'iri' && term.args.length === 1 && typeof term.args[0] === 'string') return leIri(term.args[0], templates.prefixes ?? {});
    // A witness reads as the phrase that introduced it, "some person", and
    // an RDF blank node as the label it has in its document, _:p.
    if (term.name === 'le:some' && term.args.length === 4) return term.args[1] ? `${term.args[0]} ${term.args[1]}` : `${term.args[0]}`;
    if (term.name === 'bnode' && term.args.length === 2 && typeof term.args[1] === 'string') return `_:${term.args[1]}`;
    if (term.name === 'date' && term.args.length === 3 && term.args.every((a) => typeof a === 'bigint')) {
      const [y, m, d] = term.args.map(String);
      return `${y.padStart(4, '0')}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`;
    }
    if (term.name === '.' && term.args.length === 2) {
      const items = [];
      let rest = term;
      while (rest instanceof Struct && rest.name === '.' && rest.args.length === 2) { items.push(rest.args[0]); rest = rest.args[1]; }
      if (rest === EMPTY) return `[${items.map((item) => leValue(item, templates)).join(', ')}]`;
    }
    const template = templates.find((t) => t.name === term.name && t.arity === term.args.length);
    if (template) {
      let n = 0;
      return template.parts.map((p) => p.place ? leValue(term.args[n++], templates) : p.text).join(' ');
    }
  }
  return write(term);
}

// A sentence a case has, or has never. Relations carry their scenario first.
export function leLiteral(term, templates, embedded = false) {
  if (term instanceof Struct && term.name === 'never' && term.args.length === 1) {
    return `${templates.caseWords.never} ${leLiteral(term.args[0], templates, true)}`;
  }
  const args = typeof term === 'string' ? [] : term.args.slice(templates.threaded ? 1 : 0), name = term.name ?? term;
  const template = embedded && templates.find((t) => t.name === name && t.arity === args.length);
  if (!template) return leValue(new Struct(name, args), templates);
  let n = 0;
  const words = template.parts.map((p) => p.place ? { ...p, text: leValue(args[n++], templates) } : p);
  return subordinate(words, templates.code).map((p) => p.text).join(' ');
}

export const leCase = (list, templates) => `[${listTerms(list).map((term) => leLiteral(term, templates)).join(', ')}]`;

// An IRI as a prefixed name, with the longest prefix whose remainder is a
// local name, or as written.
function leIri(value, prefixes) {
  let best = null;
  for (const [name, namespace] of Object.entries(prefixes)) {
    if (!value.startsWith(namespace) || (best !== null && namespace.length <= prefixes[best].length)) continue;
    if (LOCAL_NAME.test(value.slice(namespace.length))) best = name;
  }
  return best === null ? value : `${best}:${value.slice(prefixes[best].length)}`;
}

// The answers of a query as sentences: the query's words, with each variable
// it found a value for written as that value. Keep a call's opening bracket
// attached to the function name when the query writes them together.
export function sentence(query, values, templates) {
  const words = [];
  for (let i = 0; i < query.tokens.length; i++) {
    const mark = query.marks.find((m) => m.at === i);
    const value = mark && mark.slot >= 0 ? values[mark.slot] : undefined;
    const contraction = query.contractions?.get(i);
    // An answer that leaves a variable open writes _ there, as LE does.
    if (value !== undefined) {
      if (templates.locale?.code === 'de' && value instanceof Struct && value.name === 'date' && words.at(-1)?.toLowerCase() === 'an') {
        words[words.length - 1] = 'am';
      }
      words.push(value instanceof Var ? '_' : query.cases?.includes(mark.slot) ? leCase(value, templates) : leValue(value, templates));
      i += mark.length - 1;
    } else if (words.length && query.attached?.includes(i)) words[words.length - 1] += query.tokens[i];
    else if (contraction && !query.marks.some((m) => m.at === i + 1 && m.slot >= 0)) {
      words.push(contraction);
      i++;
    }
    else words.push(query.tokens[i]);
  }
  return joined(words);
}

export function answerHeading(query, scenario, dutch, locale = null) {
  const label = locale?.phrases.query[0] ?? (dutch ? 'vraag' : 'query');
  const withScenario = locale?.phrases.withScenario[0] ?? (dutch ? 'bij scenario' : 'with scenario');
  return `% ${label} ${query}${scenario === null ? '' : ` ${withScenario} ${scenario}`}`;
}

// The conclusions of a run: each query's answers in each scenario, as
// sentences, and any expected answers that differ from them.
export function writeLe(result, loaded) {
  const { templates, scenarios, threaded, queries, expectations, abductive, dutch, locale } = loaded.compiled;
  const wording = (key, en, nl) => locale?.phrases[key][0] ?? (dutch ? nl : en);
  const and = ` ${wording('and', 'and', 'en')} `;
  const noChange = wording('noChange', 'no change is needed', 'geen wijziging nodig');
  const differs = wording('differs', 'not as expected', 'afwijking');
  const expects = wording('expects', 'expects', 'verwacht');
  // Per scenario and query, each answer with the sets of unknowns it rests
  // on; an answer that also holds without any is definite.
  const found = new Map();
  // A negative assumption reads "it is not the case that S".
  const unknown = (term) => {
    if (term instanceof Struct && term.name === 'le:not' && term.args.length === 1) {
      return `${wording('not', NEGATION.join(' '), LN_NEGATION.join(' '))} ${unknown(term.args[0])}`;
    }
    // Without a scenario argument a sentence with no places is an atom.
    if (typeof term === 'string') return leValue(new Struct(term, []), templates);
    return leValue(threaded && term instanceof Struct ? new Struct(term.name, term.args.slice(1)) : term, templates);
  };
  for (const answer of result.answers) {
    const term = readTerm(answer);
    if (!(term instanceof Struct) || term.name !== ANSWER) continue;
    const [name, ...rest] = term.args;
    const scenario = threaded ? rest.shift() : null;
    const assumed = abductive ? listTerms(rest.pop()).map(unknown) : [];
    const query = queries.find((q) => q.name === name);
    if (!query) continue;
    const key = `${scenario}\u0000${name}`;
    if (!found.has(key)) found.set(key, new Map());
    // A flip's answer is its changes: "add: S and remove: T".
    const flip = (changes) => listTerms(changes)
      .map((c) => `${wording(c.name, c.name, { add: 'voeg toe', remove: 'verwijder' }[c.name])}: ${leValue(c.args[0], templates)}`).sort().join(and) || noChange;
    const text = query.flip ? flip(rest[0]) : sentence(query, rest, templates), answers = found.get(key);
    if (!answers.has(text)) answers.set(text, []);
    const sets = answers.get(text), set = [...new Set(assumed)].sort();
    if (!sets.some((other) => other.join('\u0000') === set.join('\u0000'))) sets.push(set);
  }
  // LE2 writes the underscores of names as spaces and repeats an answer for
  // each proof; expected answers are compared as a set, either way.
  // An expected number with decimals matches an answer's number rounded to
  // as many decimals, as LE2 compares them.
  const same = (a) => a.replaceAll('_', ' ').replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();
  // Brackets and list separators can adjoin numbers. A comma inside a
  // number, including a decimal comma, is part of that number.
  const answerWords = (text) => text.split(/ |([[\]()]|,(?= |$))/).filter(Boolean);
  const matches = (want, got) => {
    const w = answerWords(want), g = answerWords(got);
    return w.length === g.length && w.every((word, i) => {
      if (word === g[i]) return true;
      const localized = (n) => locale && /^-?(?:\d{1,3}(?:\.\d{3})+|\d+)(?:,\d+)?(?:e[+-]?\d+)?$/i.test(n)
        ? n.replaceAll('.', '').replace(',', '.') : n;
      const expected = localized(word), actual = localized(g[i]);
      if (expected !== word && expected === actual) return true;
      const decimals = /^-?\d+\.(\d+)$/.exec(expected);
      return decimals !== null && /^-?\d+(\.\d+)?(e[+-]?\d+)?$/.test(actual) && matchesDecimal(expected, actual, decimals[1].length);
    });
  };
  const equal = (a, b) => {
    const x = [...new Set(a.map(same))], y = [...new Set(b.map(same))];
    return x.every((w) => y.some((g) => matches(w, g))) && y.every((g) => x.some((w) => matches(w, g)));
  };
  const blocks = [];
  for (const scenario of threaded ? scenarios : [null]) {
    for (const query of queries) {
      const answers = found.get(`${scenario}\u0000${query.name}`) ?? new Map();
      const lines = [answerHeading(query.name, scenario, dutch, locale)];
      const unknowns = new Set();
      for (const [text, sets] of answers) {
        lines.push(`${text}.`);
        if (sets.some((set) => !set.length)) continue;
        const assuming = wording('assuming', 'assuming that', 'aangenomen dat');
        sets.forEach((set, i) => lines.push(`% ${i ? wording('or', 'or', 'of') + ' ' : ''}${assuming} ${set.join(and)}`));
        for (const set of sets) for (const u of set) unknowns.add(u);
      }
      if (!answers.size) lines.push(`% ${wording('noAnswers', 'no answers', 'geen antwoorden')}`);
      // An expectation without "and unknowns", or with an empty list, wants
      // answers that rest on nothing; "and any unknowns" compares the answers.
      for (const expected of expectations.filter((e) => e.scenario === scenario && e.query === query.name)) {
        if (expected.changes) {
          const sets = expected.changes.map((set) => [...set].sort().join(and) || noChange);
          if (!equal(sets, [...answers.keys()])) {
            lines.push(`% ${differs}: ${query.name} ${expects} ${wording('changes', 'changes', 'wijzigingen')} [${expected.changes.map((set) => `[${set.map((c) => JSON.stringify(c)).join(', ')}]`).join(', ')}]`);
          }
          continue;
        }
        const ok = equal(expected.answers, [...answers.keys()]) && (expected.unknowns === 'any' || equal(expected.unknowns, [...unknowns]));
        if (ok) continue;
        const quoted = (items) => `[${items.map((a) => JSON.stringify(a)).join(', ')}]`;
        const tail = expected.unknowns === 'any' ? ` ${wording('anyUnknowns', 'and any unknowns', 'en eventuele onbekenden')}`
          : expected.unknowns.length ? ` ${wording('unknowns', 'and unknowns', 'en onbekenden')} ${quoted(expected.unknowns)}` : '';
        lines.push(`% ${differs}: ${query.name} ${expects} ${wording('answers', 'answers', 'antwoorden')} ${quoted(expected.answers)}${tail}`);
      }
      blocks.push(lines.join('\n'));
    }
  }
  return blocks.length ? blocks.join('\n\n') + '\n' : `% ${wording('noQueries', 'no queries', 'geen vragen')}\n`;
}

function listTerms(term) {
  const items = [];
  while (term instanceof Struct && term.name === '.' && term.args.length === 2) { items.push(term.args[0]); term = term.args[1]; }
  return items;
}
