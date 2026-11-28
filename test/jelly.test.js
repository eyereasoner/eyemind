import { isJellyMessages, readJelly, writeJelly } from '../src/jelly.js';
import { assert } from './helpers.js';

const XSD_STRING = 'http://www.w3.org/2001/XMLSchema#string';
const iri = (value) => ({ termType: 'iri', value });
const predicate = iri('https://example.org/vocabulary#value');
const triple = [iri('urn:s'), iri('urn:p'), iri('urn:o'), null];

export const tests = {
  'Jelly keeps lookup identifiers and empty messages through batch rollovers'() {
    const statements = Array.from({ length: 2049 }, (_, i) => {
      const prefix = `https://example.org/${Math.floor(i / 121) % 3}/`;
      const object = i % 3 === 0 ? iri(`${prefix}o${i}`)
        : { termType: 'literal', value: String(i), datatype: 'http://www.w3.org/2001/XMLSchema#integer' };
      return [iri(`${prefix}s${i}`), predicate, object, i % 2 === 0 ? null : iri(`${prefix}graph`)];
    });
    const messages = [[], statements.slice(0, 1024), [], statements.slice(1024), []];
    for (const sizes of [{}, { maxNameTableSize: 128, maxPrefixTableSize: 2 }]) {
      const bytes = writeJelly(messages, { messages: true, ...sizes });
      const decoded = readJelly(bytes);
      assert.ok(decoded.frames.length > 1);
      assert.deepEqual(decoded.messages, messages);
      assert.deepEqual(decoded.statements, statements);
    }
  },

  'Jelly message detection accepts a delimited stream or a raw frame'() {
    const bytes = writeJelly([[triple], []], { messages: true });
    assert.equal(bytes[0], bytes.length - 1);
    for (const input of [bytes, bytes.subarray(1)]) {
      assert.equal(isJellyMessages(input), true);
      assert.deepEqual(readJelly(input).messages, [[triple], []]);
    }
    assert.equal(isJellyMessages(writeJelly([triple])), false);
  },

  'Jelly packed varints must end inside their field'() {
    const bytes = writeJelly([[triple], []], { messages: true });
    // The subjects column has a packed name_ids value of 0. Its successor
    // is another field, which cannot supply the rest of a split varint.
    const packed = bytes.findIndex((byte, i) => byte === 0x1a && bytes[i + 1] === 1 && bytes[i + 2] === 0);
    assert.ok(packed >= 0);
    bytes[packed + 2] = 0x80;
    assert.throws(() => readJelly(bytes), /a varint runs past the end of the input/);
  },

  'Jelly writes and reads text of any length and script in place'() {
    // Lengths around the one-byte varint bound, before and after UTF-8.
    const texts = ['', 'a', 'x'.repeat(127), 'x'.repeat(128), 'é'.repeat(50), '€'.repeat(43), 'a😀'.repeat(40),
      `${'ok '.repeat(30)}é`, '\uFFFD', 'z'.repeat(20000)];
    const statements = texts.map((value, i) => [iri(`urn:s${i}`), predicate, { termType: 'literal', value, datatype: XSD_STRING }, null]);
    const bytes = writeJelly(statements);
    assert.deepEqual(readJelly(bytes).statements, statements);
    assert.deepEqual(readJelly(Buffer.from(bytes)).statements, statements);
  },

  'Jelly refuses text that is not UTF-8, from buffers and arrays alike'() {
    for (const value of ['XY', 'X'.repeat(24)]) {
      const bytes = writeJelly([[iri('urn:s'), predicate, { termType: 'literal', value, datatype: XSD_STRING }, null]]);
      const at = bytes.findIndex((_, i) => [...value].every((c, j) => bytes[i + j] === c.charCodeAt(0)));
      assert.ok(at >= 0);
      bytes[at] = 0xc3;
      bytes[at + 1] = 0x28;
      for (const input of [bytes, Buffer.from(bytes)]) assert.throws(() => readJelly(input), /lex_values is not valid UTF-8/);
    }
  },

  'Jelly reuses evicted lookup identifiers across many batches'() {
    // More names, prefixes and datatypes than the tables hold, revisited
    // in a scattered order, so batches evict and resend entries.
    const datatypes = ['urn:t:a', 'urn:t:b', 'urn:t:c'];
    const statements = Array.from({ length: 5000 }, (_, i) => {
      const k = (i * 7919) % 400;
      return [iri(`https://example.org/${k % 6}/s${k}`), iri(`https://example.org/p/${k % 5}`),
        { termType: 'literal', value: String(i), datatype: datatypes[k % 3] }, null];
    });
    const sizes = { maxNameTableSize: 128, maxPrefixTableSize: 8, maxDatatypeTableSize: 2 };
    const messages = [statements.slice(0, 1500), [], statements.slice(1500)];
    assert.deepEqual(readJelly(writeJelly(statements, sizes)).statements, statements);
    const decoded = readJelly(writeJelly(messages, { messages: true, ...sizes }));
    assert.deepEqual(decoded.messages, messages);
    assert.equal(decoded.frames.flat().length, statements.length);
  },
};
