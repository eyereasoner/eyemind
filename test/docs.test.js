// Runnable documentation stays tied to what eyemind does.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { checkProof, checkReport, compileDl, compileLe, compileMd, compilePl, loadText, mdToProof, proofToMd, run, writeDl, writeLe, writeMd, writePl } from '../src/index.js';
import { loadInputs, writeConclusions } from '../src/formats.js';
import { leLanguage, leLanguages } from '../src/le-languages.js';
import { parseCases } from '../ls-conformance/run.js';
import { loadCases as loadPlCases } from '../pl-conformance/run.js';
import { sourceFiles } from '../tools/corpus.js';
import { runFiles } from '../tools/tutorial.js';
import { ROOT, assert, cli, slug } from './helpers.js';

const document = (path) => readFileSync(join(ROOT, path), 'utf8');
const book = 'BOOK.md';

// The code blocks of one section, by language. A heading of the book is given
// without its number, which changes when sections move.
function blocks(path, heading, language = 'js') {
  const text = path === book ? document(path).replace(/^(#{2,3}) \d+\.(?:\d+)? /gm, '$1 ') : document(path);
  const section = text.split(`${heading}\n`)[1].split(/\n#{2,6} /)[0];
  return [...section.matchAll(new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)^\`\`\``, 'gm'))].map((match) => match[1]);
}

// The anchor GitHub and the site's kramdown give a heading.
const specifications = ['LS-SPEC.md', 'LE-SPEC.md', 'PL-SPEC.md', 'DL-SPEC.md', 'MD-SPEC.md', 'N3-SPEC.md'];

export const tests = {
  'public descriptions name Logic Script as the language and eyemind as the reasoner'() {
    for (const path of ['README.md', ...specifications, 'AGENTS.md', 'examples/README.md', 'ls-conformance/README.md']) {
      assert.match(document(path), /Logic Script \(LS\)/, path);
    }
    for (const path of ['package.json', '.zenodo.json']) {
      const metadata = JSON.parse(document(path));
      assert.match(metadata.description, /Logic Script \(LS\)/, path);
      assert.match(metadata.description, /reasoner/, path);
    }
    assert.equal(JSON.parse(document('package.json')).name, 'eyemind');
    assert.match(cli(['--help']).stdout, /Logic Script \(LS\) files use JSON-LD with type Program/);
    assert.match(document('_layouts/default.html'), /eyemind · Logic Script with checked proofs/);
  },

  async 'the package entry points give the functions the book lists'() {
    const entries = { rdf: ['parseRdf', 'writeRdf', 'basicEncode', 'basicDecode'], messages: ['parseRdfMessages', 'RdfMessageReader'],
      formats: ['loadInputs', 'loadMessageReasoner'], cli: ['main'], qudt: ['unitConversion', 'quantityKinds'] };
    const guide = document(book);
    for (const [entry, names] of Object.entries(entries)) {
      const module = await import(`eyemind/${entry}`);
      for (const name of names) {
        assert.equal(typeof module[name], 'function', `eyemind/${entry} ${name}`);
        assert.ok(guide.includes(`\`${name}`), `the book lists ${name}`);
      }
    }
  },

  'the book and command help list the same options and aliases'() {
    const guide = document(book).split(/^## \d+\. Command line\n/m)[1].split(/^### [\d.]+ Resource limits\n/m)[0];
    const options = guide.split('\n').filter((line) => line.startsWith('| `')).map((line) => line.split('|')[1]).join('\n');
    const flags = (text) => [...new Set(text.match(/--[a-z0-9-]+|(?<![\w-])-[a-z]\b/g))].sort();
    assert.deepEqual(flags(options), flags(cli(['--help']).stdout));
  },

  'every top navigation links examples and conformance around the specification'() {
    for (const path of ['_layouts/default.html', 'playground/index.html', 'playground/conformance.html']) {
      const nav = document(path).match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)[1];
      const top = nav.replace(/<div>[\s\S]*?<\/div>/g, '');
      assert.deepEqual([...top.matchAll(/<(?:a\b[^>]*|summary)>([^<]+)<\/(?:a|summary)>/g)].map((m) => m[1]),
        ['Playground', 'Tutorial', 'Examples', 'Specification', 'Conformance', 'Book', 'Paper', 'Repository ↗'], path);
      assert.match(top, /href="[^"]*examples\/[^"]*"/, path);

      // The language references and suites share the same navigation.
      const menus = Object.fromEntries([...nav.matchAll(/<summary>([^<]+)<\/summary><div>([\s\S]*?)<\/div>/g)]
        .map(([, label, items]) => [label, [...items.matchAll(/href="([^"]*)"[^>]*>([^<]+)</g)].map((m) => `${m[2]} ${m[1]}`)]));
      const link = (target) => path === '_layouts/default.html' ? `{{ '/${target}' | relative_url }}` : target;
      const page = (target) => link(path === '_layouts/default.html' ? target : `../${target}`);
      assert.deepEqual(menus, {
        Specification: [`Logic Script ${page('LS-SPEC')}`, `Logical English ${page('LE-SPEC')}`, `Prolog ${page('PL-SPEC')}`, `Datalog ${page('DL-SPEC')}`, `Logic Markdown ${page('MD-SPEC')}`, `Notation3 ${page('N3-SPEC')}`],
        Conformance: [`Logic Script ${link(path === '_layouts/default.html' ? 'playground/conformance' : 'conformance')}`,
          `Logical English ${link(path === '_layouts/default.html' ? 'playground/conformance?suite=le' : 'conformance?suite=le')}`,
          `Prolog ${link(path === '_layouts/default.html' ? 'playground/conformance?suite=pl' : 'conformance?suite=pl')}`,
          `Datalog ${link(path === '_layouts/default.html' ? 'playground/conformance?suite=dl' : 'conformance?suite=dl')}`,
          `Logic Markdown ${link(path === '_layouts/default.html' ? 'playground/conformance?suite=md' : 'conformance?suite=md')}`,
          `Notation3 ${link(path === '_layouts/default.html' ? 'playground/conformance?suite=n3' : 'conformance?suite=n3')}`],
      }, path);
      assert.match(document(path), /nav\.css/, path);
      assert.match(document(path), /nav\.js/, path);
    }
    assert.match(document('README.md'), /https:\/\/eyereasoner\.github\.io\/eyemind\/playground\/conformance/);
  },

  'every logo links the README at the site root'() {
    assert.ok(!existsSync(join(ROOT, 'GUIDE.md')));
    assert.match(document('_layouts/default.html'), /<a class="brand" href="\{\{ '\/' \| relative_url \}\}"><img /);

    // The navigation is at the very top of a page, and the title follows it.
    for (const path of ['_layouts/default.html', 'playground/index.html', 'playground/conformance.html']) {
      const page = document(path);
      assert.ok(page.indexOf('<nav') < page.indexOf('<h1'), path);
    }
    for (const path of ['playground/index.html', 'playground/conformance.html']) {
      assert.match(document(path), /<a class="home" href="\.\.\/" aria-label="eyemind home"><img /, path);
    }
  },

  'documents link the book, the specification and the decks through GitHub Pages'() {
    for (const path of ['README.md', ...specifications, 'ls-conformance/README.md', 'le-conformance/README.md', 'pl-conformance/README.md', 'dl-conformance/README.md', 'md-conformance/README.md', 'n3-conformance/README.md', 'examples/README.md']) {
      for (const [, target] of document(path).matchAll(/\]\(([^)#][^)]*)\)/g)) {
        assert.doesNotMatch(target, /^(?!https?:)(?:.*\/)?(?:(?:LS|LE|PL|DL|MD|LS_JSONLD)-SPEC|GUIDE|BOOK)(?:\.md)?(?:#|$)|^(?!https?:).*\bdeck\//,
          `${path}: ${target} should be a https://eyereasoner.github.io/eyemind/ link`);
        assert.doesNotMatch(target, /^https:\/\/github\.com\/eyereasoner\/eyemind\/(?:blob|tree)\/main\/(?:(?:(?:LS|LE|PL|DL|MD|LS_JSONLD)-SPEC|GUIDE|BOOK)\.md|conformance\/?$)/, `${path}: ${target}`);
      }
    }
  },

  'the site pages link within the site and leave going back to the navigation'() {
    for (const path of ['playground/index.html', 'playground/conformance.html']) {
      const page = document(path).replace(/<nav\b[\s\S]*?<\/nav>/, '');
      assert.doesNotMatch(page, />\s*Back to\b/i, path);
      assert.doesNotMatch(page, /href="https:\/\/github\.com\/eyereasoner\/eyemind\/tree\/main\/ls-conformance/, path);
    }
    assert.match(document('playground/conformance.html'), /id="suite-guide" href="\.\.\/ls-conformance\/">Logic Script suite<\/a>/);
  },

  'links to GitHub Pages sites leave out the .html extension'() {
    const files = ['README.md', 'TUTORIAL.md', 'BOOK.md', 'PAPER.md', ...specifications, 'AGENTS.md', '_layouts/default.html',
      ...['src', 'bin', 'tools', 'test', 'ls-conformance', 'le-conformance', 'pl-conformance', 'dl-conformance', 'md-conformance', 'n3-conformance', 'bench', 'playground', 'reports', 'examples', 'examples/deck']
        .flatMap((dir) => readdirSync(join(ROOT, dir)).filter((name) => /\.(m?js|md|html)$/.test(name)).map((name) => `${dir}/${name}`))];
    for (const path of files) {
      for (const [link] of document(path).matchAll(/https?:\/\/[\w.-]+\.github\.io\/[^\s"'<>)\]]+/g)) assert.doesNotMatch(link, /\.html(?:#|$|[.,;])/, `${path}: ${link}`);
    }
  },

  'consecutive lines with inline comments align them in one column'() {
    // Every hand-written file: documents, sources, examples and the playground.
    const sources = ['README.md', 'TUTORIAL.md', 'BOOK.md', 'PAPER.md', ...specifications, 'AGENTS.md',
      ...['src', 'bin', 'tools', 'test', 'ls-conformance', 'le-conformance', 'pl-conformance', 'dl-conformance', 'md-conformance', 'n3-conformance', 'bench', 'assets', 'playground', 'examples', 'examples/deck', 'book/cartoons']
        .flatMap((dir) => readdirSync(join(ROOT, dir)).filter((name) => /\.(m?js|md|html)$/.test(name)).map((name) => `${dir}/${name}`))
        .filter((path) => path !== 'src/qudt-catalog.js')];
    for (const path of sources) {
      let run = [];
      const check = () => {
        if (new Set(run.map(([, column]) => column)).size > 1) assert.fail(`${path}:${run[0][0]}: inline comments are not aligned`);
        run = [];
      };
      document(path).split('\n').forEach((line, index) => {
        const match = /^(\s*\S.*?\S)( +)(#|\/\/) (?!\d)/.exec(line);
        // A marker inside a double-quoted string, as Prolog's // in a case's text, starts no comment.
        const quoted = match && (match[1].replace(/\\./g, '').match(/"/g) ?? []).length % 2 === 1;
        if (match && !quoted && !/^\s*(#|\/\/)/.test(line) && !/:\/\/$/.test(match[1] + match[2] + match[3])) {
          run.push([index + 1, match[1].length + match[2].length]);
        } else check();
      });
      check();
    }
  },

  'the Dutch reference examples run'() {
    const [program, expected] = blocks('LE-SPEC.md', '### A.1 Een eerste document', 'text');
    const loaded = compileLe([[program, 'loopscore.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), expected);

    const [source] = blocks('LE-SPEC.md', '### A.7 RDF-gegevens', 'text');
    const [data] = blocks('LE-SPEC.md', '### A.7 RDF-gegevens', 'turtle');
    const rdf = loadInputs([[source, 'scores.le'], [data, 'scores.ttl']]);
    assert.equal(writeLe(run(rdf.program), rdf), '% vraag scores\nex:milan heeft loopscore 4.\n');

    const [assuming, assumed] = blocks('LE-SPEC.md', '### A.9 Bronnen, aannames en wijzigingen', 'text');
    const abductive = compileLe([[assuming, 'aannames.le']]);
    assert.equal(writeLe(run(abductive.program), abductive), assumed);

  },

  'the language reference tables give runnable syntax in all ten languages'() {
    const all = document('LE-SPEC.md').split('## 18. Languages\n')[1].split('## 19. Conformance\n')[0];
    const openers = [...all.matchAll(/^\| [^|]+ \| `([^`]+: prolog\.)` \|$/gm)].map(([, opener]) => opener);
    assert.deepEqual(openers.map(leLanguage), ['en', 'nl', ...Object.keys(leLanguages)]);
    // Each table of Sections 18.1 to 18.8 has a column for each of the first
    // seven languages, and a twin below it one for each of the other three.
    const tables = [...all.matchAll(/^\| [^|]+ \|(.+)\|\n\| ---.*\n((?:\|.*\|\n)*)/gm)]
      .map(([, headings, rows]) => ({ columns: headings.split('|').map((column) => column.trim()), rows: rows.split('\n') }));
    const groups = [['English', 'Nederlands', 'Português', 'Español', 'Français', 'Italiano', 'Deutsch'], ['Svenska', 'Dansk', 'Polski']];
    for (const { columns } of tables) {
      if (columns[0] !== 'Opening sentence') assert.ok(groups.some((group) => group.join() === columns.join()), columns.join());
    }
    assert.equal(tables.filter(({ columns }) => columns.join() === groups[0].join()).length,
      tables.filter(({ columns }) => columns.join() === groups[1].join()).length);
    for (const [languages, first] of [[groups[0], 0], [groups[1], 7]]) {
      const own = tables.filter(({ columns }) => columns.join() === languages.join());
      const spellings = (name, i) => {
        const line = own.flatMap(({ rows }) => rows).find((line) => line.startsWith(`| ${name} | `));
        return [...line.split('|')[i + 2].matchAll(/`([^`]+)`/g)].map(([, spelling]) => spelling);
      };
      for (const [i] of languages.entries()) {
        const opener = openers[first + i], code = leLanguage(opener);
        const [templates] = spellings('Templates', i);
        const [knowledge] = spellings('Knowledge base', i);
        const [query] = spellings('Query', i);
        const [introduce] = spellings('Introduce', i);
        const [reference] = spellings('Refer back', i);
        const [question] = spellings('Ask for a value', i);
        const [sum] = spellings('Sum example', i);
        const [delimiter] = spellings('Start the condition', i);
        const sumWords = sum.slice(0, -delimiter.length).trimEnd().split(' ');
        const result = sumWords.slice(0, 2).join(' '), item = sumWords.at(-1);
        for (const ifWord of spellings('If', i)) {
          const source = `${opener}
${templates}
    input *${introduce}*.
    accepted *${introduce}*.
    points *${introduce}*.
    total *${result}*.
${knowledge.replace('NAME', 'demo')}
    input Hypatie.
    points 2.
    points 3.
    accepted ${introduce} ${ifWord} input ${reference}.
    total ${result} ${ifWord} ${sum} points ${item}.
${query.replace('NAME', 'people')} accepted ${question}.
${query.replace('NAME', 'total')} total ${result}.`;
          const loaded = compileLe([[source, `${code}.le`]]);
          const output = writeLe(run(loaded.program), loaded);
          assert.ok(output.includes('accepted Hypatie.\n'), `${code}: ${output}`);
          assert.ok(output.includes('total 5.\n'), `${code}: ${output}`);
        }
      }
    }
    const [program, expected] = blocks('LE-SPEC.md', '### 18.1 Sections and sentences', 'text');
    const loaded = compileLe([[program, 'mortel.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), expected);
  },

  'the consumer withdrawal chapter changes the expected answer with its new fact'() {
    const [fact] = blocks(book, '### Test a change in the scenario', 'text');
    const example = document('examples/consumer-withdrawal-en.le');
    const changed = example.replace('scenario web shop is:\n', `scenario web shop is:\n    ${fact}`);
    const loaded = compileLe([[changed, 'consumer-withdrawal-en.le']]);
    const output = writeLe(run(loaded.program), loaded);
    assert.match(output, /% query withheld with scenario web shop\n% no answers\n% not as expected:/);
    assert.match(output, /\nthe withdrawal from the coffee machine order is valid\./);
  },

  'the Dutch case of the Logical English chapter quotes its rule and checked explanation'() {
    const demo = 'examples/mobility-dossiers-nl.le';
    const [rule, explanation] = blocks(book, '### A case in Dutch: mobiliteitsdossiers', 'text');
    assert.ok(document(demo).includes(rule));
    const explained = cli(['--explain', demo]);
    assert.equal(explained.code, 0, explained.stderr);
    assert.ok(explained.stdout.includes(explanation));
  },

  'the specification keeps implementation interfaces in the book'() {
    const spec = document('LS-SPEC.md');
    const headings = [...spec.matchAll(/^#{2,3} (.+)$/gm)].map((match) => match[1]);
    assert.ok(headings.includes('13. Conformance'));
    assert.ok(headings.includes('14. Security'));
    assert.ok(!headings.some((heading) => /Command.Line|JSON form|Unused clauses|Conformance test suite/.test(heading)));
    assert.doesNotMatch(spec, /`--[a-z]|halt code \d|50,000|8,388,608|2\^26|srl_execution|urn:eyemind:proof/);
    for (const heading of ['JSON check reports', 'Resource limits', 'Unused clauses']) {
      assert.match(document(book), new RegExp(`^### [\\d.]+ ${heading}$`, 'm'), heading);
    }
  },

  'the harness guide defines the conformance manifest and every setting the cases use'() {
    const section = document('ls-conformance/README.md').split('## Case format\n')[1].split(/\n## /)[0];
    const defined = new Set([...section.matchAll(/^\| `([a-z_]+)\(/gm)].map((match) => match[1]));
    assert.deepEqual([...defined].sort(),
      ['args', 'exit', 'file', 'spec', 'stderr', 'stdin', 'stdout', 'stdout_json', 'stdout_text']);
    for (const suite of ['ls-conformance', 'le-conformance', 'pl-conformance', 'dl-conformance', 'md-conformance', 'n3-conformance']) {
      const manifest = JSON.parse(document(`${suite}/manifest.json`));
      for (const entry of manifest) {
        assert.deepEqual(Object.keys(entry).sort(), ['file', 'spec', 'topic'], JSON.stringify(entry));
        assert.ok(Object.values(entry).every((value) => typeof value === 'string'), JSON.stringify(entry));
        // Settings stand at the start of a case's lines, indented by two spaces.
        for (const [, name] of document(`${suite}/${entry.file}`).matchAll(/^ {2}([a-z_]+)\(/gm)) {
          assert.ok(defined.has(name), `${entry.file}: ${name} is not a setting the harness guide defines`);
        }
      }
    }
    assert.throws(() => parseCases("conformance('x', [timeout(1)])"), /unknown setting timeout\/1/);
  },

  'the spec appendix output proof and report match the program'() {
    const [source, output, proof, report] = blocks('LS-SPEC.md', '## Appendix B. Example');
    const program = loadText(source);
    assert.equal(run(program).stdout, output);
    const result = run(program, { proof: true });
    assert.equal(result.proof, proof);
    assert.equal(checkReport(result.proofReport), report);
  },

  'the README links the book for each implementation interface'() {
    const readme = document('README.md');
    for (const heading of ['Command line', 'JavaScript library', 'Testing and releasing']) {
      const [, numbered] = new RegExp(`^## (\\d+\\. ${heading})$`, 'm').exec(document(book)) ?? [];
      assert.ok(numbered, heading);
      assert.ok(readme.includes(`https://eyereasoner.github.io/eyemind/BOOK#${slug(numbered)}`), heading);
    }
  },

  'each specification lists its headings in order and has valid internal links'() {
    for (const path of specifications) {
      const spec = document(path).replace(/^```[^\n]*\n[\s\S]*?^```$/gm, '');
      const headings = [...spec.matchAll(/^(#{2,6}) (.+)$/gm)].filter(([, , title]) => title !== 'Table of contents');
      const contents = spec.split('## Table of contents\n')[1].split(/\n---\n/)[0];
      const listed = [...contents.matchAll(/^( *)- \[(.+)\]\(#([^)]+)\)$/gm)];
      assert.deepEqual(
        listed.map(([, indent, title, anchor]) => [indent.length / 2 + 2, title, anchor]),
        headings.map(([, hashes, title]) => [hashes.length, title, slug(title)]), path,
      );
      const anchors = new Set([...spec.matchAll(/^#{1,6} (.+)$/gm)].map(([, title]) => slug(title)));
      // A link shown as code is an example of a link.
      for (const [, anchor] of spec.replace(/`[^`\n]+`/g, '').matchAll(/\]\(#([^)]+)\)/g)) assert.ok(anchors.has(anchor), `${path}: #${anchor} names no heading`);
    }

    // Prose outside headings, code blocks and code spans: a section or an
    // appendix it names is a link, written [Section 9.1](#...) or as
    // Sections [9.2](#...) and [9.4](#...).
    const prose = document('LS-SPEC.md').split(/\n---\n/).slice(1).join('\n')
      .replace(/^```[\s\S]*?^```$/gm, '').replace(/^#{1,6} .*$/gm, '')
      .replace(/``[\s\S]*?``|`[^`]*`/g, '').replace(/\[[^\]]*\]\(#[^)]+\)/g, '');
    assert.doesNotMatch(prose, /\bSections?\s+\d|\bAppendix [A-Z]\b/);
  },

  'the book proof and report are the socrates proof and report'() {
    const [proof, report] = blocks(book, '### What a proof holds');
    assert.equal(proof, document('test/programs/socrates-proof.js'));
    assert.equal(report, document('test/programs/socrates-check.js'));
  },

  'the book unused clauses are what --unused lists'() {
    const [source] = blocks(book, '### Checking the translation', 'json');
    const [listing] = blocks(book, '### Checking the translation', 'text');
    const result = cli(['--unused'], source);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(result.stdout, listing.split('\n').slice(1).join('\n'));
  },

  'the book stops at a contradiction, answers under an assumption and adds up stock as shown'() {
    const [constraint, step] = blocks(book, '### What must never happen');
    const program = loadText(constraint);
    const halted = run(program, { proof: true });
    assert.deepEqual([halted.answers, halted.haltCode], [["'false'"], 65]);
    assert.ok(halted.proof.includes(step));
    assert.equal(checkProof(program, halted.proof).valid, true);

    const [shop, answers] = blocks(book, '### Answers that rest on an assumption', 'text');
    const loaded = compileLe([[`the target language is: prolog.

the templates are:
    *an order* can be shipped,
    *an order* is in stock,
    *an order* is paid.

the knowledge base shop includes:

${shop}
query shipping is:
    which order can be shipped.
`, 'shop.le']]);
    assert.ok(writeLe(run(loaded.program), loaded).endsWith(answers));

    const [rules] = blocks(book, '### Rules in SPARQL syntax', 'text');
    const lines = (text) => text.split('\n').filter((line) => line && !line.startsWith('#'));
    assert.deepEqual(lines(rules), lines(document('examples/inventory-srl.srl')));
  },

  async 'the SPARQL RL rules of the paper lend Ada the film of the city network'() {
    const [rules] = blocks('PAPER.md', '### From questions to rules: SPARQL RL', 'text');
    const data = `@prefix : <https://example.org/> .
:ada :memberOf :library . :ben :memberOf :library ; :hasOverdue :loan .
:library :partOf :city . :city :partOf :nation . :film :heldBy :city .
`;
    const loaded = await loadInputs([[rules, 'library.srl'], [data, 'library.ttl']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(result.answers.filter((answer) => answer.includes('mayBorrow')).length, 1);
    assert.ok(result.answers.some((answer) => /ada'.*mayBorrow.*film/.test(answer)));
    assert.ok(result.answers.some((answer) => /ada'.*memberOf.*nation/.test(answer)));
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'the book derives conjunction templates with local variables'() {
    const [source] = blocks(book, '### Rules that make rules');
    const result = run(loadText(source), { proof: true });
    assert.deepEqual(result.answers, ["and(known('demo', 'a'), available('demo', 'a'))"]);
    assert.ok(result.proofReport.valid);
  },

  'the book inspects a rule and preserves its shared variable'() {
    const [source] = blocks(book, '### Rules that read rules');
    const result = run(loadText(source), { proof: true });
    assert.deepEqual(result.answers, ['test(a(A), c(A))']);
    assert.ok(result.proofReport.valid);
  },

  async 'the book library example runs with the documented results'() {
    const [source] = blocks(book, '## JavaScript library');
    const logged = [];
    const saved = console.log;
    console.log = (value) => logged.push(value);
    try {
      const module = `data:text/javascript,${encodeURIComponent(source.replace("from 'eyemind'", `from ${JSON.stringify(new URL('../src/index.js', import.meta.url).href)}`))}`;
      await import(module);
    } finally {
      console.log = saved;
    }
    assert.deepEqual(logged, [["mortal('socrates')"], [{ X: "'socrates'" }], true]);
  },

  'documented Prolog conformance counts match the manifest'() {
    const plCases = loadPlCases();
    const guide = document('pl-conformance/README.md');
    assert.match(guide, new RegExp(`\\b${plCases.length} black-box cases`));
    for (const { file } of JSON.parse(document('pl-conformance/manifest.json'))) {
      const count = plCases.filter(({ path }) => basename(path) === file).length;
      const row = guide.split('\n').find((line) => line.startsWith(`| [${file}]`));
      assert.equal(Number(row?.split('|')[3]), count, file);
    }
  },

  'the Datalog reference and book agree on the paths in the first program'() {
    assert.ok(JSON.parse(document('package.json')).files.includes('DL-SPEC.md'));
    for (const [file, section] of [[book, '### Datalog tables'], ['DL-SPEC.md', '## Appendix A. Example']]) {
      const [source] = blocks(file, section, 'datalog');
      const [expected] = blocks(file, section, 'text');
      const loaded = compileDl([[source, 'journeys.dl']]);
      assert.equal(writeDl(run(loaded.program), loaded), expected, file);
    }
  },

  'the published Prolog reference and the book run their first programs'() {
    assert.ok(JSON.parse(document('package.json')).files.includes('PL-SPEC.md'));
    for (const [file, section] of [[book, '### Requests and answers'], ['PL-SPEC.md', '## Appendix A. Example']]) {
      const [source] = blocks(file, section, 'prolog');
      const [expected] = blocks(file, section, 'text');
      const loaded = compilePl([[source, 'socrates.pl']]);
      const result = run(loaded.program, { proof: true });
      assert.equal(writePl(result, loaded), expected, file);
      assert.equal(checkProof(loadText(loaded.text), result.proof).valid, true, file);
    }
  },

  'the Logic Script chapter derives and checks the Socrates conclusion'() {
    assert.ok(JSON.parse(document('package.json')).files.includes('LS-SPEC.md'));
    const [data, source, expected] = blocks(book, '### The facts and the rule', 'json');
    const loaded = loadInputs([[source, 'socrates.jsonld'], [data, 'socrates.jsonld']]);
    const result = run(loaded.program, { proof: true });
    assert.deepEqual(JSON.parse(writeConclusions(loaded, result, { format: 'json-ld' })), JSON.parse(expected));
    assert.ok(checkProof(loaded.program, result.proof).valid);
  },

  'the Logic Markdown chapter runs its page, quotes a step of its proof and tests Alice at 18'() {
    const text = document(book), chapter = text.slice(text.search(/^## \d+\. Logic Markdown/m));
    const [fare, checks, fuse, step] = [...chapter.matchAll(/^```markdown\n([\s\S]*?)^```$/gm)].map(([, block]) => block);
    const loaded = compileMd([[fare, 'fare.md']]);
    const proof = proofToMd(loaded, run(loaded.program, { proof: true }).proof);
    assert.ok(proof.includes(`\n${step}\n`));
    assert.ok(checkProof(loaded.program, mdToProof(loaded, proof)).valid);
    assert.throws(() => checkProof(loaded.program, mdToProof(loaded, proof.replace('16 \\< 18', '16 \\< 21'))), /is not what the program gives/);
    const older = compileMd([[fare.replace('Alice, 16', 'Alice, 18'), 'fare.md']]);
    let message;
    assert.throws(() => run(older.program), (error) => { message = error.message; return true; });
    assert.ok(chapter.includes(`eyemind: ${message}\n`), message);
    // The check and its result are those of the pizza example.
    const pizza = document('examples/pizza-order-md.md'), [, result] = chapter.match(/^```text\n(- \[x\] order\([^]*?)^```$/m);
    assert.ok(checks.trim().split('\n').every((line) => pizza.includes(line + '\n')));
    assert.ok(document('examples/output/pizza-order-md.md').includes(result));
    // The fuse and what it says are those of the door example.
    assert.ok(document('examples/fuse-md.md').includes(fuse));
    const [, blown] = chapter.match(/^```text\n(The facts and rules contradict[^]*?)^```$/m);
    assert.equal(document('examples/output/fuse-md.md'), '## Answers\n\n' + blown);
    // The page's own check holds as quoted, and fails when the rule lets 18 pass.
    const [, own] = chapter.match(/^```text\n(- \[x\] discount\([^]*?)^```$/m), results = (page) => { const loaded = compileMd([[page, 'fare.md']]); return writeMd(run(loaded.program), loaded); };
    assert.ok(results(fare).includes(own));
    assert.match(results(fare.replace('Bob, 42', 'Bob, 18').replace('- ?age < 18', '- ?age <= 18').replace(/^## Expectations[^[]*(?:- .*\n)+/m, '')), /- \[ \] discount\(\?person\): fails for 1 of 2 answers/);
    // The book quotes what --test-checks says of the page.
    const [, tested] = chapter.match(/^```text\n(The page notices [^]*?)^```$/m);
    const { stdout } = runFiles(['--test-checks', 'fare.md'], new Map([['fare.md', fare]]));
    assert.equal(stdout, '# Test of the checks\n\n' + tested);
    // The online bookings add Carol, and the page uses all sections.
    const [, bookings] = chapter.match(/^```turtle\n([\s\S]*?)^```$/m);
    const answers = (inputs) => run(loadInputs(inputs).program).answers.join('\n');
    assert.doesNotMatch(answers([[fare, 'fare.md']]), /carol|Bob/);
    assert.match(answers([[fare, 'fare.md'], [bookings, 'bookings.ttl']]), /Alice[^]*#carol/);
    const [, carol] = chapter.match(/^```text\n(\[Carol\]: [^]*?)^```$/m), named = [[fare + carol, 'fare.md'], [bookings, 'bookings.ttl']];
    const inputs = loadInputs(named);
    assert.match(writeMd(run(inputs.program), inputs), /- discount\(\[Carol\]\)\n\n## Check results\n\n- \[x\] [^\n]+ holds for 2 answers[^\n]+\n\n\[Carol\]: https:\/\/example\.org\/travel#carol\n$/);
    assert.doesNotMatch(answers([[fare, 'fare.md'], [bookings, 'bookings.ttl']]), /dave|Bob/);
    assert.deepEqual(fare.match(/^## .*/gm), ['## Data', '## Facts', '## Rules', '## Questions', '## Checks', '## Expectations']);
  },

  'the contents link to the topics and every example has its deck and input language'() {
    const manifest = JSON.parse(document('examples/manifest.json'));
    const catalog = document('examples/README.md');
    const [, contents, ...sections] = catalog.split(/^## /m);
    const topics = sections.map((section) => section.trim().split('\n\n'));
    assert.ok(topics.length > 1);
    assert.equal(new Set(topics.map(([title]) => slug(title))).size, topics.length);
    assert.deepEqual(contents.trim().split('\n'), ['Contents', '',
      ...topics.map(([title]) => `- [${title}](#${slug(title)})`)]);
    // A translation family is listed once in its topic, by its original, and
    // the last section links each family's ten decks.
    const families = topics.pop();
    assert.equal(families[0], 'Logical English in ten languages');
    const rows = topics.flatMap(([, ...lists]) => lists.flatMap((list) => list.split('\n')));
    const versions = ['en', 'nl', ...Object.keys(leLanguages)];
    const own = { en: 'English', nl: 'Nederlands', pt: 'Português', es: 'Español', fr: 'Français', it: 'Italiano',
      de: 'Deutsch', sv: 'Svenska', da: 'Dansk', pl: 'Polski' };
    const deckUrl = (name) => `https://eyereasoner.github.io/eyemind/examples/deck/${name}`;
    const stems = [...new Set(manifest.filter((entry) => entry.translation_of).map((entry) => entry.translation_of.slice(0, -6)))];
    const familyRows = stems.map((stem) => {
      const title = document(`examples/deck/${stem}-en-le.md`).match(/^# (.+)$/m)[1].replace(/ in Logical English$/, '');
      return `- [${title}](${deckUrl(`${stem}-en-le`)}) — ${versions.slice(1).map((code) =>
        `[${own[code]}](${deckUrl(`${stem}-${code}-le`)})`).join(' · ')}`;
    });
    // Within a topic, the examples are sorted by title, ignoring case.
    const byTitle = (a, b) => (a.toLowerCase() < b.toLowerCase() ? -1 : a.toLowerCase() > b.toLowerCase() ? 1 : 0);
    const titleOf = (row) => row.match(/^- \[([^\]]+)\]/)?.[1];
    assert.deepEqual(families.slice(1).join('\n').split('\n'), familyRows.sort((a, b) => byTitle(titleOf(a), titleOf(b))));
    for (const [title, ...lists] of topics) {
      const titles = lists.flatMap((list) => list.split('\n')).map(titleOf).filter(Boolean);
      assert.deepEqual(titles, [...titles].sort(byTitle), `examples under ${title} are not sorted by title`);
    }
    for (const entry of manifest.filter((entry) => entry.translation_of)) {
      const deck = document(`examples/deck/${entry.name}.md`);
      for (const file of sourceFiles(entry)) assert.ok(deck.includes(`/examples/${file})`), file);
      assert.ok(deck.includes(`/playground/#example=${entry.name})`), entry.name);
    }
    const expected = manifest.filter((entry) => !entry.translation_of).map((entry) => {
      const files = sourceFiles(entry);
      const deck = document(`examples/deck/${entry.name}.md`);
      const title = deck.match(/^# (.+)$/m)[1];
      for (const file of files) assert.ok(deck.includes(`/examples/${file})`), file);
      assert.ok(deck.includes(`/playground/#example=${entry.name})`), entry.name);
      const languages = { le: 'Logical English', pl: 'Prolog', dl: 'Datalog', md: 'Logic Markdown', n3: 'Notation3', srl: 'SPARQL RL', jsonld: 'Logic Script', rq: 'SPARQL', ru: 'SPARQL Update' };
      // An RDF profile example may give a JSON-LD output contract; its input is RDF.
      const profile = ['owl2rl', 'skos', 'qudt', 'shacl', 'odrl'].some((flag) => entry[flag]);
      const native = files.find((file) => /\.(le|pl|dl|md|n3|srl|rq|ru)$/.test(file) || (!profile && /^[^/]+\.jsonld$/.test(file)));
      const code = native?.endsWith('.le') ? leLanguage(document(`examples/${native}`)) : null;
      const input = code === 'nl' ? 'Logisch Nederlands' : leLanguages[code]?.name ?? (native ? languages[native.split('.').at(-1)]
        : files.some((file) => /\.(ttl|trig|nt|nq)$/.test(file)) ? 'RDF' : 'Logic Script');
      // The row's input tag already names the language, so a title does not
      // repeat it, as "Socrates in Logical English" in its deck.
      const shown = title.replace(new RegExp(` in ${input}$`), '');
      return `- [${shown}](https://eyereasoner.github.io/eyemind/examples/deck/${entry.name}) (${input}) — ${entry.description}`;
    });
    assert.deepEqual(rows.sort(), expected.sort());
    const starter = catalog.match(/\[run Socrates in the Playground\]\(https:\/\/eyereasoner\.github\.io\/eyemind\/playground\/#example=([^)]+)\)/);
    assert.ok(manifest.some((entry) => entry.name === starter?.[1]));
    assert.ok(document('README.md').includes('[Examples](https://eyereasoner.github.io/eyemind/examples/)'));
  },
};
