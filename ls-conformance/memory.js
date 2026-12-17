// Run the real command line with one case's files in memory. Each invocation
// gets a new host, so cases cannot supply files to one another.
import { mainFor } from './script-cli.js';
import { shellSplit } from './cases.js';

export function executeMemory(item) {
  const out = [];
  const err = [];
  const code = mainFor(item)(shellSplit(item.args), {
    stdin: () => item.stdin ?? '',
    stdout: (text) => out.push(text),
    stderr: (text) => err.push(text),
    fileIri: (name) => (name === '<stdin>' ? null : new URL(name, 'file:///').href),
    readFile(path) {
      // FactsFrom names its document by the path of its file IRI.
      const name = path.replace(/^\//, '');
      if (Object.hasOwn(item.files, name)) return item.files[name];
      const error = new Error(`no such file in the conformance case: ${path}`);
      error.code = 'ENOENT';
      throw error;
    },
  });
  return [code, out.join(''), err.join('')];
}
