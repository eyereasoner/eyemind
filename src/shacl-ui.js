// SHACL 1.2 UI orderings of a shapes graph: the presentation order of the
// property shapes and property groups of a node shape, the precedence of
// the property shapes that have a property role, and the columns of a
// shui:ValueTableViewer. Members are ordered by the numeric value of
// sh:order; those without one, absent shui:defaultOrder, come last; ties
// go by label and then by identifier.
// https://www.w3.org/TR/shacl12-ui/
import { DEFAULT_GRAPH } from './rdf.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';

const SH = 'http://www.w3.org/ns/shacl#';
const SHUI = 'http://www.w3.org/ns/shacl-ui/';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const RDFS = 'http://www.w3.org/2000/01/rdf-schema#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';

// An ordering of shapes: context is 'presentation' (of nodeShape),
// 'role' (the property shapes of nodeShape with role, by precedence) or
// 'columns' (of the ValueTableViewer propertyShape). A presentation entry
// is a property shape or { group, members } for a property group.
export function shaclOrder(quads, { context, nodeShape, propertyShape, role }) {
  const index = new Map();
  for (const [s, p, o, g] of quads) {
    if (write(g) !== write(DEFAULT_GRAPH)) continue;
    const properties = index.get(write(s)) ?? new Map();
    index.set(write(s), properties);
    if (!properties.has(p.args[0])) properties.set(p.args[0], []);
    properties.get(p.args[0]).push(o);
  }
  const values = (s, p) => index.get(write(s))?.get(p) ?? [];
  const one = (s, p) => values(s, p)[0];
  const number = (t) => {
    if (typeof t === 'bigint') return Number(t);
    if (t instanceof Struct && t.name === 'literal' && [XSD + 'decimal', XSD + 'integer'].includes(t.args[1]?.args?.[0])) return Number(t.args[0]);
    return null;
  };
  const defaults = [...index.values()].flatMap((m) => m.get(SHUI + 'defaultOrder') ?? []).map(number).filter((n) => n !== null);
  const label = (t) => {
    const l = one(t, SH + 'name') ?? one(t, RDFS + 'label');
    return l instanceof Struct && l.name === 'literal' ? l.args[0] : '';
  };
  const id = (t) => (t instanceof Struct && t.name === 'iri' ? t.args[0] : write(t));
  // A sequence by effective order, those without one last, then by label and identifier.
  const sorted = (members, orderOf) => members.map((t) => ({ t, order: orderOf(t) })).sort((a, b) =>
    (a.order === null) - (b.order === null) || (a.order ?? 0) - (b.order ?? 0) || label(a.t).localeCompare(label(b.t)) || id(a.t).localeCompare(id(b.t))).map((e) => e.t);
  const effective = (t) => number(one(t, SH + 'order')) ?? defaults[0] ?? null;
  const shapesOf = (shape) => {
    if (!shape) throw new EyemindError('a SHACL UI ordering needs a shape');
    return [...new Map(values(shape, SH + 'property').map((t) => [write(t), t])).values()];
  };

  // Property groups nest by shui:parentGroup, unless the chain is a cycle.
  const parentOf = (group) => {
    const seen = new Set([write(group)]);
    for (let at = one(group, SHUI + 'parentGroup'); at; at = one(at, SHUI + 'parentGroup')) {
      if (seen.has(write(at))) return null;
      seen.add(write(at));
    }
    return one(group, SHUI + 'parentGroup') ?? null;
  };
  const presentation = (shape) => {
    const properties = shapesOf(shape), children = new Map(), top = [];
    const place = (member, group) => {
      if (!group) return top.push(member);
      const key = write(group);
      if (!children.has(key)) { children.set(key, []); place(group, parentOf(group)); }
      children.get(key).push(member);
    };
    for (const p of properties) place(p, one(p, SH + 'group') ?? null);
    const entry = (t) => (children.has(write(t)) ? { group: t, members: sorted([...new Map(children.get(write(t)).map((m) => [write(m), m])).values()], effective).map(entry) } : t);
    return sorted([...new Map(top.map((m) => [write(m), m])).values()], effective).map(entry);
  };

  if (context === 'presentation') return presentation(nodeShape);
  if (context === 'columns') return presentation(one(propertyShape, SH + 'node'));
  if (context === 'role') {
    // Qualified role annotations, by their own sh:order, come before direct ones.
    const roleKey = write(role), qualified = [], direct = [];
    for (const p of shapesOf(nodeShape)) for (const r of values(p, SHUI + 'propertyRole')) {
      if (write(r) === roleKey) {
        const annotations = [...index.keys()].filter((k) => (index.get(k).get(RDF + 'reifies') ?? []).some((t) =>
          write(t) === write(new Struct('triple', [p, new Struct('iri', [SHUI + 'propertyRole']), r]))));
        const order = annotations.map((k) => number(index.get(k).get(SH + 'order')?.[0])).find((n) => n !== null && n !== undefined);
        (order === undefined ? direct : qualified).push({ t: p, order: order ?? effective(p) });
      } else if (values(r, SHUI + 'propertyRole').some((x) => write(x) === roleKey)) qualified.push({ t: p, order: number(one(r, SH + 'order')) });
    }
    return [...sorted(qualified.map((q) => q.t), (t) => qualified.find((q) => q.t === t).order),
      ...sorted(direct.map((d) => d.t), (t) => direct.find((d) => d.t === t).order)];
  }
  throw new EyemindError(`unknown SHACL UI ordering context ${context}`);
}
