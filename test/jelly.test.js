import { isJellyMessages, readJelly, writeJelly } from '../src/jelly.js';
import { assert } from './helpers.js';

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
};
