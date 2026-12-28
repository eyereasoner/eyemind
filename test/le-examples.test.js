import { documentTerms } from '../src/ls-jsonld-proofs.js';
import { readFileSync } from 'node:fs';
import { assert } from './helpers.js';
import { compileLe, readTerms, run, write, writeLe } from '../src/index.js';
import { leLanguage, leLanguages } from '../src/le-languages.js';
import { Struct, properListItems } from '../src/terms.js';
import { artifactPath, readManifest } from '../tools/corpus.js';

// The answers of an LE example, after an edit, as sentences.
function answers(name, edit = (text) => text) {
  const file = `${name}-en.le`, text = readFileSync(new URL(`../examples/${file}`, import.meta.url), 'utf8');
  const loaded = compileLe([[edit(text), file]]);
  return writeLe(run(loaded.program), loaded);
}

const replace = (from, to) => (text) => {
  assert.ok(text.includes(from), from);
  return text.replace(from, to);
};

function reportAnswers(entry) {
  const queries = new Map();
  // Query names, scenario names and example labels may be translated.
  // The number of answers, numeric values and RDF identifiers stay the same.
  // An open case lists its sentences in the order of their words, which differ
  // too, so its number of sentences and of denials is compared.
  const literals = (term) => (term instanceof Struct && term.name === '.' && term.args[0] instanceof Struct ? properListItems(term) : null);
  const shape = (term) => literals(term)?.every(({ args }) => args?.length === 1)
    ? ['case', literals(term).length, literals(term).filter(({ name }) => name === 'never').length] : typeof term === 'string' ? 'text'
    : term instanceof Struct && term.name !== 'iri' ? [term.name, ...term.args.map(shape)] : write(term);
  for (const [term] of readTerms(documentTerms(readFileSync(artifactPath('check', entry), 'utf8')))) {
    if (term.name !== 'le:answer') continue;
    const [query, ...values] = term.args;
    if (!queries.has(query)) queries.set(query, []);
    queries.get(query).push(JSON.stringify(values.map(shape)));
  }
  return [...queries.values()].map((answers) => JSON.stringify(answers.sort())).sort();
}

function messageAnswers(entry) {
  const output = readFileSync(artifactPath('output', entry), 'utf8');
  // Keep the messages and query blocks in order, and compare the identifiers
  // in each block. In particular, an empty query still occupies its block.
  return output.split(/^% (?:message|bericht) \d+\n/gm).slice(1).map((message) =>
    message.trim().split('\n\n').map((block) =>
      block.split('\n').filter((line) => !line.startsWith('%')).map((line) => line.split(' ', 1)[0])));
}

export const tests = {
  'the AI tutor example compares distinct methods even with two rows for one method'() {
    const output = answers('ai-tutor', (source) => source.split('scenario observed is:')[0] + `
    the tutor has 8 passes among 10 students in the higher group.
    the tutor has 2 passes among 10 students in the higher group.

query winners is:
    which method leads in the higher group.
`);
    assert.equal(output.trim(), '% query winners\n% no answers');
  },

  'LE example names end in the declared language code'() {
    for (const { name, files } of readManifest()) {
      const source = files?.find((file) => file.endsWith('.le'));
      if (!source) continue;
      const language = leLanguage(readFileSync(new URL(`../examples/${source}`, import.meta.url), 'utf8')) ?? 'en';
      assert.equal(source.split('-').at(-1), `${language}.le`, name);
    }
  },

  'multilingual LE families have ten languages and matching answers'() {
    const families = new Map();
    for (const entry of readManifest()) {
      if (!entry.files?.some((file) => file.endsWith('.le'))) continue;
      const stem = entry.name.slice(0, -6);
      if (!families.has(stem)) families.set(stem, []);
      families.get(stem).push(entry);
    }
    const languages = ['en', 'nl', ...Object.keys(leLanguages)].sort();
    for (const [stem, members] of families) {
      const originals = members.filter((entry) => !entry.translation_of);
      assert.equal(originals.length, 1, stem);
      const [base] = originals;
      if (members.length === 1) continue;
      const codes = members.map(({ files }) =>
        leLanguage(readFileSync(new URL(`../examples/${files.find((file) => file.endsWith('.le'))}`, import.meta.url), 'utf8')) ?? 'en');
      assert.deepEqual(codes.sort(), languages, stem);
      const readAnswers = base.stream_messages ? messageAnswers : reportAnswers;
      const expected = readAnswers(base);
      for (const entry of members) {
        if (entry === base) continue;
        assert.equal(entry.translation_of, base.name, entry.name);
        assert.deepEqual(readAnswers(entry), expected, entry.name);
      }
    }
  },

  'the examples give their expected answers'() {
    for (const name of ['socrates', 'british-citizenship', 'shortest-path', 'river-crossing']) {
      assert.doesNotMatch(answers(name), /not as expected|no answers/, name);
    }
  },

  'British citizenship follows a settlement date and the contrary evidence'() {
    const settled = answers('british-citizenship', replace('Ivan is settled in the UK since 2005-01-01.', 'Ivan is settled in the UK since 1999-01-01.'));
    assert.match(settled, /^Dara is a British citizen\.$/m);
    assert.match(settled, /% not as expected: citizens/);
    assert.match(answers('british-citizenship', replace('    the contrary is shown for Finn.\n', '')), /^Finn is a British citizen\.$/m);
  },

  'shortest paths keep ties, prefer a cheaper road and respect the road bound'() {
    const direct = answers('shortest-path', replace('atrium has a road to harbor taking 15 minutes.', 'atrium has a road to harbor taking 5 minutes.'));
    assert.match(direct, /% query best with scenario town\n\[atrium, harbor\] is a best route from atrium to harbor in 5 minutes\.\n/);
    const limited = answers('shortest-path', (text) => text.replaceAll('using at most 4 roads', 'using at most 1 roads'));
    assert.match(limited, /% query best with scenario town\n\[atrium, harbor\] is a best route from atrium to harbor in 15 minutes\.\n/);
  },

  'river crossing finds the two seven-crossing plans and none within six'() {
    assert.equal(answers('river-crossing', replace('in at most 7 crossings.\n', 'in at most 6 crossings.\n')), '% query plans\n% no answers\n');
    const longer = answers('river-crossing', replace('in at most 7 crossings.\n', 'in at most 9 crossings.\n'));
    assert.ok(longer.split('\n').filter((line) => line.endsWith('crossings.')).length > 2);
  },
};
