#!/usr/bin/env node
// The eyemind command: run rule programs and check their proofs.
import { existsSync, readFileSync, writeSync } from 'node:fs';
import { enableCompileCache } from 'node:module';
import { join, resolve, sep } from 'node:path';

// Node keeps the compiled modules between runs, in its own cache folder, and
// goes on without when it cannot. The modules are imported after this call.
enableCompileCache();
const { provide } = await import('../src/optional.js');
const args = process.argv.slice(2);
const parts = provide(args);
const { main } = await import('../src/command.js');
const { nodeIO } = await import('../src/node.js');
const { streamMessages } = await import('../src/node-messages.js');
const { isCborLd } = await import('../src/cbor-ld.js');
await parts;

function write(fd, text) {
  // Written synchronously, so a large proof is complete before the exit.
  // Jelly and CBOR-LD output is bytes, other output text.
  const buffer = typeof text === 'string' ? Buffer.from(text, 'utf8') : Buffer.from(text);
  let offset = 0;
  while (offset < buffer.length) {
    try {
      offset += writeSync(fd, buffer, offset);
    } catch (error) {
      if (error.code === 'EAGAIN') continue;
      if (error.code === 'EPIPE') return;
      throw error;
    }
  }
}

const io = {
  ...nodeIO,
  streamMessages,
  stdout: (text) => write(1, text),
  stderr: (text) => write(2, text),
  stdin: () => {
    const bytes = readFileSync(0);
    return bytes.toString(isCborLd(bytes) ? 'latin1' : 'utf8');
  },
};

// The independent runner supplies only a rule file for static manifest cases.
// Keep this checkout-only integration scoped to its spec directory.
let code;
if (args.length === 1 && !args[0].startsWith('-') && /\.srl$/i.test(args[0])) {
  const spec = resolve('spec');
  const file = resolve(args[0]);
  const manifest = join(spec, 'manifest-sparql-rl.ttl');
  const adapter = new URL('../tools/srltests-eyemind.js', import.meta.url);
  if (file.startsWith(spec + sep) && existsSync('src/tester.js') && existsSync(manifest) && existsSync(adapter)) {
    const { checkSrltestsInput } = await import(adapter);
    code = checkSrltestsInput(file, manifest, io.stderr);
  }
}
process.exitCode = code ?? await main(args, io);
