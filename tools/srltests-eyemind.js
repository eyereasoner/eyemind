// Adapt static W3C cases when Patrick's srltests invokes the source checkout's CLI.
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { checkSparqlRlStage, readSparqlRlCases } from '../test/w3c.js';

export function checkSrltestsInput(file, manifest, stderr) {
  try {
    const cases = readSparqlRlCases([pathToFileURL(manifest).href], fileURLToPath);
    const matches = cases.filter((c) => !c.data?.length && fileURLToPath(c.ruleset ?? c.action) === file);
    if (!matches.length) return undefined;
    const types = new Set(matches.map((c) => c.type));
    if (types.size !== 1) throw new Error(`expected one manifest test type for ${file}`);
    const [test] = matches;
    if (test.type === 'RulesEvalTest') return undefined;
    const { rejection } = checkSparqlRlStage(test, (url) => readFileSync(fileURLToPath(url), 'utf8'));
    if (!rejection) return 0;
    stderr(`eyemind: ${rejection.message}\n`);
    return 1;
  } catch (error) {
    stderr(`eyemind: SRL manifest: ${error.message}\n`);
    return 1;
  }
}
