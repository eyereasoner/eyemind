// CBOR-LD 1.0, WD 27 July 2026, registry entries 0 and 1. The compressed
// interoperability vectors were produced with digitalbazaar/cborld at
// 48bac5a57fe629c7a2271d7ca3be67a6f8f026e9, with the contexts below.
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { readCbor, writeCbor, CborTag } from '../src/cbor.js';
import { decodeCborLd, encodeCborLd } from '../src/cbor-ld.js';
import { parseRdf, writeRdf, rdfFormat, servedAs } from '../src/rdf.js';
import { LS_JSONLD_CONTEXT, LS_JSONLD_CONTEXT_URL } from '../src/jsonld-rules.js';
import { ROOT, assert, cli, command, isomorphic } from './helpers.js';

const fromHex = (hex) => Buffer.from(hex, 'hex');
const lsLoader = (url) => {
  assert.equal(url, LS_JSONLD_CONTEXT_URL);
  return { document: LS_JSONLD_CONTEXT, documentUrl: url };
};

export const tests = {
  'CBOR codecs read the RFC 8949 integer, float, bytes, strings, array and map representations'() {
    for (const [hex, value] of [
      ['00', 0], ['1818', 24], ['190100', 256], ['1a00010000', 65536], ['1b000000e8d4a51000', 1000000000000],
      ['20', -1], ['3863', -100], ['f93e00', 1.5], ['fa47c35000', 100000], ['fb3ff199999999999a', 1.1],
      ['f4', false], ['f5', true], ['f6', null], ['4401020304', Uint8Array.of(1, 2, 3, 4)], ['64f0908591', '𐅑'],
      ['8301820203820405', [1, [2, 3], [4, 5]]], ['a26161016162820203', new Map([['a', 1], ['b', [2, 3]]])],
      ['9f018202039f0405ffff', [1, [2, 3], [4, 5]]], ['7f657374726561646d696e67ff', 'streaming'],
      ['5f420102420304ff', Uint8Array.of(1, 2, 3, 4)], ['bf6161016162820203ff', new Map([['a', 1], ['b', [2, 3]]])],
    ]) {
      assert.deepEqual(readCbor(fromHex(hex)), value, hex);
      assert.deepEqual(readCbor(writeCbor(value)), value, hex);
    }
    assert.equal(Buffer.from(writeCbor(-0)).toString('hex'), 'f98000');
    assert.ok(Object.is(readCbor(fromHex('f98000')), -0));
  },

  'CBOR-LD registry entry 0 is binary JSON-LD and entry 1 has the standard term IDs'() {
    assert.equal(Buffer.from(encodeCborLd({}, { registryEntryId: 0 })).toString('hex'), 'd9cb1d8200a0');
    assert.equal(Buffer.from(encodeCborLd({})).toString('hex'), 'd9cb1d8201a0');
    const document = { '@context': { ex: 'https://example.org/', name: 'ex:name' }, '@id': 'https://example.org/a', name: 'Alice' };
    const expected = 'd9cb1d8201a300a26265787468747470733a2f2f6578616d706c652e6f72672f646e616d656765783a6e616d650482026d6578616d706c652e6f72672f61186665416c696365';
    assert.deepEqual(decodeCborLd(fromHex(expected)), document);
    assert.equal(Buffer.from(encodeCborLd(document)).toString('hex'), expected);
    const diverse = { '@id': 'https://example.org/s', 'https://example.org/p': [1, -24, null, false, 1.5, 'é\n𐅑', { '@value': 'a' }] };
    for (const registryEntryId of [0, 1]) assert.deepEqual(decodeCborLd(encodeCborLd(diverse, { registryEntryId })), diverse);
  },

  'CBOR-LD interoperates with the default compressed URL, date, datetime and multibase codecs'() {
    const url = 'urn:eyemind:cborld-test:context';
    const context = { '@context': { ex: 'https://example.org/', xsd: 'http://www.w3.org/2001/XMLSchema#',
      birth: { '@id': 'ex:birth', '@type': 'xsd:date' }, ts: { '@id': 'ex:ts', '@type': 'xsd:dateTime' },
      key: { '@id': 'ex:key', '@type': 'https://w3id.org/security#multibase' }, url: { '@id': 'ex:url', '@type': '@id' } } };
    const loadDocument = (iri) => { assert.equal(iri, url); return { document: context, documentUrl: iri }; };
    const document = { '@context': url, '@id': 'https://example.org/a', birth: '1969-12-31', ts: '2026-07-27T00:00:00.001Z',
      key: ['zLdp', 'uAQID', 'MAQID'], url: ['did:key:zLdp#zLdq', 'data:text/plain;base64,AQID', 'http://e/x', 'urn:uuid:75EF3FCC-9AE3-11EB-8E3E-10BF48838A41'] };
    const expected = fromHex('d9cb1d8201a600781f75726e3a6579656d696e643a63626f726c642d746573743a636f6e746578740482026d6578616d706c652e6f72672f6118643a0001517f186983447a0102034475010203444d010203186a821a6a669f8001186d8483190401430102034301020483046a746578742f706c61696e43010203820163652f788203782437354546334643432d394145332d313145422d384533452d313042463438383338413431');
    assert.deepEqual(decodeCborLd(expected, { loadDocument }), document);
    assert.deepEqual(readCbor(encodeCborLd(document, { loadDocument })), readCbor(expected));
    const dates = { '@context': context['@context'], birth: '2026-07-27+02:00', ts: '1969-12-31T23:59:59.001Z' };
    assert.deepEqual(decodeCborLd(encodeCborLd(dates)), dates);
  },

  'CBOR-LD scopes contexts before reading the term IDs of a node'() {
    const document = { '@context': { ex: 'https://example.org/', A: { '@id': 'ex:A', '@context': { label: 'ex:label' } },
      nested: { '@id': 'ex:nested', '@context': { name: 'ex:name' } } }, '@type': 'A', label: 'hi', nested: { name: 'n' } };
    const expected = fromHex('d9cb1d8201a400a36141a2634069646465783a416840636f6e74657874a1656c6162656c6865783a6c6162656c6265787468747470733a2f2f6578616d706c652e6f72672f666e6573746564a2634069646965783a6e65737465646840636f6e74657874a1646e616d656765783a6e616d650218641868a1186c616e186a626869');
    assert.deepEqual(decodeCborLd(expected), document);
    assert.deepEqual(readCbor(encodeCborLd(document)), readCbor(expected));
    const nested = { '@context': { ex: 'https://example.org/', p: { '@id': 'ex:p', '@context': { '@propagate': false, x: '@id' } }, x: 'ex:x' },
      p: { x: 'https://example.org/s', q: { x: 'https://example.org/s' } } };
    assert.deepEqual(decodeCborLd(encodeCborLd(nested)), nested);
    const contexts = { 'urn:ctx:a': { '@context': { z: 'https://e/z', ex: 'https://e/' } },
      'urn:ctx:b': { '@context': { '@import': 'urn:ctx:a', a: 'ex:a', z: 'ex:z' } } };
    const loadDocument = (url) => ({ document: contexts[url], documentUrl: url });
    const imported = { '@context': 'urn:ctx:b', a: 'a', z: 'z' };
    const importedBytes = fromHex('d9cb1d8201a3006975726e3a6374783a621866617a186a6161');
    assert.deepEqual(decodeCborLd(importedBytes, { loadDocument }), imported);
    assert.deepEqual(readCbor(encodeCborLd(imported, { loadDocument })), readCbor(importedBytes));
    const invalid = { '@context': [{ '@protected': true, name: 'https://e/name' }, { name: 'https://e/other' }], name: 'x' };
    assert.throws(() => encodeCborLd(invalid), /redefinition of protected term name/);
  },

  'CBOR-LD refuses truncated, malformed or unsupported binary inputs'() {
    for (const [hex, message] of [
      ['a0', /expected CBOR tag/], ['d9cb1d81a0', /payload structure/], ['d9cb1d8202a0', /unsupported CBOR-LD registry entry 2/],
      ['d9cb1d8201a11864', /truncated/], ['d9cb1d8201a1186400', /unknown compressed term/],
      ['d9cb1d8200a201000101', /duplicate CBOR map key/], ['d9cb1d8200a16161c2', /truncated/],
      ['d9cb1d8200a16161f97c00', /outside the JSON data model/], ['d9cb1d8201a101a0', /invalid encoded context/],
      ['d9cb1d8200a0ff', /trailing bytes/], ['d9cb1d8200a1616161ff', /invalid UTF-8/],
    ]) assert.throws(() => decodeCborLd(fromHex(hex)), message, hex);
    assert.throws(() => encodeCborLd({}, { registryEntryId: 2 }), /unsupported CBOR-LD registry entry/);
    assert.throws(() => decodeCborLd(writeCbor(new CborTag(51997, [1, new Map([[4, [42, 'x']]])]))), /unknown compressed URL prefix/);
  },

  'CBOR-LD RDF data and Logic Script programs run through their normal entry points'() {
    const document = { '@context': { ex: 'http://example.org/' }, '@id': 'ex:s', 'ex:p': [{ '@id': 'ex:o' }, 42, true, 'é'] };
    const quads = parseRdf(JSON.stringify(document), { format: 'json-ld' }).quads;
    assert.equal(rdfFormat('data.cborld'), 'cbor-ld');
    assert.equal(rdfFormat('data.cbor'), 'cbor-ld');
    servedAs('https://example.org/document', 'application/cbor');
    assert.equal(rdfFormat('https://example.org/document'), 'cbor-ld');
    for (const registryEntryId of [0, 1]) {
      assert.ok(isomorphic(parseRdf(encodeCborLd(document, { registryEntryId }), { format: 'cbor-ld' }).quads, quads));
      assert.ok(isomorphic(parseRdf(writeRdf(quads, { format: 'cbor-ld', registryEntryId }), { format: 'cbor-ld' }).quads, quads));
    }
    const dir = mkdtempSync(join(tmpdir(), 'eyemind-cbor-ld-'));
    const program = join(dir, 'socrates.cborld');
    const data = 'examples/data/socrates.jsonld';
    writeFileSync(program, encodeCborLd(readFileSync('examples/socrates.jsonld', 'utf8'), { loadDocument: lsLoader }));
    const expected = command(['examples/socrates.jsonld', data]);
    assert.equal(command([program, data]).stdout, expected.stdout);
    const result = cli(['--to', 'cbor-ld', program, data]);
    assert.equal(result.code, 0, result.stderr);
    assert.ok(isomorphic(parseRdf(result.stdout, { format: 'cbor-ld' }).quads, parseRdf(expected.stdout, { format: 'json-ld' }).quads));
    const compiled = cli(['--program', '--to', 'cbor-ld', program, data]);
    assert.equal(compiled.code, 0, compiled.stderr);
    assert.equal(decodeCborLd(compiled.stdout, { loadDocument: lsLoader })['@type'], 'Program');
    const proof = join(dir, 'proof.cborld');
    const proved = cli(['--proof', '--to', 'cbor-ld', program, data]);
    assert.equal(proved.code, 0, proved.stderr);
    writeFileSync(proof, Buffer.from(proved.stdout, 'latin1'));
    assert.match(command(['--check-proof', proof, program, data]).stdout, /verdict\('checked'\)/);
    assert.match(command(['--check-proof', '-', program, data], Buffer.from(proved.stdout, 'latin1')).stdout, /verdict\('checked'\)/);
    const checked = cli(['--check-proof', proof, '--to', 'cbor-ld', program, data]);
    assert.equal(checked.code, 0, checked.stderr);
    assert.equal(decodeCborLd(checked.stdout, { loadDocument: lsLoader }).valid, true);
    const forged = decodeCborLd(proved.stdout, { loadDocument: lsLoader });
    forged.statements = forged.statements.filter((statement) => statement['@type'] !== 'Claim');
    writeFileSync(proof, encodeCborLd(forged, { loadDocument: lsLoader }));
    assert.equal(command(['--check-proof', proof, program, data]).code, 2);
  },

  async 'CBOR-LD URLs read binary documents and their binary remote contexts by media type'() {
    const context = { '@context': { ex: 'https://example.org/', name: 'ex:name' } };
    const contextBytes = encodeCborLd(context, { registryEntryId: 0 });
    let data;
    const server = createServer((req, res) => {
      res.writeHead(200, { 'content-type': 'application/cbor' });
      res.end(req.url === '/context' ? contextBytes : data);
    });
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const url = `http://127.0.0.1:${server.address().port}`;
    const document = { '@context': `${url}/context`, '@id': 'ex:s', name: 'é' };
    data = encodeCborLd(document, { loadDocument: (iri) => ({ document: context, documentUrl: iri }) });
    try {
      const result = await new Promise((resolve) => execFile(process.execPath,
        [join(ROOT, 'bin/eyemind.js'), '--all', '--to', 'json-ld', `${url}/document`], { timeout: 15000 },
        (error, stdout, stderr) => resolve({ code: error?.code ?? 0, stdout, stderr })));
      assert.equal(result.code, 0, result.stderr);
      assert.ok(isomorphic(parseRdf(result.stdout, { format: 'json-ld' }).quads,
        parseRdf('<https://example.org/s> <https://example.org/name> "é" .', { format: 'n-triples' }).quads));
    } finally {
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    }
  },
};
