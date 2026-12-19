// What the program loader and the command line need from Node: files, and
// syntax errors with their line.
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { EyemindError } from './terms.js';
import { rdfFormat, servedAs } from './rdf.js';
import { YamlLdError, decodeYamlLd } from './yaml.js';

const isUrl = (name) => /^https?:\/\//i.test(name);

// The media types an input URL without an extension is asked for, most
// preferred first.
const ACCEPT = 'text/turtle, application/trig;q=0.9, application/n-triples;q=0.9, application/n-quads;q=0.9, ' +
  'application/ld+json;q=0.8, application/rdf+xml;q=0.8, text/n3;q=0.7, application/ld+yaml;q=0.6, application/cbor;q=0.5, */*;q=0.1';

// The inputs read from URLs in this run, each fetched once: its text and the
// URL it was finally served from, the base of its relative IRIs.
const fetched = new Map();

// An input URL's text, fetched before compilation like any remote document.
// A Jelly stream is binary: one character per byte, as for a Jelly file.
function readUrl(url) {
  if (fetched.has(url)) return fetched.get(url);
  let document;
  if (process.env.EYEMIND_N3_DOCUMENTS) {
    const saved = savedDocument(url);
    document = { body: Buffer.from(saved.text, 'utf8'), url, type: saved.type ?? null };
  } else {
    try {
      document = fetchDocument(url, /\.[A-Za-z0-9]+$/.test(new URL(url).pathname) ? null : ACCEPT);
    } catch (error) {
      throw new EyemindError(`${url}: ${error.message}`);
    }
  }
  servedAs(url, document.type);
  const format = rdfFormat(url);
  const text = format === 'yaml-ld' ? decodeYamlLd(document.body) : document.body.toString(['jelly', 'cbor-ld'].includes(format) ? 'latin1' : 'utf8');
  const result = { text, url: document.url };
  fetched.set(url, result);
  return result;
}

// The test suite pins remote inputs. A missing fixture is an error, so an
// offline run can never silently fall back to the network.
function savedDocument(iri) {
  const fixtures = JSON.parse(readFileSync(process.env.EYEMIND_N3_DOCUMENTS, 'utf8'));
  const document = fixtures[iri.replace(/#.*$/, '')];
  if (!document) throw new EyemindError(`no saved N3 document for ${iri}`);
  if (document.error !== undefined) throw new EyemindError(document.error);
  if (typeof document.text !== 'string') throw new EyemindError(`invalid saved N3 document for ${iri}`);
  return document;
}

// A YAML-LD file's text, which must be UTF-8.
function yamlFile(path) {
  try {
    return decodeYamlLd(readFileSync(path));
  } catch (error) {
    if (error instanceof YamlLdError) throw new YamlLdError(`${path}: ${error.message}`, error.code);
    throw error;
  }
}

export const nodeIO = {
  // A Jelly file is binary: read as one character per byte, which jelly.js
  // takes back as bytes.
  // An HTTP(S) URL is read too, as a file is.
  // YAML-LD is UTF-8 only; other text is read as UTF-8, Jelly as bytes.
  readFile: (path) => isUrl(path) ? readUrl(path).text
    : /\.yamlld$/i.test(path) ? yamlFile(path) : readFileSync(path, ['jelly', 'cbor-ld'].includes(rdfFormat(path)) ? 'latin1' : 'utf8'),
  // The loader is synchronous. Fetch in a child before compilation, with
  // bounds on its time and output; no I/O happens during proof checking.
  readDocument(iri) {
    if (!/^https?:/.test(iri)) throw new EyemindError('a remote document needs an HTTP or HTTPS IRI');
    if (process.env.EYEMIND_N3_DOCUMENTS) {
      const saved = savedDocument(iri);
      servedAs(iri, saved.type);
      return saved.text;
    }
    const document = fetchDocument(iri);
    servedAs(iri, document.type);
    const format = rdfFormat(iri);
    return format === 'yaml-ld' ? decodeYamlLd(document.body) : document.body.toString(format === 'cbor-ld' ? 'latin1' : 'utf8');
  },
  // SERVICE: the SPARQL JSON results an endpoint gives for a query, asked
  // for by the SPARQL protocol's GET request.
  queryEndpoint(endpoint, query) {
    if (!/^https?:/.test(endpoint)) throw new EyemindError(`SERVICE <${endpoint}>: an endpoint needs an HTTP or HTTPS IRI`);
    const url = `${endpoint}${endpoint.includes('?') ? '&' : '?'}query=${encodeURIComponent(query)}`;
    try {
      return fetchText(url, 'application/sparql-results+json');
    } catch (error) {
      throw new EyemindError(`SERVICE <${endpoint}>: ${error.message}`);
    }
  },
  // The base IRI of a file, against which its relative IRIs resolve; that
  // of a URL is the one it was finally served from.
  fileIri: (path) => (path === '<stdin>' ? null
    : isUrl(path) ? (fetched.get(path)?.url ?? path).replace(/#.*$/, '') : pathToFileURL(resolve(path)).href),
  checkSyntax(source, filename) {
    try {
      // Parsed only, never run: a script with the program's source.
      new vm.Script(source, { filename }); // eslint-disable-line no-new
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      const match = String(error.stack).match(/:(\d+)\n/);
      const where = match ? `line ${match[1]}: ` : '';
      throw new EyemindError(`${where}${error.message}`);
    }
  },
};

// The text of a URL.
const fetchText = (url, accept = null) => fetchDocument(url, accept).body.toString('utf8');

// A URL's bytes, the URL it was finally served from and its media type,
// fetched in a child with bounds on its time and output, and with an Accept
// header when one is given. The child writes the URL and type as one JSON
// line before the body.
function fetchDocument(url, accept = null) {
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', `
    try {
      const headers = process.argv[2] ? { accept: process.argv[2] } : {};
      const response = await fetch(process.argv[1], { headers, signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      process.stdout.write(JSON.stringify({ url: response.url, type: response.headers.get('content-type') }) + '\\n');
      let size = 0;
      for await (const chunk of response.body) {
        size += chunk.byteLength;
        if (size > 16 * 1024 * 1024) throw new Error('document exceeds 16 MiB');
        process.stdout.write(chunk);
      }
    } catch (error) {
      process.stderr.write(error.message);
      process.exitCode = 1;
    }
  `, url, accept ?? ''], { timeout: 11000, maxBuffer: 16 * 1024 * 1024 + 4096 });
  if (child.error || child.status !== 0) throw new EyemindError(child.error?.message ?? child.stderr.toString('utf8').trim());
  const newline = child.stdout.indexOf(10);
  const { url: served, type } = JSON.parse(child.stdout.subarray(0, newline).toString('utf8'));
  return { body: child.stdout.subarray(newline + 1), url: served, type };
}
