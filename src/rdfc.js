// RDF Dataset Canonicalization (RDFC-1.0, W3C Recommendation): the blank
// nodes of a dataset get canonical identifiers c14n0, c14n1, ... from the
// hashes of the quads around them, so that isomorphic datasets serialize as
// the same canonical N-Quads. https://www.w3.org/TR/rdf-canon/
//
// A dataset can be crafted to make the N-degree hashing take exponential
// time; a blank node whose N-degree hash is computed more often than the work
// limit allows stops the algorithm with an error.
import { DIGESTS, utf8 } from './digest.js';
import { DEFAULT_GRAPH, writeRdf } from './rdf.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';

const blank = (t) => t instanceof Struct && ((t.name === 'bnode' && t.args.length === 2) || (t.name === 'skolem' && t.args.length === 3));

// An identifier issuer: a prefix and the identifiers issued, in order.
class Issuer {
  constructor(prefix, issued = new Map()) {
    this.prefix = prefix;
    this.issued = issued;
  }

  issue(id) {
    if (!this.issued.has(id)) this.issued.set(id, `${this.prefix}${this.issued.size}`);
    return this.issued.get(id);
  }

  copy() {
    return new Issuer(this.prefix, new Map(this.issued));
  }
}

// Canonicalize quads, [S, P, O, G] eyemind terms: { nquads, issued }, the
// canonical N-Quads text and a Map from each blank node's write() key to its
// canonical identifier. hash is 'sha256' (the default) or 'sha384'; workFactor
// bounds the N-degree hashes of a blank node by the number of blank nodes
// raised to it.
export function canonicalize(quads, { hash = 'sha256', workFactor = 2 } = {}) {
  const digest = DIGESTS.get(hash);
  if (!digest || !['sha256', 'sha384'].includes(hash)) throw new EyemindError(`RDFC-1.0 hashes with sha256 or sha384, not ${hash}`);
  const h = (text) => digest(utf8(text));
  quads = [...new Map(quads.map((q) => [q.map((t) => (t === DEFAULT_GRAPH ? '' : write(t))).join(' '), q])).values()];
  // The blank node identifiers of a term, also inside a triple term.
  const ids = (t, out = []) => {
    if (blank(t)) out.push(write(t));
    else if (t instanceof Struct && t.name === 'triple') for (const a of t.args) ids(a, out);
    return out;
  };
  const quadsOf = new Map();
  for (const q of quads) {
    for (const id of new Set(q.flatMap((t) => (t === DEFAULT_GRAPH ? [] : ids(t))))) {
      if (!quadsOf.has(id)) quadsOf.set(id, []);
      quadsOf.get(id).push(q);
    }
  }
  // A quad as canonical N-Quads, each blank node named by label(id).
  const nquad = (q, label) => writeRdf([q], { format: 'n-quads', blankLabel: (t) => label(write(t)) });
  const canonical = new Issuer('c14n');
  const firstDegree = new Map();
  const hashFirstDegree = (id) => {
    if (!firstDegree.has(id)) {
      firstDegree.set(id, h(quadsOf.get(id).map((q) => nquad(q, (other) => (other === id ? 'a' : 'z'))).sort(codePointOrder).join('')));
    }
    return firstDegree.get(id);
  };
  const hashRelated = (related, q, issuer, position) => {
    const id = canonical.issued.get(related) ?? issuer.issued.get(related) ?? hashFirstDegree(related);
    return h(`${position}${position === 'g' ? '' : `<${q[1].args[0]}>`}${canonical.issued.has(related) || issuer.issued.has(related) ? `_:${id}` : id}`);
  };
  const limit = Math.max(1, quadsOf.size) ** workFactor;
  const calls = new Map();
  const hashNDegree = (id, issuer) => {
    calls.set(id, (calls.get(id) ?? 0) + 1);
    if (calls.get(id) > limit) throw new EyemindError(`RDFC-1.0 stopped: the blank nodes need more N-degree hashing than the work limit of ${limit} per node allows`);
    const byHash = new Map();
    for (const q of quadsOf.get(id)) {
      for (const [k, position] of [[0, 's'], [2, 'o'], [3, 'g']]) {
        if (!blank(q[k]) || write(q[k]) === id) continue;
        const related = write(q[k]);
        const key = hashRelated(related, q, issuer, position);
        if (!byHash.has(key)) byHash.set(key, []);
        byHash.get(key).push(related);
      }
    }
    let data = '';
    for (const key of [...byHash.keys()].sort()) {
      data += key;
      let chosenPath = '', chosenIssuer = null;
      for (const permutation of permutations(byHash.get(key))) {
        let issuerCopy = issuer.copy(), path = '';
        const recursion = [];
        const worse = () => chosenPath !== '' && path.length >= chosenPath.length && path > chosenPath;
        let skip = false;
        for (const related of permutation) {
          if (canonical.issued.has(related)) path += `_:${canonical.issued.get(related)}`;
          else {
            if (!issuerCopy.issued.has(related)) recursion.push(related);
            path += `_:${issuerCopy.issue(related)}`;
          }
          if (worse()) {
            skip = true;
            break;
          }
        }
        if (skip) continue;
        for (const related of recursion) {
          const result = hashNDegree(related, issuerCopy);
          path += `_:${issuerCopy.issue(related)}<${result.hash}>`;
          issuerCopy = result.issuer;
          if (worse()) {
            skip = true;
            break;
          }
        }
        if (skip) continue;
        if (chosenPath === '' || path < chosenPath) {
          chosenPath = path;
          chosenIssuer = issuerCopy;
        }
      }
      data += chosenPath;
      issuer = chosenIssuer;
    }
    return { hash: h(data), issuer };
  };
  // Blank nodes whose first-degree hash is unique are named in hash order;
  // the others by their N-degree hashes.
  const byFirst = new Map();
  for (const id of quadsOf.keys()) {
    const key = hashFirstDegree(id);
    if (!byFirst.has(key)) byFirst.set(key, []);
    byFirst.get(key).push(id);
  }
  const shared = [];
  for (const key of [...byFirst.keys()].sort()) {
    const nodes = byFirst.get(key);
    if (nodes.length === 1) canonical.issue(nodes[0]);
    else shared.push(nodes);
  }
  for (const nodes of shared) {
    const results = [];
    for (const id of nodes) {
      if (canonical.issued.has(id)) continue;
      const issuer = new Issuer('b');
      issuer.issue(id);
      results.push(hashNDegree(id, issuer));
    }
    results.sort((a, b) => (a.hash < b.hash ? -1 : a.hash > b.hash ? 1 : 0));
    for (const { issuer } of results) for (const id of issuer.issued.keys()) canonical.issue(id);
  }
  const nquads = quads.map((q) => nquad(q, (id) => canonical.issued.get(id))).sort(codePointOrder).join('');
  return { nquads, issued: canonical.issued };
}

// Text in Unicode code point order, as RDFC-1.0 sorts N-Quads; JavaScript
// compares UTF-16 code units, which put U+E000 to U+FFFF after astral ones.
function codePointOrder(a, b) {
  for (let i = 0, j = 0; i < a.length && j < b.length;) {
    const x = a.codePointAt(i), y = b.codePointAt(j);
    if (x !== y) return x - y;
    i += x > 0xffff ? 2 : 1;
    j += y > 0xffff ? 2 : 1;
  }
  return a.length - b.length;
}

// The permutations of a list, each once.
function* permutations(items) {
  if (items.length <= 1) {
    yield items;
    return;
  }
  for (let i = 0; i < items.length; i++) {
    for (const rest of permutations([...items.slice(0, i), ...items.slice(i + 1)])) yield [items[i], ...rest];
  }
}
