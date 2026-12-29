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
      assert.ok((stdout + stderr).includes(answer), `${command}:\n${stdout}${stderr}`);
      assert.equal(code, { 'expect.md': 1, 'borrow.md --check-proof forged.md Noor=Sam': 2 }[command] ?? 0, command);
    }
  },

  'every playground link holds its page, data, mode and profiles'() {
    const linked = runs.filter(({ link }) => link);
    assert.equal(linked.length, text.match(/\/playground\/#state=/g).length);
    for (const { command, state, link } of linked) assert.deepEqual(readLink(link), state, `${command}: run node tools/tutorial.js`);
  },

  'the exercises come out as the tutorial says'() {
    const answers = (output) => output.split('\n').filter((line) => line.startsWith('- '));
    assert.equal(answers(tried('borrow.md', ['\n## Rules', '- followed(Sam, chainsaw course)\n\n## Rules'])).length, 4);
    assert.deepEqual(answers(tried('expect.md', ['- covers(?course', '- followed(?person, ?course)\n- covers(?course'])), ['- mayBorrow(Noor, chainsaw)']);
    assert.deepEqual(answers(tried('shelf.md', ['- onLoan(drill, Sam)\n', ''])), ['- onTheShelf(chainsaw)', '- onTheShelf(drill)']);
    assert.match(tried('costs.md', ['* ?perDay', '* ?perDay * 0.9']), /22\.5\)\n.*0\.27\)/);
    assert.ok(answers(tried('courses.md', ['\n## Rules', '- needs(safety evening, chainsaw course)\n\n## Rules'], ['- before(?first, chainsaw course)', '- before(?course, ?course)']))
      .includes('- before(chainsaw course, chainsaw course)'));
    assert.equal(answers(tried('lockers.md', ['### locker(?person, ?tool,', '### locker(?person,'], ['- locker(?person, ?tool,', '- locker(?person,'],
      ['\n## Rules', '- booked(Noor, drill)\n\n## Rules'])).length, 2);
    assert.match(tried('broken.md', ['### pays', '### never broke(Sam)\n\n### pays']), /- certain broke\(Noor\)/);
    assert.match(tried('broken.md', ['(Sam, garden', '(Sam, paint'], ['- open broke(Noor)', '- open pays(garden group)']), /certain pays\(\?group\)\n\nNo answers[^]*- open pays\(garden group\)/);
    assert.match(tried('names.md', [/\[type\]: .*\n/.exec(text)[0], '']), /give \[type\] an address/);
    const gloves = runs.find(({ command }) => command.startsWith('gloves.md'));
    assert.match(runFiles(gloves.args.filter((arg) => arg !== '--skos'), gloves.files).stdout, /No answers/);
    assert.match(runFiles(['--unused', 'borrow.md'], runs[0].files).stdout, /member', 'Sam'/);
  },
};
