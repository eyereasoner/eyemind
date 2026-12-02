// The facts of a period for a blog post, read from Git: the releases, the
// commit subjects by day, and the test report, the examples and the sources
// at its start and end. node tools/blog.js --since 2026-11-26 [--until DATE]
// prints them as Markdown notes to write the post from; see blog/README.md.
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const git = (...args) => execFileSync('git', ['-C', ROOT, ...args], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).trim();
const DATE = /^\d{4}-\d{2}-\d{2}$/;

// The last commit before a moment, or null.
const commitBefore = (moment) => git('rev-list', '-1', `--before=${moment}`, 'HEAD') || null;
const show = (commit, path) => {
  try {
    return git('show', `${commit}:${path}`);
  } catch {
    return null;
  }
};

// The suites of REPORT.md: Map of suite to { cases, passed }, and the total.
export function reportRows(text) {
  const rows = new Map();
  for (const line of (text ?? '').split('\n')) {
    const m = /^\| (\**)(.+?)\1 \| \**([\d,]+)\** \| \**([\d,]+)\** \|/.exec(line);
    if (m) rows.set(m[2], { cases: Number(m[3].replace(/,/g, '')), passed: Number(m[4].replace(/,/g, '')) });
  }
  return rows;
}

const examples = (commit) => {
  const manifest = show(commit, 'examples/manifest.json');
  return manifest ? JSON.parse(manifest).length : 0;
};
const version = (commit) => JSON.parse(show(commit, 'package.json') ?? '{}').version ?? '?';

// The facts from since (inclusive) to until (inclusive), dates as YYYY-MM-DD.
export function blogFacts({ since, until = new Date().toISOString().slice(0, 10) }) {
  if (!DATE.test(since) || !DATE.test(until)) throw new Error('--since and --until need dates as YYYY-MM-DD');
  const start = commitBefore(`${since}T00:00`) ?? git('rev-list', '--max-parents=0', 'HEAD').split('\n')[0];
  const end = commitBefore(`${until}T23:59:59`);
  const tags = git('tag', '--sort=creatordate', '--format=%(creatordate:short) %(refname:short)')
    .split('\n').filter(Boolean).map((line) => line.split(' ')).filter(([day]) => day >= since && day <= until).map(([, tag]) => tag);
  // A release commit repeats its feature commit's subject, so subjects are kept once.
  const days = new Map();
  for (const line of git('log', `--since=${since}T00:00`, `--until=${until}T23:59:59`, '--date=short', '--format=%ad\t%s').split('\n').filter(Boolean)) {
    const [day, subject] = line.split('\t');
    if (!days.has(day)) days.set(day, new Set());
    days.get(day).add(subject);
  }
  const shortstat = git('diff', '--shortstat', start, end, '--', 'src');
  return {
    since, until, start, end, tags,
    versions: [version(start), version(end)],
    days: [...days].sort(([a], [b]) => a.localeCompare(b)).map(([day, subjects]) => [day, [...subjects].reverse()]),
    reports: [reportRows(show(start, 'REPORT.md')), reportRows(show(end, 'REPORT.md'))],
    examples: [examples(start), examples(end)],
    sources: shortstat,
  };
}

// The facts as Markdown notes.
export function blogNotes(facts) {
  const [before, after] = facts.reports;
  const suites = [...new Set([...before.keys(), ...after.keys()])].sort((a, b) => (a === 'Total') - (b === 'Total'));
  const cell = (row) => (row ? `${row.passed.toLocaleString('en')} / ${row.cases.toLocaleString('en')}` : '–');
  return [
    `# Notes for ${facts.since} to ${facts.until}`, '',
    `- Versions: ${facts.versions[0]} to ${facts.versions[1]}, ${facts.tags.length} releases${facts.tags.length ? ` (${facts.tags[0]} to ${facts.tags.at(-1)})` : ''}`,
    `- Examples: ${facts.examples[0]} to ${facts.examples[1]}`,
    `- src/: ${facts.sources || 'no changes'}`, '',
    '## Test report (passed / cases)', '',
    '| Suite | Start | End |', '| --- | ---: | ---: |',
    ...suites.map((suite) => `| ${suite} | ${cell(before.get(suite))} | ${cell(after.get(suite))} |`), '',
    '## Commits', '',
    ...facts.days.flatMap(([day, subjects]) => [`### ${day}`, '', ...subjects.map((s) => `- ${s}`), '']),
  ].join('\n');
}

export function main(argv) {
  const options = {};
  for (let i = 0; i < argv.length; i++) {
    if (['--help', '-h'].includes(argv[i])) {
      console.log('Usage: node tools/blog.js --since YYYY-MM-DD [--until YYYY-MM-DD]\nPrints the releases, commits, test report, examples and source changes of the period as Markdown notes.');
      return 0;
    }
    if (!['--since', '--until'].includes(argv[i]) || !argv[i + 1]) throw new Error(`unknown or incomplete option ${argv[i]}; use --help`);
    options[argv[i].slice(2)] = argv[++i];
  }
  if (!options.since) throw new Error('--since is required; use --help');
  console.log(blogNotes(blogFacts(options)));
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { console.error(`eyemind blog: ${error.message}`); process.exitCode = 1; }
}
