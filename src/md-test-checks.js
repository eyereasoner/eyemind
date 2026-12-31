// Whether the checks and expectations of a Logic Markdown page notice mistakes
// in its rules (--test-checks): each trial changes one line of a rule, as a
// slip of the pen would, and runs the page again.
import { run } from './engine.js';
import { answers, comparisonIn, failedLines, fuseOf, headingParts, reasonText } from './md.js';
import { VALUES, markdownLines, shortLinks } from './md-lines.js';
import { EyemindError } from './terms.js';

const COMPARISONS = { '<': ['<=', '>'], '<=': ['<', '>='], '>': ['>=', '<'], '>=': ['>', '<='], '=': ['!='], '!=': ['='] };
const OPERATORS = { '+': '-', '-': '+', '*': '/', '/': '*' };
const FUNCTIONS = { floor: 'ceiling', ceiling: 'floor', min: 'max', max: 'min' };
// A trial can do this many times the work of the page, and at least LEAST goals.
const FACTOR = 50, LEAST = 200000;

// The text of a condition or rule head with one mistake, in every way.
function* slips(text) {
  const compared = comparisonIn(text);
  if (compared) {
    const { symbol, index } = compared;
    for (const other of COMPARISONS[symbol]) yield text.slice(0, index) + other + text.slice(index + symbol.length);
  }
  for (const match of text.matchAll(new RegExp(VALUES + '|(?<=\\s)([-+*/])(?=\\s)|\\b(floor|ceiling|min|max)(?=\\()', 'g'))) {
    const other = OPERATORS[match[1]] ?? FUNCTIONS[match[2]];
    if (other) yield text.slice(0, match.index) + other + text.slice(match.index + match[0].length);
  }
  // Two variables of one relation in each other's place.
  if (compared) return;
  const found = [...text.matchAll(new RegExp(VALUES + '|(\\?[A-Za-z]\\w*)', 'g'))].filter(([, variable]) => variable);
  const first = found[0], second = found.find(([name]) => name !== first[0]);
  if (second) yield text.slice(0, first.index) + second[0] + text.slice(first.index + first[0].length, second.index) + first[0] + text.slice(second.index + second[0].length);
}

// The rules and expectations of a page, by line.
function outline(text) {
  const rules = [], expectations = [];
  let section, rule;
  for (const { line, kind, text: s } of markdownLines(text)) {
    if (kind !== 'text') continue;
    const [, marks, title] = /^(#{1,6})\s+(.+)$/.exec(s) ?? [], [, item] = /^[-*+]\s+(.*)$/.exec(s) ?? [];
    if (marks) {
      rule = null;
      if (marks.length <= 2) section = marks === '##' ? title.replace(/\s+#+$/, '') : null;
      else if (section === 'Rules' && marks === '###') rules.push(rule = { line, text: headingParts(title.replace(/\s+#+$/, '')).head, conditions: [] });
    } else if (item && rule) rule.conditions.push({ line, text: item });
    else if (item && section === 'Expectations') expectations.push(line);
  }
  return { rules, expectations };
}

// The page with other text on some lines, all on their own line numbers.
function edited(text, changes) {
  const lines = text.split(/\r\n?|\n/);
  for (const [line, other] of changes) lines[line - 1] = other;
  return lines.join('\n');
}

// Each mistake of a page as { line, said, changes }.
function* mistakes(text) {
  for (const { line, text: head, conditions } of outline(text).rules) {
    const leads = conditions.length ? ' if' : '';
    yield { line, said: 'without the rule ' + code(head === 'never' ? 'never if' : head), changes: [line, ...conditions.map((item) => item.line)].map((n) => [n, '']) };
    if (comparisonIn(head)) for (const other of slips(head)) yield { line, said: code(other) + ' instead of ' + code(head), changes: [[line, '### ' + other + leads]] };
    const rule = line;
    for (const { line, text } of conditions) {
      yield { line, said: 'without ' + code(text), changes: conditions.length > 1 ? [[line, '']] : [[line, ''], [rule, '### ' + head]] };
      for (const other of slips(text)) yield { line, said: code(other) + ' instead of ' + code(text), changes: [[line, '- ' + other]] };
    }
  }
}

// Text of the page as code, whatever backticks it has.
function code(text) {
  const marks = '`'.repeat(1 + Math.max(0, ...[...text.matchAll(/`+/g)].map(([run]) => run.length)));
  const space = /^`|`$/.test(text) ? ' ' : '';
  return marks + space + text + space + marks;
}

// The answers of a run, each with its question, without the check results.
function answerLines(result, loaded) {
  const found = new Map();
  let question;
  for (const line of answers(result, loaded).split('\n## Check results\n')[0].split('\n')) {
    if (line.startsWith('### ')) question = line.slice(4);
    else if (line.startsWith('- ')) {
      // The case after an open answer is an example. Another one is the same answer.
      const answer = line.slice(2).replace(/^(open .*?\)): .*$/, '$1');
      found.set(question + '\n' + answer, answer);
    }
    else if (/^(?:Yes|No)\.$/.test(line)) found.set(question + '\n' + line, line.slice(0, -1).toLowerCase() + ' to ' + question);
  }
  return found;
}

const others = (from, to) => [...to].filter(([key]) => !from.has(key)).map(([, answer]) => answer);
const some = (list) => list[0] + (list.length > 1 ? ' and ' + (list.length - 1) + ' more' : '');
const counted = (count, what) => count + ' ' + what + (count === 1 ? '' : 's');

// The report of --test-checks. load(texts) gives the program of the inputs
// with these texts, and pages tells which inputs are Logic Markdown.
export function testChecks(loaded, inputs, pages, load, options) {
  const before = run(loaded.program, options), stats = { ...before.stats, trials: 0 };
  if (before.haltCode !== null) {
    const reason = reasonText(loaded, before.halt);
    throw new EyemindError('--test-checks: the facts and rules contradict each other; repair the page first' + (reason ? ': ' + reason : ''));
  }
  const [broken] = failedLines(before.answers, loaded);
  if (broken) throw new EyemindError('--test-checks: a check fails already; repair the page first: ' + broken.message);
  const known = answerLines(before, loaded), texts = inputs.map(([text]) => text);
  const place = (file, line) => (pages.length > 1 ? file + ', ' : '') + 'line ' + line;
  const limits = { ...options, maxInferences: Math.min(options.maxInferences, Math.max(LEAST, FACTOR * before.stats.inferences)) };
  // Without the expectations, all checks are seen. They count when no check fails.
  const silent = texts.map((text, i) => (pages.includes(i) ? edited(text, outline(text).expectations.map((line) => [line, ''])) : text));
  const attempt = (sources, page, changes) => {
    let program;
    try {
      program = load(sources.with(page, edited(sources[page], changes)));
    } catch (error) {
      if (error instanceof EyemindError) return null; // no page that eyemind reads
      throw error;
    }
    try {
      const result = run(program.program, limits);
      stats.inferences += result.stats.inferences;
      return { result, program };
    } catch (error) {
      if (error instanceof EyemindError) return { error: error.message };
      throw error;
    }
  };
  const groups = { missed: [], noticed: [], same: [], unfinished: [] };
  for (const page of pages) {
    for (const { line, said, changes } of mistakes(texts[page])) {
      const trial = attempt(silent, page, changes);
      if (!trial) continue;
      stats.trials++;
      const about = place(inputs[page][1], line) + ': ' + said;
      if (trial.error) {
        if (/reasoning exceeded max_/.test(trial.error)) groups.unfinished.push(about);
        else groups.noticed.push(about + ': the run stops with an error');
        continue;
      }
      if (trial.result.haltCode !== null) {
        const fuse = fuseOf(trial.program, trial.result.halt);
        groups.noticed.push(about + (fuse ? ': by the rule never if on ' + place(fuse.file, fuse.line) : ': the facts and rules contradict each other'));
        continue;
      }
      const failed = failedLines(trial.result.answers, trial.program);
      if (failed.length) {
        groups.noticed.push(about + ': by the check on ' + failed.map(({ at }) => place(at.file, at.line)).join(' and '));
        continue;
      }
      const [, file, unmet] = /^(.*): line (\d+): Logic Markdown: unmet expectation /s.exec(attempt(texts, page, changes)?.error ?? '') ?? [];
      if (unmet) {
        groups.noticed.push(about + ': by the expectation on ' + place(file, unmet));
        continue;
      }
      const now = answerLines(trial.result, trial.program), more = others(known, now), fewer = others(now, known);
      if (!more.length && !fewer.length) groups.same.push(about);
      else groups.missed.push(about + ': ' + [more.length && 'adds ' + some(more), fewer.length && 'loses ' + some(fewer)].filter(Boolean).join(' and '));
    }
  }
  const { missed, noticed, same, unfinished } = groups, judged = missed.length + noticed.length;
  const lines = ['# Test of the checks', '', judged ? 'The page notices ' + noticed.length + ' of ' + counted(judged, 'mistake') + ' in its rules.' : 'No mistake that was tried changes an answer.'];
  const list = (title, items, mark) => { if (items.length) lines.push('', '## ' + title, '', ...items.map((item) => '- ' + mark + item)); };
  list('Not noticed', missed, '[ ] ');
  list('Noticed', noticed, '[x] ');
  list('No other answer', same, '');
  list('Not finished', unfinished, '');
  return { stdout: shortLinks(lines.join('\n') + '\n', loaded.compiled.labels), stats };
}
