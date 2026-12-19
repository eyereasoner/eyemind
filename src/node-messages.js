// Node's incremental RDF Message input. The shared CLI supplies the operation
// to run for each message; this adapter owns only file/HTTP/stdin access.
import { createReadStream, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { rdfMessageFormat } from './formats.js';
import { rdfFormat, servedAs } from './rdf.js';
import { RdfMessageReader } from './messages.js';
import { isJellyMessages } from './jelly.js';
import { decodeYamlLd, YamlLogProbe } from './yaml.js';

const remote = (name) => /^https?:/.test(name);

async function messageFile(name) {
  if (name === '-') return true;
  if (/\.js$/i.test(name)) return false;
  if (rdfMessageFormat(name) === 'ndjson-ld') return true;
  if (rdfMessageFormat(name) === 'cbor-ld') return false;
  if (rdfMessageFormat(name) === 'jelly') return isJellyMessages(readFileSync(name));
  // A YAML-LD stream is a log once a second document opens.
  const yaml = rdfMessageFormat(name) === 'yaml-ld';
  const probe = yaml ? new YamlLogProbe() : new RdfMessageReader({ probe: true });
  const body = yaml ? decodeChunks(createReadStream(name), 'yaml-ld') : createReadStream(name, { encoding: 'utf8' });
  for await (const text of body) {
    probe.write(text);
    if (probe.isLog) return true;
    if (probe.version || probe.hasPayload) return false;
  }
  probe.finish();
  return probe.isLog;
}

// Text decodes across chunk boundaries; YAML-LD requires valid UTF-8.
// Jelly is binary, one character for each byte.
async function* decodeChunks(body, format) {
  const decoder = ['jelly', 'cbor-ld'].includes(format) ? null : new TextDecoder('utf-8', { fatal: format === 'yaml-ld' });
  const decode = (bytes, stream) => format === 'yaml-ld' ? decodeYamlLd(bytes, { decoder, stream }) : decoder.decode(bytes, { stream });
  if (body) for await (const bytes of body) yield decoder ? decode(bytes, true) : Buffer.from(bytes).toString('latin1');
  const tail = decoder ? decode(undefined, false) : '';
  if (tail) yield tail;
}

async function openSource(name) {
  if (name === '-') {
    process.stdin.setEncoding('utf8');
    return { body: process.stdin, base: null };
  }
  if (!remote(name)) {
    const format = rdfMessageFormat(name);
    const body = format === 'yaml-ld' ? decodeChunks(createReadStream(name), format)
      : createReadStream(name, { encoding: format === 'jelly' ? 'latin1' : 'utf8' });
    return { body, base: pathToFileURL(resolve(name)).href, format };
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  let response;
  try {
    response = await fetch(name, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`${name}: HTTP ${response.status}`);
  }
  const mediaType = response.headers.get('content-type')?.split(';')[0].trim();
  servedAs(name, mediaType);
  const format = { 'application/n-triples': 'n-triples', 'application/n-quads': 'n-quads',
    'text/turtle': 'turtle', 'application/trig': 'trig' }[mediaType] ?? rdfFormat(name) ?? rdfMessageFormat(response.url);
  return { body: decodeChunks(response.body, format), base: response.url, format };
}

// A remote input, probed as it arrives: a message log keeps streaming, and
// any other input is read whole, as a background of the messages.
async function remoteInput(name) {
  const source = await openSource(name);
  const chunks = source.body[Symbol.asyncIterator]();
  const seen = [];
  let isLog = source.format === 'jelly' || source.format === 'ndjson-ld' ? true : source.format === 'cbor-ld' ? false : /\.js$/i.test(new URL(name).pathname) ? false : null;
  const probe = source.format === 'yaml-ld' || rdfFormat(name) === 'yaml-ld' ? new YamlLogProbe() : new RdfMessageReader({ probe: true });
  while (isLog === null) {
    const { value, done } = await chunks.next();
    if (done) {
      probe.finish();
      isLog = probe.isLog;
      break;
    }
    seen.push(value);
    probe.write(value);
    if (probe.isLog) isLog = true;
    else if (probe.version || probe.hasPayload) isLog = false;
  }
  async function* rest() {
    yield* seen;
    for (let next = await chunks.next(); !next.done; next = await chunks.next()) yield next.value;
  }
  if (isLog) return { source: { ...source, body: rest() } };
  let text = '';
  for await (const value of rest()) text += value;
  return { text };
}

export async function streamMessages(request, io) {
  try {
    const inputs = [];
    const logs = [];
    for (const [index, name] of request.files.entries()) {
      if (remote(name)) {
        const { source, text } = await remoteInput(name);
        if (source) logs.push({ name, index, source });
        else inputs.push([name, text]);
      } else if (await messageFile(name)) logs.push({ name, index });
      else inputs.push([name, io.readFile(name)]);
    }
    if (!logs.length) throw new Error('--stream-messages needs an RDF Message Log: VERSION "*-messages", an rdfm:MessageLog in RDF/XML, NDJSON-LD (.ndjson), Jelly messages, or several YAML-LD documents (.yamlld)');
    for (const { name, index, source: opened } of logs) {
      const source = opened ?? await openSource(name);
      const scope = request.scope(name, index);
      let code = 0;
      const reader = new RdfMessageReader({ format: source.format ?? rdfMessageFormat(name), base: request.base ?? source.base, scope, loadDocument: request.loadDocument,
        onMessage: (message) => {
          code = request.run(inputs, name, message);
          return code === 0;
        } });
      for await (const text of source.body) {
        reader.write(text);
        if (reader.stopped) break;
      }
      reader.finish();
      if (code) return code;
    }
    return 0;
  } catch (error) {
    io.stderr(`eyemind: ${error.message}\n`);
    return 1;
  }
}
