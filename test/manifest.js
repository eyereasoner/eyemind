// Read and validate RDF test manifest lists and follow their includes.
import { readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { parseRdf } from '../src/rdf.js';
import { write } from '../src/writer.js';

export const MF = 'http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#';
export const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
export const uri = (term) => term?.name === 'iri' ? term.args[0] : null;
const same = (a, b) => write(a) === write(b);

export function mirroredPath(mirror, base, url) {
  if (typeof url !== 'string' || !url.startsWith(base)) throw new Error(`resource outside the cached suite: ${url}`);
  const root = resolve(mirror);
  const path = resolve(root, decodeURIComponent(url.slice(base.length).replace(/#.*$/, '')));
  if (!path.startsWith(root + sep)) throw new Error(`resource escapes the cache: ${url}`);
  return path;
}

export function graph(quads) {
  const index = new Map();
  for (const [s, p, o] of quads) {
    const key = write(s);
    if (!index.has(key)) index.set(key, new Map());
    const properties = index.get(key);
    if (!properties.has(uri(p))) properties.set(uri(p), []);
    if (!properties.get(uri(p)).some((t) => same(t, o))) properties.get(uri(p)).push(o);
  }
  const objects = (s, p) => index.get(write(s))?.get(p) ?? [];
  const one = (s, p) => {
    const values = objects(s, p);
    if (values.length !== 1) throw new Error(`${write(s)} needs one <${p}>, found ${values.length}`);
    return values[0];
  };
  const list = (head) => {
    const items = [], seen = new Set();
    for (let at = head; uri(at) !== RDF + 'nil'; at = one(at, RDF + 'rest')) {
      if (seen.has(write(at))) throw new Error(`cyclic manifest list at ${write(at)}`);
      seen.add(write(at));
      items.push(one(at, RDF + 'first'));
    }
    return items;
  };
  const properties = (s) => [...(index.get(write(s)) ?? new Map())].map(([p, objects]) => [p, objects]);
  return { objects, one, list, properties };
}

export function manifestEntries(roots, local, { allowRepeatedEntries = false } = {}) {
  const active = new Set(), visited = new Set(), ids = new Set(), entries = [];
  const walk = (manifest) => {
    if (active.has(manifest)) throw new Error(`cyclic manifest include: ${manifest}`);
    if (visited.has(manifest)) return;
    active.add(manifest);
    const { quads } = parseRdf(readFileSync(local(manifest), 'utf8'), { format: 'turtle', base: manifest, scope: manifest });
    const g = graph(quads);
    const includes = (head) => uri(head) && uri(head) !== RDF + 'nil' &&
      !g.objects(head, RDF + 'first').length && !g.objects(head, RDF + 'rest').length ? [head] : g.list(head);
    const lists = new Set();
    for (const [subject, p, o] of quads) {
      const predicate = uri(p);
      if (predicate !== MF + 'include' && predicate !== MF + 'entries') continue;
      const key = [subject, p, o].map((term) => write(term)).join(' ');
      if (lists.has(key)) continue;
      lists.add(key);
      if (predicate === MF + 'include') {
        for (const item of includes(o)) {
          if (!uri(item)) throw new Error(`invalid include in ${manifest}: ${write(item)}`);
          walk(uri(item));
        }
      } else {
        for (const entry of g.list(o)) {
          const id = uri(entry);
          if (!id || (!allowRepeatedEntries && ids.has(id))) throw new Error(`invalid or duplicate test ID in ${manifest}: ${write(entry)}`);
          ids.add(id);
          entries.push({ manifest, entry, id, ...g });
        }
      }
    }
    active.delete(manifest);
    visited.add(manifest);
  };
  roots.forEach(walk);
  if (!entries.length) throw new Error(`no test entries in ${roots.join(', ')}`);
  return entries;
}
