import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fullLinks } from '../src/md-lines.js';
import { checkProof, compileMd, explainMd, loadText, mdToProof, proofToMd, readTerm, run, whyNotMd, write, writeMd } from '../src/index.js';
import { loadInputs } from '../src/formats.js';
import { failedChecks, hasRole } from '../src/md.js';
import { reportToMd } from '../src/md-proofs.js';
import { rdfValue, valueRules } from '../src/md-data.js';
import { mdDecimalRules } from '../src/md-decimal.js';
import { loadCases } from '../md-conformance/run.js';
import { exampleArgs, readManifest } from '../tools/corpus.js';
import { assert, caseInputs, cli } from './helpers.js';

const file = 'examples/discount-md.md';
const discount = readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const compile = (source) => compileMd([[source, 'fare.md']]);

export const tests = {
  'every successful Logic Markdown case has a standalone LS translation and a checked explanation'() {
    for (const item of loadCases().filter((item) => item.exit === 0)) {
      if (item.args.startsWith('--stream-messages')) continue;
      const { inputs, options } = caseInputs(item);
      if (hasRole(inputs)) continue; // it writes a document or a check, not answers
      const loaded = loadInputs(inputs, null, options);
      const result = run(loaded.program, { proof: true });
      assert.equal(writeMd(result, loaded), item.stdout, item.name);
      // Both end with the addresses of their own links.
      assert.ok(fullLinks(explainMd(loaded, result.proof)).startsWith(fullLinks(item.stdout)), item.name);
      assert.deepEqual(run(loadText(loaded.text)).answers, result.answers, item.name);
    }
  },

  'questions, answers, explanations and proof in one document are checked against the page'() {
    const folder = mkdtempSync(join(tmpdir(), 'eyemind-qa-'));
    const path = (name) => join(folder, name), save = (name, text) => { writeFileSync(path(name), text); return path(name); };
    const check = (value, ...args) => cli(['--check-proof', save('qa.jsonld', typeof value === 'string' ? value : JSON.stringify(value)), '--to', 'md', ...args]);
    try {
      const source = '# Who pays less?\n\n## Facts\n\n- passenger(Alice, 16)\n- passenger(Bob, 42)\n\n## Rules\n\n### discount(?person) if\n\n- passenger(?person, ?age)\n- ?age < 18\n\n' +
        '## Questions\n\nWho gets\na discount?\n\n- discount(?person)\n\nDoes Bob?\n\n- discount(Bob)\n\nAlice does.\n\n- discount(Alice)\n- passenger(Carol, ?age)\n';
      const page = save('fare.md', source), { code, stdout, stderr } = cli(['--qa', '--to', 'json-ld', page]);
      assert.equal(code, 0, stderr);
      const value = JSON.parse(stdout);
      assert.equal(value.name, 'Who pays less?');
      assert.equal(value.isBasedOn[0].name, 'fare.md');
      assert.deepEqual(value.mainEntity.map(({ name }) => name), ['Who gets a discount?', 'Does Bob?', undefined, undefined]);
      assert.deepEqual(value.mainEntity.map(({ acceptedAnswer }) => acceptedAnswer.map(({ text }) => text)), [['discount(Alice)'], ['No.'], ['Yes.'], ['No answers.']]);
      const [[alice], [bob]] = value.mainEntity.map(({ acceptedAnswer }) => acceptedAnswer.map(({ answerExplanation }) => answerExplanation));
      assert.equal(alice.text, '- discount(Alice) follows from passenger(Alice, 16) and 16 \\< 18 (fare.md, line 10).\n- passenger(Alice, 16) is a given fact.');
      assert.match(bob.text, /^- discount\(Bob\) does not follow from the rule \(fare\.md, line 10\): .*42 \\< 18 does not\.$/);
      assert.deepEqual(alice.isBasedOn, { '@id': value.hasPart['@id'] });
      assert.match(value.hasPart.text, /^# Proof in Logic Markdown\n/);
      // Another layout of the same JSON is the same document.
      assert.equal(check(value, page).code, 0);
      // Whatever else it says must come from the page and the proof.
      const forge = (change, message) => {
        const forged = structuredClone(value);
        change(forged);
        const result = check(forged, page);
        assert.equal(result.code, 2, message);
        assert.ok(result.stdout.includes('not valid') && result.stdout.replaceAll('\\', '').includes(message), result.stdout);
      };
      forge((it) => { it.mainEntity[0].acceptedAnswer[0].text = 'discount(Bob)'; }, 'mainEntity[0].acceptedAnswer[0].text differs');
      forge((it) => { it.mainEntity[1].acceptedAnswer[0].text = 'Yes.'; }, 'mainEntity[1].acceptedAnswer[0].text differs');
      forge((it) => { it.mainEntity[1].acceptedAnswer[0].answerExplanation.text += ' Or so.'; }, 'answerExplanation.text differs');
      forge((it) => { it.mainEntity[0].name = 'Who pays more?'; }, 'mainEntity[0].name differs');
      forge((it) => { it.mainEntity.pop(); }, 'mainEntity[3] differs');
      forge((it) => { it.mainEntity[0].acceptedAnswer.push(it.mainEntity[0].acceptedAnswer[0]); }, 'acceptedAnswer[1] differs');
      forge((it) => { it.author = 'Mallory'; }, 'author differs');
      forge((it) => { it['@context']['@vocab'] = 'https://example.org/'; }, '@context.@vocab differs');
      forge((it) => { it.isBasedOn[0].sha256 = '0'.repeat(64); }, 'about other inputs than these: isBasedOn[0].sha256 differs');
      forge((it) => { it.hasPart.text = it.hasPart.text.replaceAll('16', '17'); }, 'proof');
      forge((it) => { delete it.hasPart.text; }, 'hold no text of a proof');
      // The Logic Markdown document has the same content, and the same strict check.
      const text = cli(['--qa', page]).stdout;
      assert.equal(cli(['--qa', '--to', 'md', page]).stdout, text);
      assert.ok(text.startsWith('# Who pays less?\n\n## Questions and answers\n\n### Who gets a discount?\n\nQuestion: discount(?person)\n\n#### discount(Alice)\n\n[answerExplanation]\n\n' + alice.text + '\n\n### Does Bob?\n\nQuestion: discount(Bob)\n\n#### No.\n\n[answerExplanation]\n\n- discount(Bob) does not'), text);
      assert.ok(text.includes('\n### discount(Alice)\n\n#### Yes.\n'));
      assert.ok(text.endsWith('\n\n## Based on\n\n- fare.md, sha256 ' + value.isBasedOn[0].sha256 + '\n\n' + value.hasPart.text + '\n[answerExplanation]: https://schema.org/answerExplanation\n'), text);
      for (const same of [text, '\uFEFF' + text, text.replaceAll('\n', '\r\n')]) assert.equal(check(same, page).code, 0);
      for (const [from, to, message] of [
        ['#### discount(Alice)', '#### discount(Bob)', 'line 9 should be #### discount(Alice) and is #### discount(Bob)'],
        ['#### No.', '#### Yes.', 'should be #### No. and is #### Yes.'],
        ['[answerExplanation]: https://schema.org/', '[answerExplanation]: https://example.org/', 'are not what the page and the proof give'],
        ['### Does Bob?', '### Does Eve?', 'are not what the page and the proof give'],
        ['- passenger(Alice, 16) is a given fact.\n', '', 'are not what the page and the proof give'],
        ['## Based on', 'By the way.\n\n## Based on', 'are not what the page and the proof give'],
        ['sha256 ', 'sha256 0', 'are about other inputs than these'],
        ['?person = Alice', '?person = Bob', 'proof'],
        ['# Proof in Logic Markdown', '# Proof', 'hold no proof'],
      ]) {
        assert.ok(text.includes(from), from);
        const result = check(text.replace(from, to), page);
        assert.equal(result.code, 2, from);
        assert.ok(result.stdout.replaceAll('\\', '').includes(message), result.stdout);
      }
      assert.equal(check(text + 'And more.\n', page).code, 2);
      // A page can have the title of a proof, or none.
      for (const other of [source.replace('Who pays less?', 'Proof in Logic Markdown'), source.replace('# Who pays less?\n', '')]) {
        const titled = save('titled.md', other);
        assert.equal(check(cli(['--qa', titled]).stdout, titled).code, 0);
      }
      // A page with the same rules but another text is another input.
      assert.match(check(value, save('fare.md', source.replace('Alice does.', 'Alice did.'))).stdout, /isBasedOn.*sha256 differs/);
      // A contradiction leaves no answers, and a failed check still fails the run.
      const clash = cli(['--qa', 'examples/clash-md.md']);
      assert.deepEqual([clash.code, clash.stdout], [65, '']);
      assert.match(clash.stderr, /^eyemind: --qa: the facts and rules contradict each other, .*These cannot all be true/);
      const failing = cli(['--qa', save('fare.md', source + '\n## Checks\n\n### discount(?person) only if\n\n- passenger(?person, ?age)\n- ?age > 18\n')]);
      assert.equal(failing.code, 1);
      assert.match(failing.stderr, /failed check discount/);
      assert.match(cli(['--qa', 'test/programs/socrates.jsonld']).stderr, /--qa writes the questions and answers of Logic Markdown/);
      for (const option of ['--proof', '-c', '--explain', '--unused', '--program', '--all', '--test-checks', '--stream-messages', '--review-le', '--basic-encode']) assert.match(cli(['--qa', option, page]).stderr, /cannot be combined/, option);
      for (const options of [['--to', 'turtle'], ['--goal', 'a'], ['--why-not', 'a'], ['--check-proof', 'x']]) assert.match(cli(['--qa', ...options, page]).stderr, /cannot be combined/, options[0]);
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  },

  'questions and answers hold for cases, totals, links, RDF data and profiles'() {
    const folder = mkdtempSync(join(tmpdir(), 'eyemind-qa-'));
    try {
      for (const name of ['beetle-md', 'open-web-md', 'pizza-order-md', 'checked-badges-md']) {
        const entry = readManifest().find((item) => item.name === name), args = exampleArgs(entry), saved = join(folder, name + '.jsonld');
        let stdout;
        for (const format of ['md', 'json-ld']) {
          const written = cli(['--qa', '--to', format, ...args]);
          assert.equal(written.code, 0, written.stderr);
          writeFileSync(saved, stdout = written.stdout);
          const checked = cli(['--check-proof', saved, ...args]);
          assert.equal(checked.code, 0, name + checked.stdout);
        }
        // Links stay whole in JSON-LD, as no list of addresses follows a text.
        assert.doesNotMatch(JSON.parse(stdout).mainEntity.map((item) => JSON.stringify(item)).join(), /\n\[[^\]]+\]: http/, name);
      }
    } finally {
      rmSync(folder, { recursive: true, force: true });
    }
  },

  'pickup-md explains the missed bus and changes trains when the Express waits one minute'() {
    const source = readFileSync(new URL('../examples/pickup-md.md', import.meta.url), 'utf8');
    const explain = (text) => {
      const loaded = compile(text);
      return explainMd(loaded, run(loaded.program, { proof: true }).proof);
    };
    const original = explain(source);
    assert.ok(original.includes('- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)'));
    assert.ok(original.includes('- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)'));
    const delayed = source.replace('bus(Express, 1735,', 'bus(Express, 1736,');
    assert.throws(() => explain(delayed), /unmet expectation .*take\(1712/);
    const revised = explain(delayed.split('## Expectations')[0]);
    assert.ok(revised.includes('- take(1720, Express, 1736, 1736, 1750)'));
    assert.ok(!revised.includes('whyNot(1720, Express,'));
  },

  'refusals about cases say what to write instead'() {
    const car = '## Facts\n- car(beetle)\n## Rules\n### green(?c) or blue(?c) if\n- car(?c)\n';
    for (const [text, message] of [
      ['### r(?c) if\n- car(?c)\n- not green(?c)\n## Questions\n- r(?c)', 'a case decides green'],
      ['## Questions\n- green(?c)', 'ask certain green(?c) or open green(?c)'],
      ['### seen(?c) if\n- green(?c)\n### seen(?c) if\n- blue(?c)\n## Questions\n- seen(?c)', 'a case decides seen'],
      ['## Questions\n- open green(?c)\n## Expectations\n- [ ] green(beetle)', 'expect certain or open'],
      ['### r(?c) if\n- green(?c) or blue(?c)\n## Questions\n- certain r(?c)', 'or belongs in a rule head'],
      ['## Questions\n- certain green(?c) or blue(?c)', 'or belongs in a rule head'],
      ['## Questions\n- never green(?c)', 'ask certain never green(?c)'],
      ['### r(?c) if\n- car(?c)\n- open green(?c)\n## Questions\n- r(?c)', 'open asks a question'],
      ['### r(?c) if\n- car(?c)\n- never p(?d)\n### p(?c) if\n- car(?c)\n## Questions\n- certain r(?c)', '?d needs a positive body relation'],
      ['### owner(?c, ?x) or lost(?c) if\n- car(?c)\n- some ?x\n## Questions\n- certain lost(?c)', 'some cannot introduce a thing'],
      ['### green(?c) if\n- certain blue(?c)\n## Questions\n- certain green(?c)', 'cannot lead to green'],
      ['### r(beetle)\n## Questions\n- r(beetle)', 'a rule needs a positive relation'],
      ['### r(beetle) or\n## Questions\n- certain r(beetle)', 'expected a relation'],
    ]) assert.throws(() => compile(car + text), (error) => error.message.includes(message), text);
  },

  'an explanation of a certainty names the statements of every case'() {
    const path = 'examples/beetle-corners-md.md';
    const loaded = compileMd([[readFileSync(new URL('../' + path, import.meta.url), 'utf8'), path]]);
    const text = explainMd(loaded, run(loaded.program, { proof: true }).proof);
    assert.ok(text.includes('- certain new(beetle) in every case, given old(beetle) or new(beetle); rusty(beetle) if old(beetle); never rusty(beetle).'));
    assert.match(text, /^- old\(beetle\) or new\(beetle\) follows from car\(beetle\) \(examples\/beetle-corners-md\.md, line \d+\)\.$/m);
    assert.match(text, /^- open paint\\_test\(beetle\) in the case glossy\(beetle\), /m);
    assert.ok(text.includes('- never rusty(beetle) is a given fact.'));
    assert.ok(!text.includes('cases:'));
  },

  'a contradiction explains which statements leave no case'() {
    const loaded = compile('## Rules\n### p(a) or q(a)\n### never p(a)\n### never q(a)\n## Questions\n- certain p(a)\n');
    const { proof, haltCode } = run(loaded.program, { proof: true });
    assert.equal(haltCode, 65);
    assert.ok(checkProof(loaded.program, proof).valid);
    assert.match(explainMd(loaded, proof), /contradict each other[^]*- No case is left, given (?=.*never p\(a\))(?=.*never q\(a\)).*p\(a\) or q\(a\)/);
  },

  'Logic Markdown expectations apply to both the run and its saved proof'() {
    const loaded = compile(discount);
    const { proof } = run(loaded.program, { proof: true });
    for (const changed of [discount.replace('[x]', '[ ]'), discount.replace('[ ]', '[x]')]) {
      const other = compile(changed);
      assert.throws(() => run(other.program), /fare.md: line \d+: Logic Markdown: unmet expectation/);
      assert.equal(checkProof(other.program, proof).valid, false);
    }
    const forged = proof.replaceAll('Alice', 'David');
    assert.equal(checkProof(loaded.program, forged).valid, false);
    assert.throws(() => explainMd(loaded, forged), /invalid Logic Markdown proof/);
    const explanation = explainMd(loaded, proof);
    assert.match(explanation, /discount\(Alice\) follows from passenger\(Alice, 16, true\).*fare.md, line 19/);
    assert.match(explanation, /discount\(Carol\) follows from passenger\(Carol, 72, true\)/);
  },

  'test-checks lists the mistakes in rules that no check or expectation notices'() {
    const folder = mkdtempSync(join(tmpdir(), 'eyemind-md-'));
    const test = (text, ...args) => {
      writeFileSync(join(folder, 'page.md'), text);
      const { code, stdout, stderr } = cli(['--test-checks', join(folder, 'page.md'), ...args]);
      return { code, stderr, stdout, list: (title) => (stdout.split(`\n## ${title}\n\n`)[1] ?? '').split('\n\n')[0].trimEnd().split('\n') };
    };
    try {
      const page = ['## Facts', '', '- age(Al, 9)', '- age(Bo, 40)', '- closed(Mo)', '', '## Rules', '', '### young(?p) if', '', '- age(?p, ?a)', '- ?a < 18', '- not closed(?p)', '',
        '## Questions', '', '- young(?p)', ''];
      const checks = ['## Checks', '', '### young(?p) only if', '', '- age(?p, ?a)', '- 18 - ?a >= 1', ''], expected = ['## Expectations', '', '- [ ] young(Bo)', ''];
      // Without checks nothing is noticed, except what stops the run.
      const bare = test(page.join('\n'));
      assert.equal(bare.code, 0, bare.stderr);
      assert.deepEqual(bare.list('Not noticed'), ['- [ ] line 12: without `?a < 18`: adds young(Bo)', '- [ ] line 12: `?a > 18` instead of `?a < 18`: adds young(Bo) and loses young(Al)']);
      assert.deepEqual(bare.list('Noticed'), ['- [x] line 11: `age(?a, ?p)` instead of `age(?p, ?a)`: the run stops with an error']);
      assert.deepEqual(bare.list('No other answer'), ['- line 12: `?a <= 18` instead of `?a < 18`', '- line 13: without `not closed(?p)`']);
      // The line numbers stay, whatever ends a line, and a check comes before an expectation.
      const noticed = (...parts) => test([...page, ...parts].join('\r\n')).list('Noticed').filter((line) => line.includes('without'));
      assert.deepEqual(noticed(...expected), ['- [x] line 12: without `?a < 18`: by the expectation on line 21']);
      assert.deepEqual(noticed(...checks), ['- [x] line 12: without `?a < 18`: by the check on line 21']);
      assert.deepEqual(noticed(...expected, ...checks), ['- [x] line 12: without `?a < 18`: by the check on line 25']);
      // Calculations, whole rules, amounts in heads and contradictions.
      const sums = test('## Facts\n- n(4)\n- n(5)\n## Rules\n### half(?x) if\n- n(?n)\n- ?x = floor(?n / 2) + 1\n### half(?x) if\n- n(?n)\n- ?x = ?n * 10\n## Questions\n- half(?x)\n');
      for (const said of ['line 5: without the rule `half(?x)`: loses half(3)', 'line 7: `?x = ceiling(?n / 2) + 1` instead of `?x = floor(?n / 2) + 1`: adds half(4)',
        'line 7: `?x = floor(?n * 2) + 1`', 'line 7: `?x = floor(?n / 2) - 1`', 'line 10: `?x = ?n / 10`']) assert.ok(sums.stdout.includes('- [ ] ' + said), said + sums.stdout);
      const amounts = test('## Facts\n- part(a)\n## Rules\n### price(?p) <= 5 if\n- part(?p)\n### cheap(shed) if\n- price(a) <= 6\n## Questions\n- certain cheap(shed)\n');
      assert.ok(amounts.list('Not noticed').includes('- [ ] line 4: `price(?p) >= 5` instead of `price(?p) <= 5`: adds no to certain cheap(shed) and loses yes to certain cheap(shed)'), amounts.stdout);
      const denied = test('## Facts\n- red(a)\n- red(b)\n- blue(b)\n## Rules\n### car(?x) or bike(?x) if\n- red(?x)\n### never car(?x) if\n- blue(?x)\n### never bike(?x) if\n- red(?x)\n- not blue(?x)\n## Questions\n- certain car(?x)\n');
      assert.ok(denied.list('Noticed').includes('- [x] line 12: without `not blue(?x)`: the facts and rules contradict each other'), denied.stdout);
      // A rule never if notices a mistake as a check does.
      const fuse = test('## Facts\n- b(1)\n- b(2)\n- out(2)\n## Rules\n### in(?x) if\n- b(?x)\n- not out(?x)\n### never if\n- in(?x)\n- out(?x)\n## Questions\n- in(?x)\n');
      assert.ok(fuse.list('Noticed').includes('- [x] line 8: without `not out(?x)`: by the rule never if on line 9'), fuse.stdout);
      assert.ok(fuse.list('No other answer').includes('- line 9: without the rule `never if`'), fuse.stdout);
      // Text is quoted as it is, also with backticks, and a trial does not go on forever.
      const quoted = test('## Facts\n- a("`x`", 1)\n- a(y, 1)\n## Rules\n### b(?n) if\n- a("`x`", ?n)\n- a(?z, ?n)\n- ?n < 2\n## Questions\n- b(?n)\n');
      assert.ok(quoted.stdout.includes('line 6: without ``a("`x`", ?n)``'), quoted.stdout);
      const grows = test('## Facts\n- n(1)\n- n(2)\n- n(3)\n- n(4)\n- n(5)\n- n(6)\n- n(7)\n- n(8)\n- one(1)\n## Rules\n### t(?a, ?b, ?c, ?d) if\n- one(?a)\n- one(?b)\n- n(?a)\n- n(?b)\n- n(?c)\n- n(?d)\n- ?a + ?b + ?c + ?d > 0\n## Questions\n- t(1, 1, 1, 1)\n', '--max-inferences', '900');
      assert.ok(grows.list('Not finished').some((line) => line.startsWith('- line 13: without `one(?a)`')), grows.stdout + grows.stderr);
      assert.match(test(page.join('\n'), '--stats').stderr, /"trials":5\}/);
      // What it cannot test.
      const failing = test([...page, '## Checks', '### young(?p) only if', '- age(?p, 1)', ''].join('\n'));
      assert.deepEqual([failing.code, failing.stdout], [1, '']);
      assert.match(failing.stderr, /--test-checks: a check fails already; repair the page first: .*line 20: Logic Markdown: failed check young\(\?p\)/);
      const clash = cli(['--test-checks', new URL('../examples/clash-md.md', import.meta.url).pathname]);
      assert.match(clash.stderr, /repair the page first: These cannot all be true: comes\(Eli\) \(line 23\) and never comes\(Eli\) \(line 29\)\.$/m);
      assert.match(cli(['--test-checks', 'test/programs/socrates.jsonld']).stderr, /tests the checks of Logic Markdown/);
      for (const option of ['--proof', '-c', '--explain', '--unused', '--program', '--all', '--stream-messages', '--review-le']) assert.match(cli(['--test-checks', option, file]).stderr, /--test-checks .*cannot be combined/, option);
      assert.match(cli(['--test-checks', '--goal', 'a', file]).stderr, /cannot be combined/);
    } finally {
      rmSync(folder, { recursive: true });
    }
  },

  'the checks of the Logic Markdown examples notice every mistake tried that changes an answer'() {
    for (const { name, files, ...entry } of JSON.parse(readFileSync(new URL('../examples/manifest.json', import.meta.url), 'utf8'))) {
      // These four take most of the time, for the many cases or signatures they hold.
      if (!name.endsWith('-md') || entry.stream_messages || entry.halt_code || ['pigeonhole-md', 'beetle-conditional-md', 'signed-badges-md', 'complex-md'].includes(name)) continue;
      const profiles = ['owl2rl', 'skos', 'qudt', 'shacl', 'odrl'].filter((profile) => entry[profile]).map((profile) => '--' + profile);
      const { code, stdout, stderr } = cli(['--test-checks', ...profiles, ...(files ?? [name + '.md']).map((file) => 'examples/' + file)]);
      assert.equal(code, 0, name + stderr);
      assert.match(stdout, /The page notices (\d+) of \1 mistakes?/, name + ': ' + stdout);
    }
  },

  'a check of a Logic Markdown page is part of its answers, its proof and its explanation'() {
    const page = readFileSync(new URL('../examples/pizza-order-md.md', import.meta.url), 'utf8').split('## Expectations')[0];
    const right = compile(page), wrong = compile(page.replace('ceiling(', 'floor('));
    assert.match(writeMd(run(right.program), right), /- \[x\] order\(\?kind, \?pizzas\): holds for 2 answers, shares only slices and guest\n/);
    assert.deepEqual(failedChecks(run(right.program).answers, right), []);
    const { proof, answers } = run(wrong.program, { proof: true });
    assert.deepEqual(failedChecks(answers, wrong).map((text) => text.replace(/line \d+/, 'line N')),
      ['fare.md: line N: Logic Markdown: failed check order(?kind, ?pizzas)', 'fare.md: line N: Logic Markdown: failed check guest(?guest, ?slices, ?kind)']);
    assert.match(explainMd(wrong, proof), /## Why checks fail\n\n- order\(gluten-free, 0\) fails the check \(fare\.md, line \d+\): .*, but 0 \\\* 8 \\>= 4 does not\.\n/);
    // A proof cannot say that a failed check holds, leave its failure out, or keep it out of sight.
    assert.ok(checkProof(wrong.program, proof).valid);
    assert.equal(checkProof(wrong.program, proof.replaceAll('$fails:', '$holds:')).valid, false);
    assert.equal(checkProof(wrong.program, proof.replace(/^struct\('\$fails:0'.*\n/m, '')).valid, false);
    const written = proofToMd(wrong, proof);
    assert.match(written, /## Check results\n\n### order\(\?kind, \?pizzas\)\n\n- \[x\] order\(regular, \d\)\n- \[ \] order\(gluten-free, 0\)\n/);
    assert.ok(checkProof(wrong.program, mdToProof(wrong, written)).valid);
    const forged = written.replace('- [ ] order(gluten-free, 0)', '- [x] order(gluten-free, 0)');
    assert.equal(checkProof(wrong.program, mdToProof(wrong, forged)).valid, false);
  },

  'every Logic Markdown example has checks, and a mistake in its rules or facts makes one fail'() {
    const manifest = JSON.parse(readFileSync(new URL('../examples/manifest.json', import.meta.url), 'utf8'));
    for (const { name, files } of manifest.filter(({ name }) => name.endsWith('-md'))) {
      assert.match(readFileSync(new URL('../examples/' + files[0], import.meta.url), 'utf8'), /^## Checks\n[^]*?^### /m, name);
    }
    for (const [name, from, to] of [
      ['discount', '- ?age >= 65', '- ?age >= 40'], ['loan-limit', '- loan(Noor, sander)', '- loan(Zed, sander)'],
      ['complex', '- ?real = ?a * ?c - ?b * ?d', '- ?real = ?a * ?c + ?b * ?d'], ['first-swallow', '- ?first = min(', '- ?first = max('],
      ['pigeonhole', '- hole(west)\n', '- hole(west)\n- hole(attic)\n'], ['beetle', '### beautiful(?car) if\n\n- blue(?car)\n', ''],
    ]) {
      const page = readFileSync(new URL('../examples/' + name + '-md.md', import.meta.url), 'utf8').split('## Expectations')[0];
      assert.ok(page.includes(from), name);
      const changed = compile(page.replace(from, () => to));
      assert.ok(failedChecks(run(changed.program, { maxInferences: 1e8 }).answers, changed).length, name);
    }
  },

  'a rule never if ends the run with its conditions, in the answers, the explanation, the proof and its check'() {
    const page = (facts, rule = '- shut(?d)\n- state(?d, open)') => '## Facts\n- state(A, locked)\n' + facts + '## Rules\n### shut(?d) if\n- state(?d, locked)\n### never if\n' + rule + '\n## Questions\n- shut(?d)\n';
    const loaded = compile(page('- state(A, open)\n')), said = 'The rule never if on line 7 says that this cannot be: shut(A) and state(A, open).\n';
    const plain = run(loaded.program), { proof, haltCode, stdout } = run(loaded.program, { proof: true });
    assert.deepEqual([haltCode, plain.haltCode], [65, 65]);
    assert.ok(writeMd(plain, loaded).endsWith('has an answer.\n\n' + said), writeMd(plain, loaded));
    assert.ok(explainMd(loaded, proof).endsWith(said + '\n## Evidence\n\n- shut(A) follows from state(A, locked) (fare.md, line 5).\n- state(A, open) is a given fact.\n- state(A, locked) is a given fact.\n'));
    assert.ok(reportToMd(loaded, checkProof(loaded.program, proof)).includes(said));
    assert.ok(checkProof(loaded.program, mdToProof(loaded, proofToMd(loaded, proof))).valid);
    // A page that is in order cannot be said to contradict itself, nor the other way around.
    const sound = compile(page('- state(B, open)\n'));
    assert.equal(run(sound.program).haltCode, null);
    assert.equal(checkProof(sound.program, proof).valid, false);
    // A proof of a page with a fuse does not say that the page is consistent.
    assert.match(checkProof(sound.program, run(sound.program, { proof: true }).proof).note, /does not show whether/);
    assert.equal(checkProof(loaded.program, proof.replace("'open'", "'locked'")).valid, false);
    assert.ok(stdout.includes("'false'"));
    // Totals and calculations read as the page writes them.
    const total = compile(page('- state(B, locked)\n', '- 2 <= count(state(?d, locked))'));
    assert.match(writeMd(run(total.program), total), /cannot be: 2 = count\(state\(\?d, locked\)\) and 2 \\<= 2\.\n$/);
    // Of several pages, the file is named. The listing states the same program.
    const both = compileMd([[page('- state(A, open)\n'), 'one.md'], ['## Questions\n- shut(A)\n', 'two.md']]);
    assert.match(writeMd(run(both.program), both), /never if on line 7 of one\.md says/);
    assert.match(loaded.text, /^contradiction\(\[/m);
  },

  'a rule never if excludes the cases in which its conditions hold'() {
    const page = (rules) => compile('## Facts\n- car(beetle)\n## Rules\n### green(?c) or blue(?c) if\n- car(?c)\n### never if\n- green(?c)\n' + rules + '## Questions\n- certain blue(?c)\n');
    const excluded = page(''), none = page('### never if\n- blue(?c)\n');
    assert.match(writeMd(run(excluded.program, { proof: true }), excluded), /- certain blue\(beetle\)\n$/);
    const { proof, haltCode } = run(none.program, { proof: true });
    assert.equal(haltCode, 65);
    assert.ok(!explainMd(none, proof).includes('The rule never if'));
    assert.match(explainMd(none, proof), /No case is left, given /);
    // The answers, the explanation and the check report name the statements that clash.
    const clash = '\n\nThese cannot all be true: green(beetle) or blue(beetle) (line 4), never green(beetle) (line 6) and never blue(beetle) (line 8).\n';
    assert.ok(writeMd(run(none.program), none).endsWith(clash), writeMd(run(none.program), none));
    assert.ok(explainMd(none, proof).includes(clash) && reportToMd(none, checkProof(none.program, proof)).includes(clash));
    // A fact and a denial, of two pages, and one that two rules can state.
    const denied = '## Rules\n### never green(?c) if\n- car(?c)\n', facts = '## Facts\n- car(A)\n- green(A)\n## Questions\n- car(?c)\n';
    const pages = compileMd([[facts, 'one.md'], [denied, 'two.md']]), twice = compile(facts + denied + denied.split('## Rules\n')[1]);
    assert.match(writeMd(run(pages.program), pages), /be true: green\(A\) \(line 3 of one\.md\) and never green\(A\) \(line 2 of two\.md\)\.\n$/);
    assert.match(writeMd(run(twice.program), twice), /green\(A\) \(line 3\) and never green\(A\) \(line 7 or line 9\)\.\n$/);
    // A fact of RDF data has the name of its file.
    const linked = loadInputs([['## Data\n- wet(?c) is a [W](https://e.org/W)\n- green(?c) is a [G](https://e.org/G)\n## Rules\n### never green(?c) if\n- wet(?c)\n## Questions\n- wet(?c)\n', 'page.md'], ['<https://e.org/b> a <https://e.org/W>, <https://e.org/G> .', 'data.ttl']]);
    assert.match(writeMd(run(linked.program), linked), /be true: green\([^ ]*\) \(data\.ttl\) and never green\([^ ]*\) \(line 5\)\.\n$/);
    // The contradiction comes before an expectation that is not met, and its proof checks.
    const unmet = compile(facts + denied + '## Expectations\n- [ ] car(A)\n- [ ] certain green(A)\n'), halted = run(unmet.program, { proof: true });
    assert.equal(halted.haltCode, 65);
    assert.equal(checkProof(unmet.program, halted.proof).valid, true);
    // A comparison of amounts has a line only when one rule can state it.
    const sums = compile('## Facts\n- p(A)\n## Rules\n### x(?p) >= 9 if\n- p(?p)\n### x(?p) >= 1 if\n- p(?p)\n### x(?p) < 5 if\n- p(?p)\n## Questions\n- p(?p)\n');
    assert.match(writeMd(run(sums.program), sums), /be true: x\(A\) \\< 5 \(line 8\), x\(A\) \\>= 1 and x\(A\) \\>= 9\.\n$/);
    // Amounts are excluded in the same way.
    const amounts = compile('## Facts\n- parent(Ann)\n## Rules\n### income(?p) >= 5 if\n- parent(?p)\n### rich(?p) if\n- parent(?p)\n- income(?p) >= 20\n### never if\n- parent(?p)\n- income(?p) < 20\n## Questions\n- certain rich(?p)\n');
    assert.match(writeMd(run(amounts.program, { proof: true }), amounts), /- certain rich\(Ann\)\n$/);
  },

  'Logic Markdown says how to end the heading of a rule, a check and a fuse'() {
    const facts = '## Facts\n- p(A)\n', ask = '\n## Questions\n- p(?x)\n';
    for (const [text, message] of [
      ['## Rules\n### q(?x)\n- p(?x)', /line 4: .*conditions follow, so end the heading of this rule with if$/], ['## Rules\n### q(A) if', /line 4: .*list the conditions after if as bullets, or leave out if/],
      ['## Rules\n### q(?x) only if\n- p(?x)', /line 4: .*only if belongs under ## Checks/], ['## Rules\n### never\n- p(?x)', /line 4: .*write ### never if/],
      ['## Rules\n### never if\n- p(?x)\n- some ?y', /line 6: .*concludes nothing/], ['## Rules\n### q(?x) or r(?x) if\n- p(?x)\n### never if\n- q(?x)\n- certain r(?x)', /line 8: .*cannot have certain beside/],
      ['## Checks\n### p(?x)\n- p(?x)', /line 4: .*end its heading with only if, as in ### p\(\?x\) only if/], ['## Checks\n### p(?x) if\n- p(?x)', /line 4: .*only if/],
      ['## Checks\n### never if\n- p(?x)', /line 4: .*write ### never if under ## Rules/], ['## Expectations\n### never if', /line 4: .*write this rule under ## Rules/],
      ['## Expectations\n### q(?x) if', /line 4: .*write this rule under ## Rules/],
    ]) assert.throws(() => compile(facts + text + ask), message, text);
  },

  'Logic Markdown says how to write a check'() {
    const page = '## Facts\n- p(1)\n## Rules\n### a(?x) or b(?x) if\n- p(?x)\n## Questions\n- p(?x)\n## Checks\n';
    for (const [check, message] of [
      ['- p(1)', /give the relation to check in a ### heading/], ['### p(?x) only if', /line 9: .*a check needs a condition/],
      ['### open a(?x) only if\n- p(?x)', /a check is about a relation, or about certain/], ['### p(?x) only if\n- a(?x)', /line 10: .*a case decides a, so write certain a/],
      ['### p(?x) only if\n- never a(?x)', /write certain never a/], ['### p(?x) only if\n- not a(?x)', /write not certain a/],
      ['### p(?x) only if\n- some ?y', /a check cannot introduce a new thing/], ['### p(?x) only if\n- p(?x)\n- ?y > 1', /\?y needs a positive body relation/],
      ['### q(?x) only if\n- p(?x)', /unknown relation q/],
    ]) assert.throws(() => compile(page + check + '\n'), message, check);
    assert.throws(() => compile(page.replace('## Checks', '## Check')), /write the heading as ## Checks/);
  },

  'Logic Markdown keeps names out of arithmetic and compares large integers exactly'() {
    assert.throws(() => run(compile(discount.replace('16, ', 'pi, ')).program), /^EyemindError: fare\.md: line 19: Logic Markdown: arithmetic: \?age must be a number or a date$/);
    const source = discount.replace('72, ', '9007199254740993, ').replace('>= 65', '> 9007199254740992');
    const loaded = compile(source);
    assert.equal(writeMd(run(loaded.program, { proof: true }), loaded), '## Answers\n\n### discount(?person)\n\n- discount(Alice)\n- discount(Carol)\n\n## Check results\n\n- [x] discount(?person): holds for 2 answers, shares only passenger\n');
    assert.throws(() => compile(discount.replace('< 18', '< pi')), /requires numbers/);
  },

  'Logic Markdown says how to repair lines that only look like logic'() {
    for (const [source, message] of [
      [discount.replace('- ?age < 18', '1. ?age < 18'), /line 22: Logic Markdown: start a list item with - and not with a number/],
      [discount.replace('- ?age < 18', '-?age < 18'), /put a space after the - of a list item/],
      [discount.replace('- ?age < 18', '    - ?age < 18'), /an indented line is not read; remove the indentation/],
      [discount.replace('- ?age < 18', '- ?age <\n18'), /Logic Markdown/],
      [discount.replace('- ?age < 18', '- ?age < 18\nor so'), /write a list item on one line/],
      [discount.replace('## Expectations', '## Expectation'), /write the heading as ## Expectations/],
      [discount + '\n### never discount(Bob)\n', /write this rule under ## Rules, not under ## Expectations/],
      [discount.replace('## Questions', '#### never discount(Bob)\n\n## Questions'), /write this rule head as a ### heading/],
      [discount.replace('16, ', '016, '), /quote the code "016", or write the number without leading zeros/],
      [discount.replace('16, ', '2026-13-01, '), /there is no date 2026-13-01/],
      [discount.replace('- passenger(Alice, 16, true)', '| Alice | 16 | true |'), /line 12: Logic Markdown: write each fact as a list item, such as - passenger\(Alice, 16\), and not in a table/],
      [discount.replace('- passenger(Alice, 16, true)', '- [Human](Alice)'), /line 12: Logic Markdown: \[Human\] has one place here, .*write a class as in \[type\]\(Ann, \[Human\]\)/],
      [discount.replace('Alice, 16', '?who, 16'), /line 12: Logic Markdown: a fact or expectation must be ground/],
      [discount.replace('- passenger(Alice', '<!-- new --> - passenger(Alice'), /line 12: Logic Markdown: text after a comment is not read; put the comment on a line of its own/],
      [discount.replace('- passenger(Alice', '<!--\nnew --> - passenger(Alice'), /line 13: Logic Markdown: text after a comment is not read/],
      [discount.replace('## Facts', '<!-- new --> ## Facts'), /text after a comment is not read/],
      [discount.replace('true)', 'true) or late(Alice)'), /line 12: Logic Markdown: a fact is one relation/],
      [discount.replace('true)', 'true) = late(Alice)'), /line 12: Logic Markdown: a fact is one relation/],
      [discount.replace('passenger(Alice', 'not passenger(Alice'), /line 12: Logic Markdown: a fact is one relation/],
    ]) assert.throws(() => compile(source), message);
    // Several comments on a line hide nothing, and prose outside the sections is free.
    compile('<!-- a --> Welcome.\n\n<!-- b --> Questions\n\n' + discount.replace('- passenger(Alice', '<!-- a --> <!-- b -->\n- passenger(Alice'));
  },

  'Logic Markdown explains a comparison of dates and rejects a proof with another date'() {
    const loaded = compile(['## Facts', '- due(Water, 2026-12-01)', '- due(Gas, 2027-01-15)',
      '## Rules', '### late(?bill) if', '- due(?bill, ?day)', '- ?day < 2026-12-24', '## Questions', '- late(?bill)'].join('\n'));
    const { proof } = run(loaded.program, { proof: true });
    assert.match(explainMd(loaded, proof), /late\(Water\) follows from due\(Water, 2026-12-01\) and 2026-12-01 \\< 2026-12-24 \(fare\.md, line 5\)/);
    const forged = proof.replaceAll("struct('$date', 2026, 12, 1)", "struct('$date', 2026, 11, 1)");
    assert.notEqual(forged, proof);
    assert.equal(checkProof(loaded.program, forged).valid, false);
  },

  'Logic Markdown counts days as the calendar does, and its proofs check the count'() {
    const text = (day) => new Date(day * 864e5).toISOString().slice(0, 10), number = (date) => Date.parse(date) / 864e5;
    const [first, last] = [number('0001-01-01'), number('9999-12-31')], facts = [], expected = [];
    const add = (day, step) => {
      facts.push(`- d(${text(day)}, ${step})`);
      expected.push(`- r(${text(day)}, ${text(day + step)}, ${-step || 0})`);
    };
    for (const date of ['1900-02-28', '2000-02-28', '2000-02-29', '2024-02-28', '2023-12-31', '0004-02-29']) add(number(date), 1);
    for (let i = 0; i < 60; i++) add(Math.floor(first + 5000 + (last - first - 10000) * (i * 0.6180339 % 1)), (i * 7919) % 5000 - 2500);
    const loaded = compile(['## Facts', ...facts, '## Rules', '### r(?a, ?b, ?n) if', '- d(?a, ?k)', '- ?b = ?a + ?k', '- ?n = ?a - ?b', '## Questions', '- r(?a, ?b, ?n)'].join('\n'));
    const result = run(loaded.program, { proof: true });
    assert.deepEqual(writeMd(result, loaded).split('\n').filter((line) => line.startsWith('- ')).sort(), expected.sort());
    assert.ok(checkProof(loaded.program, result.proof).valid);
    const forged = result.proof.replaceAll("struct('$date', 1900, 3, 1)", "struct('$date', 1900, 2, 29)");
    assert.notEqual(forged, result.proof);
    assert.equal(checkProof(loaded.program, forged).valid, false);
  },

  'Logic Markdown says how to repair values and arithmetic it does not read'() {
    const rule = (condition) => discount.replace('- ?age < 18', '- ' + condition);
    for (const [source, message] of [
      [discount.replace('16, ', '1,5, '), /inconsistent arity for passenger/],
      [discount.replace('16, ', '1;5*, '), /expected text, a quoted string, a link, a number or \?variable, found 1;5\*/],
      [discount.replace('(Alice, 16', '(https://example.org/, 16'), /write a web address as <https:\/\/example\.org\/>/],
      [rule('?age % 2 = 1'), /found \?age % 2/],
      [rule('(?age + 1 < 9'), /expected a relation or comparison/],
      [rule('root(?age) < 5 + 1'), /expected text/],
      [rule('5 + root(?age) < 9'), /unknown function root; the functions are abs, sqrt/],
      [rule('log(?age) < 2'), /expected , in the calculation/],
      [rule('-2 ^ 2 < ?age'), /put a negative base of \^ in parentheses/],
      [rule('?age + 1e999 < 9'), /too large/],
      [rule('?age^2 < 9'), /put spaces around/],
      [rule('?age < 9+9'), /put spaces around/],
      [rule('?age + young < 18'), /arithmetic requires numbers, found young/],
      [rule('?age < ?limit'), /\?limit needs a positive body relation or an earlier calculation/],
    ]) assert.throws(() => compile(source), message);
    const recursive = '## Facts\n- n(1)\n## Rules\n### n(?y) if\n- n(?x)\n- ?y = ?x + 1\n## Questions\n- n(?x)';
    assert.throws(() => compile(recursive), /line 6: .*cannot depend on its own result through n/);
    // A recursive rule can still compare expressions, which adds no value.
    assert.ok(run(compile(recursive.replace('?y = ?x + 1', '?x + 1 > 1').replace('n(?y)', 'n(?x)')).program));
  },

  'Logic Markdown explains calculations and rejects a proof with another total'() {
    const loaded = compile(readFileSync(new URL('../examples/school-trip-md.md', import.meta.url), 'utf8'));
    const { proof } = run(loaded.program, { proof: true });
    assert.ok(explainMd(loaded, proof).includes('cost(Science museum, 492) follows from outing(Science museum, 240, 9) and group(28, 500) and 492 = 240 + 9 \\* 28'));
    assert.equal(checkProof(loaded.program, proof.replaceAll('492', '491')).valid, false);
  },

  'a reference in brackets means the same page as its link, and a wrong one names its line'() {
    const page = (cell, end = '') => `## Facts\n- age(${cell}, 16)\n\n## Rules\n### young(?x) if\n- age(?x, ?y)\n- ?y < 18\n## Questions\n- young(${cell})\n${end}`;
    const link = compile(page('[Ada](https://example.org/ada)')), reference = compile(page('[Ada]', '\n[ada]: https://example.org/ada\n'));
    assert.equal(reference.text, link.text);
    assert.ok(checkProof(link.program, run(reference.program, { proof: true }).proof).valid);
    assert.throws(() => compile(page('[Ada]')), /^EyemindError: fare\.md: line 2: Logic Markdown: give \[Ada\] an address on a line of its own after an empty line, as in \[Ada\]: https:\/\/example\.org\/name$/);
    assert.throws(() => compile(page('[Ada]', '[Ada]: https://example.org/ada\n')), /line 2: Logic Markdown: give \[Ada\]/);
    assert.throws(() => compile(page('[Ada]', '\n[Ada]: https://example.org/ada\n[ADA]: https://example.org/lovelace\n')), /line 12: Logic Markdown: \[ADA\] already has another address, on line 11/);
    // Text in quotes and the box of an expectation are no references.
    const boxed = compile(page('"[Ada]"', '## Expectations\n- [x] young("[Ada]")\n\n[x]: https://example.org/x\n'));
    assert.equal(run(boxed.program).answers.length, 1);
  },

  'Logic Markdown joins links of two authors by address and keeps their labels apart from data'() {
    const page = (rows) => ['## Facts', ...rows].join('\n');
    const first = page(['- likes([Ada_L](https://example.org/a_(b), Tea)']);
    assert.throws(() => compile(first + '\n## Questions\n- likes(?a, ?b)'), /expected text/);
    const inputs = [
      [page(['- likes([Ada_L](https://example.org/a_b?x=1,2), Tea)']), 'one.md'],
      [page(['- lives([Countess](https://example.org/a_b?x=1,2), "[x](https://example.org/)")']) +
        '\n## Rules\n### both(?who, ?what, ?where) if\n- likes(?who, ?what)\n- lives(?who, ?where)\n## Questions\n- both(?who, ?what, ?where)', 'two.md'],
    ];
    const loaded = compileMd(inputs);
    const answer = writeMd(run(loaded.program), loaded);
    assert.ok(answer.includes('- both([Ada\\_L], Tea, "\\[x\\](https://example.org/)")') && answer.endsWith('\n\n[Ada\\_L]: https://example.org/a_b?x=1,2\n'), answer);
  },

  'Logic Markdown writes a calculation back with the parentheses it needs and says where one is undefined'() {
    const page = (condition, value = 4) => ['## Facts', '- n(' + value + ')', '## Rules', '### r(?y) if', '- n(?x)',
      '- ?y = ' + condition, '## Questions', '- r(?y)'].join('\n');
    for (const [source, shown] of [
      ['(?x + 1) * 2 ^ 3 ^ 1', '40 = (4 + 1) \\* 2 ^ 3 ^ 1'],
      ['?x - (2 - 1) - 1', '2 = 4 - (2 - 1) - 1'],
      ['(2 ^ 3) ^ ?x / (1 * 2)', '2048 = (2 ^ 3) ^ 4 / (1 \\* 2)'],
      ['(-1) ^ ?x + ln(1)', '1.0e0 = (-1) ^ 4 + ln(1)'],
      ['(-0.5) ^ 2 * ?x + (?x - 1.5) / 2', '2.25 = (-0.5) ^ 2 \\* 4 + (4 - 1.5) / 2'],
      ['ceiling(log(?x, 2) / pi)', '1 = ceiling(log(4, 2) / pi)'],
    ]) {
      const loaded = compile(page(source));
      const text = explainMd(loaded, run(loaded.program, { proof: true }).proof);
      assert.ok(text.includes(' and ' + shown + ' ('), text);
    }
    assert.throws(() => run(compile(page('ln(?x)', 0)).program), /^EyemindError: fare\.md: line 4: Logic Markdown: arithmetic: log math domain error$/);
    assert.throws(() => compile(page('('.repeat(20000) + '?x' + ')'.repeat(20000))), /at most 100/);
  },

  'Logic Markdown calculates exactly with random decimals and its proofs check'() {
    // Fractions of BigInts decide what the results should be.
    let seed = 20261227;
    const random = (n) => (seed = (seed * 48271) % 2147483647) % n;
    const value = () => [BigInt(random(200001) - 100000), random(5)];
    const spell = ([c, s]) => {
      const digits = String(c < 0n ? -c : c).padStart(s + 1, '0');
      return (c < 0n ? '-' : '') + (s ? digits.slice(0, -s) + '.' + digits.slice(-s) : digits);
    };
    const shortest = (text) => text.includes('.') ? text.replace(/0+$/, '').replace(/\.$/, '') : text;
    const rows = Array.from({ length: 60 }, () => [value(), value()]);
    const page = ['## Facts', ...rows.map(([a, b], k) => '- n(' + [k, spell(a), spell(b)].join(', ') + ')'),
      '## Rules', '### r(?k, ?s, ?d, ?p, ?f) if', '- n(?k, ?a, ?b)', '- ?s = ?a + ?b', '- ?d = ?a - ?b', '- ?p = ?a * ?b', '- ?f = floor(?a)',
      '### less(?k) if', '- n(?k, ?a, ?b)', '- ?a < ?b', '## Questions', '- r(?k, ?s, ?d, ?p, ?f)', '- less(?k)'].join('\n');
    const loaded = compile(page), result = run(loaded.program, { proof: true }), text = writeMd(result, loaded);
    const zero = (t) => /^-?0*$/.test(t) ? '0' : t;
    const [expected, less] = [[], []];
    for (const [k, [[a, s], [b, t]]] of rows.entries()) {
      const x = a * 10n ** BigInt(4 - s), y = b * 10n ** BigInt(4 - t);
      const show = (c, scale) => zero(shortest(spell([c, scale])));
      const unit = 10n ** BigInt(s), floor = a / unit - (a < 0n && a % unit ? 1n : 0n);
      expected.push('- r(' + [k, show(x + y, 4), show(x - y, 4), show(a * b, s + t), floor].join(', ') + ')');
      if (x < y) less.push('- less(' + k + ')');
    }
    assert.deepEqual(text.split('\n').filter((line) => line.startsWith('- ')), [...expected, ...less]);
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    const [, sum] = /^- r\(0, (\S+), /.exec(expected[0]);
    const other = compile(page.replace(spell(rows[0][0]), '123456.5'));
    assert.equal(checkProof(other.program, result.proof).valid, false, sum);
  },

  'Logic Markdown rejects a proof with another decimal total'() {
    const loaded = compile(['## Facts', '- n(0.1)', '## Rules', '### r(?y) if', '- n(?x)', '- ?y = ?x + 0.2', '## Questions', '- r(?y)'].join('\n'));
    const proof = run(loaded.program, { proof: true }).proof;
    assert.equal(checkProof(loaded.program, proof).valid, true);
    assert.ok(proof.includes('decimal(3, 1)'));
    assert.equal(checkProof(loaded.program, proof.replaceAll('decimal(3, 1)', 'decimal(31, 2)')).valid, false);
  },

  'Logic Markdown explains introduced things under one number and rejects a proof that swaps them'() {
    const loaded = compile(readFileSync(new URL('../examples/existential-rules-md.md', import.meta.url), 'utf8'));
    const { proof } = run(loaded.program, { proof: true });
    const text = explainMd(loaded, proof);
    assert.ok(text.includes('- attends(Dora, *meeting 1*)'));
    assert.ok(text.includes('attends(Dora, *meeting 1*) follows from meeting(Ann, Dora, *meeting 1*)'));
    // Give Bob the parent that was introduced for Ann.
    const forged = proof.replace(/(skolem\(\d+, 'V1', \[)'Bob'/g, "$1'Ann'");
    assert.notEqual(forged, proof);
    assert.equal(checkProof(loaded.program, forged).valid, false);
  },

  'Logic Markdown says why it refuses an introduced thing'() {
    const rule = (...conditions) => ['## Facts', '- person(Ann)', '## Rules', '### has(?p, ?q) if',
      ...conditions.map((text) => '- ' + text), '## Questions', '- has(?p, ?q)'].join('\n');
    assert.throws(() => compile(rule('person(?p)')), /\?q needs a positive body relation, a calculation or some \?q/);
    assert.throws(() => compile(rule('person(?p)', 'some ?q', 'some ?q')), /line 7: .*already introduced by some/);
    assert.throws(() => compile(rule('person(?p)', 'person(?q)', 'some ?q')), /no other condition can use \?q/);
    assert.throws(() => compile(rule('person(?p)', 'some ?q', 'some ?r')), /some \?r needs \?r in the rule head/);
    assert.throws(() => compile(rule('person(?p)', 'has(?p, ?r)', 'some ?q')), /a new thing cannot depend on its own result through has/);
  },

  'Logic Markdown quotes data, preserves question order and never executes fenced text'() {
    const source = [
      '```js', 'throw Error("unreachable")', '## Questions', '- hidden(?x)', '```',
      '## Facts', '- eq("a|b", "<tag>")',
      '## Questions', '- eq(?x, ?y)', '- eq("a|b", ?answer)', '- eq(?same, ?same)',
    ].join('\r\n');
    const loaded = compile(source);
    const answer = writeMd(run(loaded.program, { proof: true }), loaded);
    assert.ok(answer.includes('- eq("a\\|b", "\\<tag\\>")'));
    assert.ok(answer.includes('### eq("a\\|b", ?answer)\n\n- eq("a\\|b", "\\<tag\\>")'));
    assert.ok(answer.endsWith('### eq(?same, ?same)\n\nNo answers.\n'));
  },

  'Logic Markdown distinguishes given edges from the steps of a recursive relation'() {
    const loaded = compile([
      '## Facts', '- edge(A, B)', '- edge(B, A)',
      '## Rules', '### edge(?a, ?c) if', '- edge(?a, ?b)', '- edge(?b, ?c)',
      '## Questions', '- edge(?x, ?y)', '- edge(A, ?p)', '## Expectations', '- [x] edge(A, A)',
    ].join('\n'));
    const result = run(loaded.program, { proof: true });
    const text = explainMd(loaded, result.proof);
    assert.ok(text.includes('edge(A, A) follows from edge(A, B) and edge(B, A)'));
    assert.ok(text.includes('edge(A, B) is a given fact.'));
    assert.ok(text.includes('- edge(A, A)\n- edge(A, B)\n- edge(B, A)\n- edge(B, B)'));
  },

  'Logic Markdown runs from the command line and refuses unrelated input and output modes'() {
    const proof = cli(['--proof', file]);
    assert.equal(proof.code, 0, proof.stderr);
    assert.equal(cli(['--check-proof', '-', file], proof.stdout).code, 0);
    assert.equal(cli(['--to', 'md', file]).stdout, cli([file]).stdout);
    assert.match(cli(['--to', 'md', 'examples/socrates-dl.dl']).stderr, /Logic Markdown run/);
    assert.match(cli(['--goal', "'true'", file]).stderr, /would replace/);
    assert.throws(() => loadInputs([[discount, file], ['', 'other.ttl']]), /^EyemindError: other\.ttl: .*## Data/);
    assert.throws(() => loadInputs([[discount, file], ['', 'other.n3']]), /takes \.md files, and RDF data/);
    assert.throws(() => loadInputs([[discount, file]], null, { shacl: true }), /--shacl reasons over RDF data; give an RDF input/);
    assert.throws(() => loadInputs([[discount, file]], null, { shacl: true, shaclOut: [['', 'out.ttl']] }), /without other input formats, --shacl-in or --shacl-out/);
    const json = cli(['--program', '--to', 'ls-jsonld', file]);
    const translated = loadInputs([[json.stdout, 'translated.jsonld']]);
    assert.deepEqual(run(translated.program).answers, run(compile(discount).program).answers);
  },

  'published loans join the tables of a page, whose explanation names the data and whose proof is about these data'() {
    const page = 'examples/library-loans-md.md', data = 'examples/data/library-loans-md.ttl';
    const [text, turtle] = [page, data].map((path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
    const explained = cli(['--explain', page, data]).stdout;
    assert.match(explained, /price\(<https:\/\/example\.org\/library#emma>, 12\.95\) is given in library-loans-md\.ttl\./);
    assert.match(explained, /fee\(2\.5\) is a given fact\./);
    const proof = cli(['--proof', '--to', 'md', page, data]);
    assert.equal(cli(['--check-proof', '-', page, data], proof.stdout).code, 0);
    assert.equal(cli(['--check-proof', '-', page, data], proof.stdout.replaceAll('12.95', '11.95')).code, 2);
    const prove = (source) => loadInputs([[text, page], [source, data]]);
    const loaded = prove(turtle), ls = run(loaded.program, { proof: true }).proof;
    assert.ok(checkProof(loaded.program, ls).valid);
    // Another price, or a return of the overdue loan, makes it another program.
    assert.ok(!checkProof(prove(turtle.replace('12.95', '13.95')).program, ls).valid);
    assert.ok(!checkProof(prove(turtle + 'lib:loan1 lib:returnedOn "2026-11-27"^^xsd:date .').program, ls).valid);
  },

  'a Logic Markdown page says how to read a replayed log it has no place for'() {
    const args = ['examples/badge-requests-md.md', 'examples/data/badge-requests-md.jelly'];
    assert.match(cli(args).stderr, /badge-requests-md\.jelly: no relation can read this replayed RDF Message Log; .*--stream-messages/);
    assert.match(cli(['--stream-messages', '--proof', ...args]).stderr, /replay the whole log/);
  },

  'a page reads what the RDF profiles entail and report, in a proof that covers their rules'() {
    const root = (path) => readFileSync(new URL('../examples/' + path, import.meta.url), 'utf8');
    const items = (...lines) => '## Data\n' + lines.map((line) => '- ' + line + '\n').join('') + '## Questions\n' + lines.map((line) => '- ' + line.split(' is ')[0] + '\n').join('');
    const cases = [
      [{ owl2rl: true }, 'people-owl2rl.ttl', items('person(?x) is a <https://example.org/people#Person>', 'knows(?a, ?b) is <https://example.org/people#knows>'), /person[^]*#Alice>[^]*#Bob>[^]*knows[^]*#Alice>, <[^>]*#Bob>/],
      [{ skos: true }, 'thesaurus-skos.ttl', items('under(?a, ?b) is <http://www.w3.org/2004/02/skos/core#broaderTransitive>'), /#cycling>, <[^>]*#travel>/],
      [{ qudt: true }, 'quantities-qudt.ttl', items('value(?q, ?n) is <http://qudt.org/schema/qudt/numericValue>'), /blank node \d+\*, 10\.0e0/],
      [{ shacl: true }, 'people-shacl.ttl', items('conforms(?r, ?b) is <http://www.w3.org/ns/shacl#conforms>', 'about(?r, ?who) is <http://www.w3.org/ns/shacl#focusNode>'), /, false\)[^]*#Bob>/],
      [{ odrl: true }, 'unclear-purpose-odrl.ttl', items('decision(?q, ?d) is <https://eyereasoner.github.io/eyemind/odrl#decision>'), /#survey>, <[^>]*#Undetermined>/],
      [{ owl2rl: true, skos: true, shacl: true }, 'thesaurus-skos.ttl', items('conforms(?r, ?b) is <http://www.w3.org/ns/shacl#conforms>', 'under(?a, ?b) is <http://www.w3.org/2004/02/skos/core#broaderTransitive>'), /, true\)[^]*#cycling>, <[^>]*#travel>/],
      [{ odrl: true, skos: true }, 'unclear-purpose-odrl.ttl', items('decision(?q, ?d) is <https://eyereasoner.github.io/eyemind/odrl#decision>'), /#survey>, <[^>]*#Undetermined>/],
    ];
    for (const [options, data, page, expected] of cases) {
      const load = (source) => loadInputs([[page, 'page.md'], [source, data]], null, options);
      const loaded = load(root(data)), result = run(loaded.program, { proof: true, maxInferences: 100_000_000 });
      const name = JSON.stringify(options);
      assert.match(writeMd(result, loaded), expected, name);
      assert.ok(checkProof(loaded.program, result.proof).valid, name);
      assert.ok(checkProof(loaded.program, mdToProof(loaded, proofToMd(loaded, result.proof))).valid, name);
      const explained = explainMd(loaded, result.proof);
      assert.match(explained, new RegExp('is given in ' + data.replace('.', '\\.') + '|is a result of --'), name);
      assert.doesNotMatch(explained, /ent_|md:|literal\(/, name);
      // The proof is about these data and these profiles.
      assert.ok(!checkProof(loadInputs([[page, 'page.md'], [root(data), data]]).program, result.proof).valid, name);
    }
  },

  'a value that a profile makes agrees with the value of the same term in the data'() {
    const XSD = 'http://www.w3.org/2001/XMLSchema#';
    const literals = [['1', 'integer'], ['01', 'integer'], ['+5', 'int'], [' 7 ', 'long'], ['1.5', 'integer'], ['abc', 'integer'], ['1.50', 'decimal'], ['2.0', 'decimal'], ['-0.0', 'decimal'],
      ['.5', 'decimal'], ['x', 'decimal'], ['1e3', 'double'], ['1E-7', 'float'], ['-0', 'double'], ['INF', 'double'], ['NaN', 'double'], ['1e999', 'double'], ['0x10', 'double'], ['', 'double'],
      ['true', 'boolean'], [' 1 ', 'boolean'], ['0', 'boolean'], ['yes', 'boolean'], ['2026-01-31', 'date'], ['2026-04-31', 'date'], ['2024-02-29', 'date'], ['1900-02-29', 'date'], ['2000-02-29', 'date'],
      ['2026-08-31', 'date'], ['2026-13-01', 'date'], ['0000-01-01', 'date'], ['2026-01-02Z', 'date'], ['text', 'string']]
      .map(([text, type]) => `literal(${write(text)}, datatype('${XSD}${type}'))`).concat("literal('chat', lang('fr'))");
    const text = [mdDecimalRules(), valueRules([]).rules, ...literals.map((literal) => `implies(struct('md:value', ${literal}, V), value(${literal}, V))`), 'query(value(L, V))'].join('\n');
    const answers = new Set(run(loadText(text)).answers);
    assert.deepEqual([...answers].sort(), literals.map((literal) => `value(${literal}, ${write(rdfValue(readTerm(literal)))})`).sort());
  },

  'a contradiction of OWL 2 RL leaves the questions of a page unanswered'() {
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-md-'));
    try {
      const page = join(directory, 'p.md'), data = join(directory, 'd.ttl');
      writeFileSync(page, '## Data\n- person(?x) is a <https://e.org/Person>\n## Questions\n- person(?x)\n');
      writeFileSync(data, '@prefix : <https://e.org/> . @prefix owl: <http://www.w3.org/2002/07/owl#> .\n:Person owl:disjointWith :Robot . :r a :Person, :Robot .\n');
      const result = cli(['--owl2rl', page, data]);
      assert.equal(result.code, 65);
      assert.match(result.stdout, /contradict each other/);
      assert.match(cli(['--explain', '--owl2rl', page, data]).stdout, /--owl2rl finds a contradiction in .*disjointWith/);
      assert.equal(cli([page, data]).code, 0);
    } finally {
      rmSync(directory, { recursive: true });
    }
  },

  'why not names the first condition that fails in each rule, and the facts that come closest'() {
    const page = '## Facts\n- person(Bob)\n- person(Eve)\n- age(Bob, 40)\n- age(Eve, 12)\n- suspended(Eve)\n- fine(Eve, 2)\n- fine(Eve, 3)\n- student(Carol)\n' +
      '## Rules\n### discount(?p) if\n- person(?p)\n- age(?p, ?years)\n- ?years < 18\n- not blocked(?p)\n### blocked(?p) if\n- suspended(?p)\n' +
      '### owes(?p, ?sum) if\n- person(?p)\n- ?sum = sum(?f for fine(?p, ?f))\n### boss(?p, ?b) if\n- person(?p)\n- some ?b\n### either(?p) or other(?p) if\n- student(?p)\n' +
      '### loop(?p) if\n- loop(?p)\n### listed(?p) if\n- person(?p)\n- student(?p)\n## Questions\n- discount(?p)\n- owes(Bob, ?sum)\n';
    const why = (goal) => whyNotMd(compileMd([[page, 'p.md']], [], null, goal)).stdout;
    for (const [goal, ...reasons] of [
      ['discount(Bob)', 'person(Bob) and age(Bob, 40) hold, but 40 \\< 18 does not.'],
      ['discount(Eve)', '12 \\< 18 hold, but the rule asks for not blocked(Eve), and blocked(Eve) holds.', '- blocked(Eve) follows from suspended(Eve) (p.md, line 16).'],
      ['owes(Eve, 6)', 'person(Eve) holds, but sum(?f for fine(Eve, ?f)) is 5 and not 6.'],
      ['boss(Bob, Eve)', 'person(Bob) holds, but the rule concludes it about a new thing without a name.'],
      ['listed(Bob)', 'person(Bob) holds, but student(Bob) does not.', '- No fact matches student(Bob). The only fact is student(Carol).'],
      ['certain either(Carol)', '- certain either(Carol) fails, because either(Carol) does not hold in the case other(Carol), never either(Carol).'],
      ['certain either(Bob)', 'because no case has either(Bob)', 'line 24): student(Bob) does not hold.'],
      ['loop(Bob)', 'loop(Bob) does not hold.'],
      ['owes(Eve, ?sum)', 'It holds: owes(Eve, 5).'],
    ]) for (const reason of reasons) assert.ok(why(goal).includes(reason), goal + '\n' + why(goal));
    // A page that contradicts itself answers with what clashes.
    const clash = '## Facts\n- a(x)\n- b(x)\n## Rules\n### never b(?x) if\n- a(?x)\n## Questions\n- a(?x)\n', fuse = clash.replace('never b(?x) if', 'never if\n- b(?x)');
    assert.match(whyNotMd(compileMd([[clash, 'p.md']], [], null, 'a(x)')).stdout, /has an answer\.\n\nThese cannot all be true: b\(x\) \(line 3\) and never b\(x\) \(line 5\)\.\n$/);
    assert.match(whyNotMd(compileMd([[fuse, 'p.md']], [], null, 'a(x)')).stdout, /\n\nThe rule never if on line 5 says that this cannot be: /);
    assert.throws(() => why('nobody(Bob)'), /^EyemindError: --why-not: unknown relation nobody$/);
    assert.throws(() => why('either(Bob)'), /--why-not: a case decides either, so ask certain/);
    const loaded = compile(page), explained = explainMd(loaded, run(loaded.program, { proof: true }).proof);
    assert.match(explained, /## Evidence[^]*owes\(Bob, 0\) follows[^]*## Why not[^]*discount\(Eve\) does not follow/);
    assert.doesNotMatch(explained.split('## Why not')[1], /owes/);
  },

  'a goal for why not uses the names of its page'() {
    const page = '## Facts\n- knows([Ada], [Bo])\n## Questions\n- knows(?x, ?y)\n\n[Ada]: https://e.org/ada\n[Bo]: https://e.org/bo\n';
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-md-'));
    try {
      const file = join(directory, 'p.md');
      writeFileSync(file, page);
      assert.match(cli(['--why-not', 'knows([Bo], [Ada])', file]).stdout, /No fact matches knows\(\[Bo\], \[Ada\]\)\. The only fact is knows\(\[Ada\], \[Bo\]\)/);
      assert.match(cli(['--why-not', 'knows([Bob], ?x)', file]).stderr, /--why-not: give \[Bob\] an address/);
      assert.match(cli(['--goal', 'knows(?x, ?y)', file]).stderr, /--goal would replace/);
    } finally {
      rmSync(directory, { recursive: true });
    }
  },

  'a forged count or sum does not check, and an explanation names the facts'() {
    const page = '## Facts\n- m(Ann)\n- m(Bob)\n- loan(Ann, saw, 0.10)\n- loan(Ann, drill, 0.20)\n## Rules\n### r(?p, ?n, ?s) if\n- m(?p)\n- ?n = count(loan(?p, ?t, ?c))\n- ?s = sum(?c for loan(?p, ?t, ?c))\n## Questions\n- r(?p, ?n, ?s)\n';
    const loaded = compile(page), { proof } = run(loaded.program, { proof: true });
    assert.equal(checkProof(loaded.program, proof).valid, true);
    for (const [from, to] of [["'Ann', 2, decimal(3, 1)", "'Ann', 1, decimal(3, 1)"], ["'Ann', 2, decimal(3, 1)", "'Ann', 2, decimal(4, 1)"], ["'Bob', 0, 0", "'Bob', 1, 0"], ["['drill', decimal(2, 1)], ", '']]) {
      const forged = proof.replaceAll(from, to);
      assert.notEqual(forged, proof, from);
      assert.equal(checkProof(loaded.program, forged).valid, false, to);
    }
    const explained = explainMd(loaded, proof);
    assert.match(explained, /2 = count\(loan\(Ann, \?t, \?c\)\) and 0\.3 = sum\(\?c for loan\(Ann, \?t, \?c\)\)/);
    assert.match(explained, /loan\(Ann, saw, 0\.1\) is a given fact/);
  },

  'a total asked again for every match keeps its proof small'() {
    const page = '## Facts\n' + Array.from({ length: 120 }, (_, i) => `- pay(p${i % 3}, x${i}, ${i}.25)\n`).join('') + '## Rules\n### r(?p, ?s) if\n- pay(?p, ?x, ?v)\n- ?s = sum(?w for pay(?p, ?y, ?w))\n## Questions\n- r(?p, ?s)\n';
    const { answers, proof } = run(compile(page).program, { proof: true });
    assert.equal(answers.length, 3);
    assert.ok(proof.length < 400_000, String(proof.length));
  },

  'streamed messages reach a page or a query through the RDF profiles'() {
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-md-'));
    try {
      const at = (name, text) => (writeFileSync(join(directory, name), text), join(directory, name));
      const background = at('b.ttl', '<https://e.org/Whale> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://e.org/Animal> .');
      const log = at('log.trig', 'VERSION "1.2-messages"\n<https://e.org/moby> a <https://e.org/Whale> .\nMESSAGE\n<https://e.org/ned> a <https://e.org/Sailor> .\n');
      const page = at('p.md', '## Data\n- animal(?x) is a <https://e.org/Animal>\n## Questions\n- animal(?x)\n');
      const query = at('q.rq', 'ASK { ?x a <https://e.org/Animal> }');
      const answer = cli(['--stream-messages', '--owl2rl', page, background, log]).stdout.split('# Message 2');
      assert.match(answer[0], /moby/);
      assert.doesNotMatch(answer[1], /moby|ned/);
      assert.deepEqual(cli(['--stream-messages', '--owl2rl', query, background, log]).stdout.match(/"boolean": \w+/g), ['"boolean": true', '"boolean": false']);
      assert.match(cli(['--stream-messages', '--owl2rl', '--shacl-in', background, page, log]).stderr, /selects what it reads itself/);
    } finally {
      rmSync(directory, { recursive: true });
    }
  },
};
