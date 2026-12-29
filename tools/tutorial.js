// Writes the playground links of TUTORIAL.md: node tools/tutorial.js
//
// The tutorial holds its pages and data itself. A comment names each code
// block, as in <!-- file borrow.md -->, and one before a link says what it
// runs, as in <!-- run gloves.md kinds.ttl --skos -->. The link opens the
// playground with those files, that mode and those profiles. For a forged
// proof, <!-- run borrow.md --check-proof forged.md Noor=Sam --> changes the
// real proof of the page. A file that a run writes is made for later ones by
// <!-- made birth.json by birth.md -->.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gunzipSync, gzipSync } from 'node:zlib';
import { main } from '../src/cli.js';

const PATH = fileURLToPath(new URL('../TUTORIAL.md', import.meta.url));
const PLAYGROUND = 'https://eyereasoner.github.io/eyemind/playground/#state=';
const PROFILES = ['owl2rl', 'skos', 'qudt', 'shacl', 'odrl'];

// Run the command over files in memory, as the playground does.
export function runFiles(args, files) {
  let stdout = '', stderr = '';
  const code = main(args, {
    stdout: (text) => { stdout += text; },
    stderr: (text) => { stderr += text; },
    stdin: () => '',
    readFile: (name) => {
      if (files.has(name)) return files.get(name);
      throw Object.assign(new Error('no such file in the tutorial: ' + name), { code: 'ENOENT' });
    },
  });
  return { code, stdout, stderr };
}

// The runs of the tutorial in order, each with its arguments, its files, the
// playground state its link should hold, that link, and the answer printed below it.
export function tutorialRuns(text) {
  const files = new Map(), runs = [];
  const parts = /<!-- (?:file (\S+)|run ([^\n]+)|(answer)|made (\S+) by ([^\n]+)) -->\n\n(?:```\w+\n([^]*?)^```$|\[▶ [^\]]+\]\(([^)\s]+)\))?/gm;
  for (const { 1: name, 2: command, 3: answer, 4: made, 5: maker, 6: block, 7: link } of text.matchAll(parts)) {
    if (name) files.set(name, block);
    else if (made) files.set(made, runFiles(maker.split(' '), files).stdout);
    else if (answer) runs.at(-1).answer = block;
    else {
      const words = command.split(' ').filter((word) => !word.includes('=')), forged = command.split(' ').find((word) => word.includes('='));
      const checked = words[words.indexOf('--check-proof') + 1], saved = words.includes('--check-proof') && files.has(checked) ? checked : null;
      const names = words.filter((word) => files.has(word) && word !== saved), options = words.filter((word) => word.startsWith('--'));
      const mode = options.find((option) => !PROFILES.includes(option.slice(2))) ?? '';
      const used = new Map(names.map((file) => [file, files.get(file)])), args = [...options];
      const state = { v: 1, source: { name: names[0], text: files.get(names[0]) }, mode };
      if (names.length > 1) state.source.companions = names.slice(1).map((file) => ({ name: file, text: files.get(file) }));
      for (const option of options) if (PROFILES.includes(option.slice(2))) state[option.slice(2)] = true;
      if (forged) {
        const [from, to] = forged.split('='), file = words[words.indexOf('--check-proof') + 1];
        const proof = runFiles(['--proof', '--to', 'md', ...names], used).stdout.replaceAll(from, to);
        used.set(file, proof);
        state.proof = { name: file, text: proof };
        args.push(file);
      } else if (saved) {
        used.set(saved, files.get(saved));
        state.proof = { name: saved, text: files.get(saved) };
        args.push(saved);
      }
      if (['--proof', '--prove-and-check', '--check-proof'].includes(mode)) args.push('--to', 'md');
      runs.push({ command, args: [...args, ...names], files: used, state, link });
    }
  }
  return runs;
}

export const readLink = (link) => JSON.parse(gunzipSync(Buffer.from(link.slice(PLAYGROUND.length + 2), 'base64url')));

function writeLinks(text) {
  const runs = tutorialRuns(text).filter(({ link }) => link);
  // Keep a link that holds the same state: other versions of zlib pack it differently.
  const links = runs.map(({ state, link }) => {
    if (link.startsWith(PLAYGROUND) && JSON.stringify(readLink(link)) === JSON.stringify(state)) return link;
    return PLAYGROUND + 'g.' + gzipSync(JSON.stringify(state), { level: 9 }).toString('base64url');
  });
  return text.replace(/(<!-- run [^\n]+ -->\n\n\[▶ [^\]]+\]\()[^)\s]+/g, (whole, before) => before + links.shift());
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(PATH, writeLinks(readFileSync(PATH, 'utf8')));
