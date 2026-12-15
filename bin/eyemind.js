#!/usr/bin/env node
// The eyemind command: run rule programs and check their proofs.
import { readFileSync, writeSync } from 'node:fs';
import { main } from '../src/cli.js';
import { nodeIO } from '../src/node.js';
import { streamMessages } from '../src/node-messages.js';

function write(fd, text) {
  // Written synchronously, so a large proof is complete before the exit.
  // Jelly output is bytes, any other output text.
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

const code = await main(process.argv.slice(2), {
  ...nodeIO,
  streamMessages,
  stdout: (text) => write(1, text),
  stderr: (text) => write(2, text),
  stdin: () => readFileSync(0, 'utf8'),
});
process.exitCode = code;
