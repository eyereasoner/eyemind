// Subprocess entry point for the specification suite's JavaScript programs.
import { readFileSync } from 'node:fs';
import { nodeIO } from '../src/node.js';
import { main } from './script-cli.js';

process.exitCode = main(process.argv.slice(2), {
  ...nodeIO,
  stdin: () => readFileSync(0, 'utf8'),
  stdout: (text) => process.stdout.write(text),
  stderr: (text) => process.stderr.write(text),
});
