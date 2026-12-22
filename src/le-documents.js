// The documents of Logical English as sentences: sections, templates, rules
// with their labels and provenance, scenarios, queries and includes.
import { dutchOpener } from './le-languages.js';
import { depths, indexOfWords, isWord, languageError, lower, phrase, startsWith, wordsAt } from './le-words.js';
import { write } from './writer.js';

const SECTIONS = [
 'the fluents are', 'the events are',
  'the event predicates are', 'the meta predicates are', 'the meta templates are',
];

// The sections of one document as sentences: [kind, name, tokens, line].
// A source or document named in a trailer: its words, or a quoted text.
function sourceTerm(words) {
  if (words.length === 1 && words[0].kind === 'string') return words[0].value;
  return words.map((t) => t.text).join(' ');
}

export function sections(tokens, file, dutch, locale) {
  const error = (message, line) => languageError(file, line, dutch, message, locale);
  const words = locale?.words;
  const templateSections = Object.entries(dutch ? { templates: 'de sjablonen zijn', predicates: 'de predicaten zijn', functions: 'de functies zijn' }
    : { templates: 'the templates are', predicates: 'the predicates are', functions: 'the functions are' })
    .flatMap(([kind, text]) => (words?.[kind] ?? [text.split(' ')]).map((form) => [form, kind === 'functions']));
  const sections = locale ? ['prefixes', 'properties', 'ontology', 'constants'].flatMap((kind) =>
    words[kind].map((form) => [form.join(' '), kind])) : dutch ? [
    ['de prefixen zijn', 'prefixes'], ['de rdf-eigenschappen zijn', 'properties'],
    ['de ontologie is', 'ontology'], ['de constanten zijn', 'constants'],
  ] : [
    ['the prefixes are', 'prefixes'], ['the rdf properties are', 'properties'],
    ['the ontology is', 'ontology'], ['the constants are', 'constants'],
  ];
  const headers = sections.map(([words, kind]) => [[...words.split(' '), ':'], kind]);
  const knowledgeBases = words?.kb ?? (dutch ? [['de', 'kennisbank']] : [['the', 'knowledge', 'base']]);
  const includes = words?.includes ?? [[dutch ? 'bevat' : 'includes']];
  const includesThese = dutch ? 'bevat deze' : 'includes these';
  const resources = words?.resources ?? [[...includesThese.split(' '), dutch ? 'bronnen' : 'resources']];
  const scenarios = words?.scenarios ?? [[...includesThese.split(' '), dutch ? 'scenario-bestanden' : 'scenarios']];
  const query = words?.query.flat() ?? [dutch ? 'vraag' : 'query'];
  const scenario = words?.scenario.flat() ?? ['scenario'];
  const rule = words?.rule.flat() ?? [dutch ? 'regel' : 'rule'];
  const ifWords = words?.if.flat() ?? [dutch ? 'als' : 'if'];
  const copula = words?.is.flat() ?? ['is'];
  const templateHeader = templateSections[0][0].join(' ') + ':';
  // LE2's provenance, in the words of the document's language.
  const statedIn = words?.statedIn[0] ?? (dutch ? ['zoals', 'vermeld', 'in'] : ['as', 'stated', 'in']);
  const atWord = words?.at[0][0] ?? (dutch ? 'op' : 'at');
  const accordingTo = words?.accordingTo[0] ?? (dutch ? ['volgens'] : ['according', 'to']);
  const notes = words ? [...words.because, ...words.confer] : (dutch ? [['omdat'], ['vergelijk']] : [['because'], ['confer']]);
  const publishedAt = dutch ? ['is', 'gepubliceerd', 'op'] : ['is', 'published', 'at'];
  const textOf = dutch ? ['de', 'tekst', 'van'] : ['the', 'text', 'of'], textAt = dutch ? ['staat', 'op'] : ['is', 'at'];
  const withProvenance = words?.withProvenance[0] ?? (dutch ? ['met', 'herkomst'] : ['with', 'provenance']);
  const out = [];
  // The conditions of a section, "section NAME applies where: C.", which
  // the rules of the section share up to the next section marker.
  let i = 0, section = null, label = null, part = 'main', shared = null;
  const colon = (from) => {
    for (let k = from; k < tokens.length && tokens[k].kind !== 'stop' && tokens[k].kind !== 'end'; k++) if (tokens[k].text === ':') return k;
    return -1;
  };
  const ends = (forms, at) => forms.find((form) => startsWith(tokens, form, at - form.length));
  while (tokens[i].kind !== 'end') {
    const line = tokens[i].line;
    const opener = wordsAt(tokens, words?.opener ?? (dutch ? [dutchOpener.split(' ')] : []), i);
    if (opener) {
      if (!startsWith(tokens, [':', 'prolog'], i + opener.length) || tokens[i + opener.length + 2]?.kind !== 'stop') {
        error(`write "${opener.join(' ')}: prolog."`, line);
      }
      i += opener.length + 3;
      continue;
    }
    if (startsWith(tokens, ['the', 'target', 'language', 'is'], i)) {
      while (tokens[i].kind !== 'stop' && tokens[i].kind !== 'end') i++;
      if (tokens[i].kind === 'stop') i++;
      continue;
    }
    const matchedTemplate = templateSections.find(([form]) => startsWith(tokens, form, i));
    if (matchedTemplate) {
      const [form, functions] = matchedTemplate;
      if (tokens[i + form.length]?.text !== ':') error(`expected ":" after "${form.join(' ')}"`, line);
      section = { kind: 'templates', functions };
      i += form.length + 1;
      continue;
    }
    const header = headers.find(([words]) => startsWith(tokens, words, i));
    if (header) {
      section = { kind: header[1] };
      i += header[0].length;
      continue;
    }
    // LE2 also opens a knowledge base with "the contract NAME states that:".
    const contract = wordsAt(tokens, words?.contract ?? [['the', 'contract']], i);
    const states = contract && colon(i) > 0 && ends(words?.states ?? [['states', 'that']], colon(i));
    if (states) {
      section = { kind: 'kb', name: tokens.slice(i + contract.length, colon(i) - states.length).map((t) => t.text).join(' ') };
      shared = null;
      i = colon(i) + 1;
      continue;
    }
    const kb = wordsAt(tokens, knowledgeBases, i);
    if (kb) {
      const at = colon(i);
      // "includes these resources:" or "includes these scenarios:" names other
      // files, separated by commas, up to a full stop.
      const scenarioFiles = at > 0 && ends(scenarios, at);
      if (scenarioFiles || at > 0 && ends(resources, at)) {
        let end = at + 1;
        while (tokens[end].kind !== 'stop' && tokens[end].kind !== 'end') end++;
        const names = [];
        let name = [];
        for (const t of [...tokens.slice(at + 1, end), { text: ',' }]) {
          if (t.text !== ',') { name.push(t.text); continue; }
          if (name.length) names.push(name.join(''));
          name = [];
        }
        out.push(['include', scenarioFiles ? 'scenarios' : 'resources', names, line]);
        i = end + 1;
        continue;
      }
      const inclusion = at > 0 && ends(includes, at);
      if (!inclusion) error(`expected "${kb.join(' ')} ${dutch ? 'NAAM' : 'NAME'} ${includes[0].join(' ')}:"`, line);
      section = { kind: 'kb', name: tokens.slice(i + kb.length, at - inclusion.length).map((t) => t.text).join(' ') };
      shared = null;
      i = at + 1;
      continue;
    }
    if (isWord(tokens[i], ...scenario, ...query) && tokens[i].bol) {
      const at = colon(i);
      // LE2's "scenario NAME is, as stated in DOCUMENT:" names the default
      // document of the scenario's facts.
      const stated = indexOfWords(tokens.slice(i, at), [',', ...statedIn]);
      const isAt = stated > 0 ? i + stated - 1 : at - 1;
      if (at > i + 2 && isWord(tokens[isAt], ...copula) && (stated < 0 || tokens[i + stated]?.text === ',')) {
        const name = tokens.slice(i + 1, isAt).map((t) => t.text).join(' ');
        const document = stated > 0 ? sourceTerm(tokens.slice(i + stated + 1 + statedIn.length, at)) : null;
        section = { kind: isWord(tokens[i], ...query) ? 'query' : 'scenario', name, line, document };
        if (section.kind === 'scenario') out.push(['scenario', name, [], line]);
        i = at + 1;
        continue;
      }
      if (at > 0) error(dutch || locale ? `expected "${lower(tokens[i])} ${dutch ? 'NAAM' : 'NAME'} ${copula[0]}:"`
        : `the header "${phrase(tokens.slice(i, at + 1))}" belongs to Logical English 2 and is not supported`, line);
    }
    // LE2 labels a rule with "rule NAME:", and marks sections of rules with
    // "section NAME is:" or "the annexes to the contract are:". Neither
    // changes what the rules mean.
    // A label may give the rule's provenance, "rule NAME with provenance
    // DOCUMENT, confer ...:", which changes nothing in the proof.
    const provenance = isWord(tokens[i], ...rule) ? indexOfWords(tokens.slice(i, Math.max(colon(i), i)), withProvenance) : -1;
    const labelEnd = provenance > 1 ? i + provenance : colon(i);
    if (isWord(tokens[i], ...rule) && colon(i) > i + 1 && labelEnd < i + 5 && tokens.slice(i + 1, labelEnd).every((t) => t.kind === 'word' || t.kind === 'number')) {
      label = tokens.slice(i + 1, labelEnd).map((t) => t.text).join(' ');
      i = colon(i) + 1;
      continue;
    }
    // A facts background helps an assistant read facts from a text; the
    // answers are the same without it.
    if (startsWith(tokens, ['the', 'facts', 'background', 'includes', 'these', 'resources', ':'], i)) {
      while (tokens[i].kind !== 'stop' && tokens[i].kind !== 'end') i++;
      i++;
      continue;
    }
    const sectionWord = isWord(tokens[i], ...(words?.section.flat() ?? ['section'])) && tokens[i].bol && colon(i) > 0;
    if (sectionWord && !dutch && !locale && colon(i) > i + 3 && startsWith(tokens, ['applies', 'where'], colon(i) - 2)) {
      part = tokens.slice(i + 1, colon(i) - 2).map((t) => t.text).join(' ');
      let end = colon(i) + 1;
      while (tokens[end].kind !== 'stop' && tokens[end].kind !== 'end') end++;
      shared = tokens.slice(colon(i) + 1, end);
      if (!shared.length || tokens[end].kind === 'end') error(`section ${part} needs its conditions after "applies where:", ended by a full stop`, line);
      i = end + 1;
      continue;
    }
    if (sectionWord && isWord(tokens[colon(i) - 1], ...copula)) {
      part = tokens.slice(i + 1, colon(i) - 1).map((t) => t.text).join(' ');
      shared = null;
      i = colon(i) + 1;
      continue;
    }
    if (startsWith(tokens, ['the', 'annexes', 'to', 'the'], i) && colon(i) > 0 && isWord(tokens[colon(i) - 1], 'are')) {
      part = 'annexes';
      shared = null;
      i = colon(i) + 1;
      continue;
    }
    const unsupported = SECTIONS.find((words) => startsWith(tokens, words.split(' '), i));
    if (unsupported) error(`the section "${unsupported}" belongs to Logical English 2 and is not supported`, line);
    let end = i;
    while (tokens[end].kind !== 'stop' && tokens[end].kind !== 'end') end++;
    if (tokens[end].kind === 'end') error(`a sentence must end with a full stop: "${phrase(tokens.slice(i, Math.min(end, i + 12)))}"`, line);
    const sentence = tokens.slice(i, end);
    if (!section) error(`a sentence comes before any section; start with "${templateHeader}"`, line);
    if (section.kind === 'templates') {
      // Templates are separated by full stops, and by commas that end a
      // line or come before a place: a template's own words may hold commas.
      // A part without words of its own belongs to the template before it.
      const level = depths(sentence), parts = [];
      let start = 0;
      for (let k = 0; k <= sentence.length; k++) {
        const separates = sentence[k]?.text === ',' && level[k] === 0 && (k + 1 === sentence.length || sentence[k + 1].bol || sentence[k + 1].text === '*');
        if (k < sentence.length && !separates) continue;
        if (k > start) {
          const part = sentence.slice(start, k);
          let inside = false;
          const words = part.some((t) => { if (t.text === '*') inside = !inside; return !inside && t.kind === 'word'; });
          if (!words && parts.length && sentence[start - 1]?.text === ',') parts.at(-1).push(sentence[start - 1], ...part);
          else parts.push(part);
        }
        start = k + 1;
      }
      for (const part of parts) out.push(['template', section.functions ? 'function' : null, part, part[0].line]);
    } else if (section.kind === 'constants') {
      out.push(['constant', null, sentence, line]);
    } else if (section.kind === 'prefixes' || section.kind === 'properties') {
      out.push([section.kind === 'prefixes' ? 'prefix' : 'property', null, sentence, line]);
    } else if (section.kind === 'query') {
      out.push(['query', section.name, sentence, line]);
      section = { kind: 'after query' };
    } else if (section.kind === 'after query') {
      error('a query has one sentence; start a new section after it', line);
    } else {
      // The location of a document changes nothing in the proof.
      const quoted = sentence.at(-1)?.kind === 'string';
      if (quoted && (startsWith(sentence, publishedAt, sentence.length - 4) ||
          (startsWith(sentence, textOf) && startsWith(sentence, textAt, sentence.length - 3)))) {
        i = end + 1;
        continue;
      }
      // A fact's trailers, ", according to SOURCE", ", as stated in DOCUMENT
      // at LOCATOR", ", because ..." and ", confer ...", keep its source.
      let fact = sentence, source = section.document ?? null;
      const level = depths(sentence), trailer = (k) => sentence[k]?.text === ',' && level[k] === 0 &&
        (startsWith(sentence, accordingTo, k + 1) || startsWith(sentence, statedIn, k + 1) || wordsAt(sentence, notes, k + 1));
      const first = sentence.findIndex((t, k) => trailer(k));
      if (first > 0 && !sentence.slice(0, first).some((t, k) => level[k] === 0 && isWord(t, ...ifWords))) {
        fact = sentence.slice(0, first);
        let according = null, document = null;
        for (let k = first; k < sentence.length; k++) {
          if (!trailer(k)) continue;
          let stop = k + 1;
          while (stop < sentence.length && !trailer(stop)) stop++;
          const words = sentence.slice(k + 1, stop);
          if (startsWith(words, accordingTo)) according = sourceTerm(words.slice(accordingTo.length));
          if (startsWith(words, statedIn)) {
            const at = words.findIndex((t, m) => m > statedIn.length && isWord(t, atWord));
            document = sourceTerm(words.slice(statedIn.length, at > 0 ? at : words.length));
          }
        }
        source = according ?? document ?? source;
      }
      // A rule's label and section, which LE2's system predicates report.
      Object.assign(fact, { label, part, source, shared: section.kind === 'kb' ? shared : null });
      const sentence_ = fact;
      label = null;
      out.push([{ kb: 'clause', ontology: 'ontology clause' }[section.kind] ?? 'scenario clause', section.name ?? null, sentence_, line]);
    }
    i = end + 1;
  }
  return out;
}
