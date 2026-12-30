// The tutorial's pages give the answers printed below them, its exercises come
// out as it says, and each playground link holds the page it stands under.
import { readFileSync } from 'node:fs';
import { readLink, runFiles, tutorialRuns } from '../tools/tutorial.js';
import { assert } from './helpers.js';

const text = readFileSync(new URL('../TUTORIAL.md', import.meta.url), 'utf8');
const runs = tutorialRuns(text);

// The output of a page after replacing pieces of its text.
function tried(name, ...changes) {
  const run = runs.find(({ command }) => command.split(' ')[0] === name), files = new Map(run.files);
  for (const [from, to] of changes) {
    assert.ok(files.get(name).includes(from), `${name} has ${from}`);
    files.set(name, files.get(name).replace(from, to));
  }
  const { stdout, stderr } = runFiles(run.args, files);
  return stdout + stderr;
}

export const tests = {
  'every page gives the answer the tutorial prints'() {
    assert.ok(runs.length > 15);
    for (const { command, args, files, answer } of runs) {
      const { code, stdout, stderr } = runFiles(args, files);
      // Of the compiled program and of the long presentation the text quotes a part, and says so.
      if (args.includes('--program') || command === 'rule.md noor.md birth.json') assert.ok(stdout.includes(answer), `${command}:\n${stdout}${stderr}`);
      else assert.equal((stdout + stderr).trimEnd(), answer.trimEnd(), command);
      assert.equal(code, { 'expect.md': 1, 'trainers.md': 1, 'timetable.md': 65, 'borrow.md --check-proof forged.md Noor=Sam': 2 }[command] ?? 0, command);
    }
  },

  'every playground link holds its page, data, mode and profiles'() {
    const linked = runs.filter(({ link }) => link);
    assert.equal(linked.length, text.match(/\/playground\/#state=/g).length);
    for (const { command, state, link } of linked) assert.deepEqual(readLink(link), state, `${command}: run node tools/tutorial.js`);
  },

  'the exercises come out as the tutorial says'() {
    const answers = (output) => output.split('\n').filter((line) => /^- (?!\[[ x]\] )/.test(line)); // no check results
    assert.equal(answers(tried('borrow.md', ['\n## Rules', '- followed(Sam, chainsaw course)\n\n## Rules'])).length, 4);
    assert.deepEqual(answers(tried('expect.md', ['- covers(?course', '- followed(?person, ?course)\n- covers(?course'])), ['- mayBorrow(Noor, chainsaw)']);
    assert.match(tried('trainers.md', ['floor(', 'ceiling(']), /- trainers\(chainsaw course, 3\)[^]*- \[x\] .*: holds for 1 answer, shares only comes and perTrainer\n$/);
    assert.deepEqual(answers(tried('shelf.md', ['- onLoan(drill, Sam)\n', ''])), ['- onTheShelf(chainsaw)', '- onTheShelf(drill)']);
    assert.match(tried('costs.md', ['* ?perDay', '* ?perDay * 0.9']), /22\.5\)\n.*0\.27\)/);
    assert.match(tried('costs.md', ['* ?perDay', '* ?perDay * 0.9'], ['2027-03-20', '2027-03-21']), /33\.75\)\n.*0\.36\)[^]*overdue\(Noor, chainsaw\)/);
    assert.ok(answers(tried('courses.md', ['\n## Rules', '- needs(safety evening, chainsaw course)\n\n## Rules'], ['- before(?first, chainsaw course)', '- before(?course, ?course)']))
      .includes('- before(chainsaw course, chainsaw course)'));
    assert.deepEqual(answers(tried('timetable.md', ['- needs(safety evening, chainsaw course)\n', ''])), []);
    assert.equal(answers(tried('lockers.md', ['### locker(?person, ?tool,', '### locker(?person,'], ['- locker(?person, ?tool,', '- locker(?person,'],
      ['## Checks\n\nNobody has to share a locker.\n\n### locker(?person, ?tool,', '## Checks\n\nNobody has to share a locker.\n\n### locker(?person,'], ['locker(?anybody, ?any,', 'locker(?anybody,'],
      ['\n## Rules', '- booked(Noor, drill)\n\n## Rules'])).length, 2);
    assert.match(tried('broken.md', ['\n## Questions', '\n### never broke(Sam)\n\n## Questions']), /- certain broke\(Noor\)/);
    assert.match(tried('broken.md', ['(Sam, garden', '(Sam, paint'], ['- open broke(Noor)', '- open pays(garden group)']), /certain pays\(\?group\)\n\nNo answers[^]*- open pays\(garden group\)/);
    assert.match(tried('names.md', [/\[type\]: .*\n/.exec(text)[0], '']), /give \[type\] an address/);
    assert.deepEqual(answers(tried('fetch.md', ['- shelf(?tool, ?place) is [shelf]\n', ''], ['- shelf(?tool', '- [shelf](?tool'])), ['- fetch(Noor, [saw 7], B2)', '- fetch(Noor, [saw 9], C1)']);
    assert.deepEqual(answers(tried('light.md', ['5.5', '7'])), ['- light([saw 7])', '- light(<https://example.org/tools#saw9>)']);
    assert.match(tried('jobs.md', ['\n## Rules', '- needsWork(sharp, cleaning)\n\n## Rules']), /# Message 1\n[^#]*## Answers\n\n### [^\n]+\n\n- job\(<[^>]+saw7>, cleaning, Noor\)/);
    const [, goal] = /eyemind --why-not "([^"]+)" borrow\.md\n```/.exec(text), printed = /^## Why not [^`]*/m.exec(text)[0];
    assert.equal(runFiles(['--why-not', goal, 'borrow.md'], runs[0].files).stdout.trimEnd(), printed.trimEnd());
    assert.ok(runFiles(['--explain', 'borrow.md'], new Map([['borrow.md', runs[0].files.get('borrow.md') + '- ' + goal + '\n']])).stdout.includes('## Why not\n\n' + printed.split('\n').slice(2).join('\n').trimEnd()));
    const gloves = runs.find(({ command }) => command.startsWith('gloves.md'));
    assert.match(runFiles(gloves.args.filter((arg) => arg !== '--skos'), gloves.files).stdout, /No answers/);
    assert.match(runFiles(['--unused', 'borrow.md'], runs[0].files).stdout, /member', 'Sam'/);
  },
};
