import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { HERE, check, loadCases, parseCases, readManifest } from '../ls-conformance/run.js';
import { uniqueNames } from '../ls-conformance/cases.js';
import { executeMemory } from '../ls-conformance/memory.js';
import { HERE as LE_HERE, loadCases as loadLeCases, readManifest as readLeManifest } from '../le-conformance/run.js';
import { HERE as PL_HERE, loadCases as loadPlCases, readManifest as readPlManifest } from '../pl-conformance/run.js';
import { HERE as DL_HERE, loadCases as loadDlCases, readManifest as readDlManifest } from '../dl-conformance/run.js';
import { HERE as MD_HERE, loadCases as loadMdCases, readManifest as readMdManifest } from '../md-conformance/run.js';
import { HERE as N3_HERE, loadCases as loadN3Cases, readManifest as readN3Manifest } from '../n3-conformance/run.js';
import { ROOT, assert } from './helpers.js';

const suites = [
  [HERE, readManifest, loadCases],
  [LE_HERE, readLeManifest, loadLeCases],
  [PL_HERE, readPlManifest, loadPlCases],
  [DL_HERE, readDlManifest, loadDlCases],
  [MD_HERE, readMdManifest, loadMdCases],
  [N3_HERE, readN3Manifest, loadN3Cases],
];
const headingSlugs = (file, before) => {
  const text = readFileSync(join(ROOT, file), 'utf8');
  const section = before ? text.split(`\n## ${before}\n`)[0] : text;
  return new Set([...section.matchAll(/^#{2,3} (.+)$/gm)]
    .filter(([, title]) => title !== 'Table of contents')
    .map((match) => match[1].toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-')));
};
// The numbers of the sections and subsections from..to of a specification.
const behavioralSections = (file, from, to) => [...readFileSync(join(ROOT, file), 'utf8').matchAll(/^#{2,3} (\d+(?:\.\d+)?)\.? /gm)]
  .map((match) => match[1]).filter((id) => Number(id.split('.')[0]) >= from && Number(id.split('.')[0]) <= to);
const tagsOf = (cases) => new Set(cases.flatMap((item) => item.spec.split(/,\s*/)));

export const tests = {
  'every behavioral specification subsection has an explicitly tagged case'() {
    const specification = readFileSync(join(ROOT, 'LS-SPEC.md'), 'utf8');
    const headings = [...specification.matchAll(/^#{2,3} (\d+(?:\.\d+)?)\.? /gm)].map((m) => m[1]);
    // A tag names a heading of the book without its number.
    const bookHeadings = new Set([...headingSlugs('BOOK.md')].map((heading) => heading.replace(/^\d+-/, '')));
    const tagged = tagsOf(loadCases());
    for (const tag of tagged) {
      if (tag.startsWith('README.')) assert.ok(bookHeadings.has(tag.slice(7)), `unknown heading of the book ${tag}`);
      else assert.ok(tag.startsWith('LS-SPEC.') && headings.includes(tag.slice(8)), `unknown LS-SPEC section ${tag}`);
    }
    for (const section of headings.filter((id) => id.includes('.') && Number(id.split('.')[0]) >= 2 && Number(id.split('.')[0]) <= 12)) {
      assert.ok(tagged.has(`LS-SPEC.${section}`), `LS-SPEC ${section} has no explicitly tagged case`);
    }
    assert.ok(tagged.has('LS-SPEC.14'), 'document security needs conformance cases');
    // The JSON-LD notation: a chapter with subsections is covered by theirs.
    // Section 19.7 is informative, and export (21) is tested with the command.
    const notation = behavioralSections('LS-SPEC.md', 15, 23);
    for (const section of notation.filter((id) => !['19.7', '21'].includes(id) && !notation.some((other) => other.startsWith(`${id}.`)))) {
      assert.ok(tagged.has(`LS-SPEC.${section}`), `LS-SPEC ${section} has no explicitly tagged case`);
    }
  },

  'the LE suite covers each shared grammar section and runs only LE inputs'() {
    const cases = loadLeCases();
    // Languages (18) has its own runnable examples in docs.test.js.
    assert.deepEqual([...tagsOf(cases)].sort(), behavioralSections('LE-SPEC.md', 2, 17).map((id) => `LE-SPEC.${id}`).sort());
    for (const item of cases) assert.ok(Object.keys(item.files).some((file) => file.endsWith('.le')), item.name);
  },

  'the Prolog suite covers each Prolog reference section and runs only Prolog inputs'() {
    const cases = loadPlCases();
    assert.deepEqual([...tagsOf(cases)].sort(), behavioralSections('PL-SPEC.md', 2, 13).map((id) => `PL-SPEC.${id}`).sort());
    for (const item of cases) assert.ok(Object.keys(item.files).some((file) => file.endsWith('.pl')), item.name);
  },

  'the Datalog suite covers each behavioral section with .dl programs'() {
    const cases = loadDlCases();
    assert.deepEqual([...tagsOf(cases)].sort(), behavioralSections('DL-SPEC.md', 2, 6).map((id) => `DL-SPEC.${id}`).sort());
    for (const item of cases) assert.ok(Object.keys(item.files).some((file) => file.endsWith('.dl')), item.name);
  },

  'the Logic Markdown suite covers each behavioral section with .md programs'() {
    const cases = loadMdCases();
    // Proofs, and the questions and answers that hold one, cite the clauses of
    // one implementation: test/md.test.js and the examples cover Section 7.
    assert.deepEqual([...tagsOf(cases)].sort(), behavioralSections('MD-SPEC.md', 2, 8).filter((id) => !/^7\b/.test(id)).map((id) => `MD-SPEC.${id}`).sort());
    for (const item of cases) assert.ok(Object.keys(item.files).some((file) => file.endsWith('.md')), item.name);
  },

  'the Notation3 suite covers each behavioral section with .n3 programs'() {
    const cases = loadN3Cases();
    assert.deepEqual([...tagsOf(cases)].sort(), behavioralSections('N3-SPEC.md', 2, 9).map((id) => `N3-SPEC.${id}`).sort());
    for (const item of cases) assert.ok(Object.keys(item.files).some((file) => file.endsWith('.n3')), item.name);
  },

  'every documented arithmetic function has a successful evaluation case'() {
    const specification = readFileSync(join(ROOT, 'LS-SPEC.md'), 'utf8').split('### 5.2 Functions and arities')[1].split('### 5.3')[0];
    const names = [...specification.matchAll(/^\| ([^|]+) \| [^|]+ \|/gm)].flatMap((m) => [...m[1].matchAll(/`([a-z0-9_]+)`/g)].map((n) => n[1]));
    const positive = loadCases(['05-arithmetic.js']).filter((item) => item.exit === 0).map((item) => item.args).join('\n');
    for (const name of names) assert.match(positive, new RegExp(`\\b${name}\\(`), `no successful arithmetic case for ${name}`);
  },

  'the memory host runs every case with the same specification expectations'() {
    for (const [, , load] of suites) {
      for (const item of load()) assert.deepEqual(check(item, ...executeMemory(item)), [], item.name);
    }
  },

  'a case repeats no setting or file, names a known stderr check, and its name is unique'() {
    const one = (settings) => `conformance('c', [${settings}])`;
    assert.equal(parseCases(one("file('a.js', []), file('b.js', []), stdout([])")).length, 1);
    for (const [settings, message] of [
      ["exit(1), exit(2)", /setting exit appears more than once/],
      ["stdout([]), stdout_text('x')", /setting stdout appears more than once/],
      ["file('a.js', []), file('a.js', [])", /file "a.js" appears more than once/],
      ["stderr('emtpy')", /stderr\("emtpy"\) is not/],
    ]) assert.throws(() => parseCases(one(settings)), message);
    assert.throws(() => uniqueNames(parseCases(one('') + '\n' + one(''), 'x.js')), /case name "c" is already used at x.js:1/);
  },

  'case documents are read as data and JSON object member order is immaterial'() {
    assert.throws(() => parseCases('globalThis.__eyemindConformanceParsed = 1'));
    assert.equal(globalThis.__eyemindConformanceParsed, undefined);
    const item = { exit: 0, stderr: null, stdoutMode: 'json', stdout: '{"a":{"x":1,"y":[2,3]},"b":true}' };
    assert.deepEqual(check(item, 0, '{"b":true,"a":{"y":[2,3],"x":1}}', ''), []);
    for (const actual of ['{"a":{"x":1,"y":[3,2]},"b":true}', '{"a":{},"b":true}', '{"a":{"x":1,"y":[2,3]},"b":false}']) {
      assert.ok(check(item, 0, actual, '').length, actual);
    }
  },

  'each manifest lists its own case files'() {
    for (const [directory, manifest] of suites) {
      const entries = manifest();
      assert.deepEqual(entries.map((entry) => entry.file), readdirSync(directory).filter((name) => /^\d.*\.js$/.test(name)).sort());
      for (const entry of entries) assert.ok(entry.spec && entry.topic, JSON.stringify(entry));
    }
  },

  'the coverage tables match their case files'() {
    for (const [directory, manifest] of suites) {
      const readme = readFileSync(join(directory, 'README.md'), 'utf8');
      const rows = [...readme.matchAll(/^\| \[([^\]]+\.js)\]\([^)]*\) \| ([^|]+?) \| (\d+) \|/gm)];
      assert.deepEqual(rows.map(([, file, spec]) => ({ file, spec })), manifest().map(({ file, spec }) => ({ file, spec })));
      for (const [, name, , count] of rows) {
        const cases = readFileSync(join(directory, name), 'utf8').match(/^conformance\(/gm);
        assert.equal(cases.length, Number(count), name);
      }
    }
  },
};
