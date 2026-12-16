// The cases of the optional JavaScript notation state their programs through
// the library. Reuse the command's options and output for those cases.
import { main as cli } from '../src/cli.js';
import { isProgramDocument, loadInputs } from '../src/formats.js';
import { loadSources } from '../src/lang.js';

// Whether a case states its program in the JavaScript notation.
export const isScriptCase = (item) => /(?:^|[\\/])98-javascript-notation\.js$/.test(item.path ?? '');

// The command line a case runs: the released one, but for the JavaScript notation.
export const mainFor = (item) => (isScriptCase(item) ? main : cli);

export function main(args, io) {
  return cli(args, io, { load(inputs, host, options) {
    if (!inputs.every(([text, name]) => name.endsWith('.js') || (name === '<stdin>' && !isProgramDocument(text)))) {
      return loadInputs(inputs, host, options);
    }
    const program = loadSources(inputs, host);
    return { kind: 'rdf', program, text: inputs.map(([text]) => text).join('\n'), prefixes: {} };
  } });
}
