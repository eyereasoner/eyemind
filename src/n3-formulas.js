// One way to write each formula that a Notation3 document states. Two formulas
// are the same term when a one-to-one renaming of their own blank nodes and
// variables makes their triples equal, in any order (N3-SPEC Section 4). A
// later one is replaced by the first, so that unification finds them equal.

// The scopes of a quoted formula and the formulas inside it.
export function graphScopes(t, out = new Set()) {
  if (t.t === 'graph') out.add(t.scope);
  for (const part of partsOf(t)) graphScopes(part, out);
  return out;
}

const spo = (x) => [x.s, x.p, x.o];
const partsOf = (t) => (t.t === 'graph' ? t.triples.flatMap(spo) : t.t === 'list' ? t.items : t.t === 'triple' ? spo(t) : []);
const name = (t) => `${t.t}:${t.t === 'bnode' ? `${t.scope}:` : ''}${t.v}`;
const isLocal = (t, scopes) => (t.t === 'bnode' || t.t === 'var') && scopes.has(t.scope);

// Whether a formula says everything itself: a variable of the document or of
// a rule around it can still take another value.
const isClosed = (t, scopes) => (t.t === 'var' ? scopes.has(t.scope) : t.t === 'witness' ? !t.deps.length : partsOf(t).every((part) => isClosed(part, scopes)));

// How many ways to pair triples to try before two formulas count as different.
const MATCH_STEPS = 100000;
const COLOUR_ROUNDS = 8;

// A function that gives the first formula stated that is the same as its
// argument. text writes a term that is no formula's own.
export function sameFormulas(text) {
  const known = new Map();

  // The text of a term with every local name left out, or shown as show says:
  // equal for formulas that are the same, and seldom for others.
  const shape = (t, scopes, show = (local) => local.t) => {
    if (isLocal(t, scopes)) return show(t);
    if (t.t === 'graph') return `{${[...new Set(t.triples.map((x) => shape({ ...x, t: 'triple' }, scopes, show)))].sort().join(' ')}}`;
    const parts = partsOf(t).map((part) => shape(part, scopes, show)).join(' ');
    return t.t === 'list' ? `(${parts})` : t.t === 'triple' ? `<${parts}>` : text(t);
  };

  // What tells the locals of a formula apart: the triples around each, in
  // rounds that look one step further. ids numbers what they say.
  function colours(formula, scopes, ids) {
    const locals = (t) => (isLocal(t, scopes) ? [name(t)] : partsOf(t).flatMap(locals));
    const triples = formula.triples.map((x) => ({ triple: { ...x, t: 'triple' }, names: [...new Set(spo(x).flatMap(locals))] }));
    let colour = new Map(triples.flatMap(({ names }) => names).map((local) => [local, local.slice(0, 1)]));
    for (let round = 0, count = 0; round < COLOUR_ROUNDS; round++) {
      const around = new Map([...colour].map(([local, before]) => [local, [before]]));
      for (const { triple, names } of triples) {
        for (const local of names) around.get(local).push(shape(triple, scopes, (t) => (name(t) === local ? '*' : colour.get(name(t)))));
      }
      colour = new Map([...around].map(([local, [before, ...texts]]) => {
        const text = JSON.stringify([before, ...texts.sort()]);
        if (!ids.has(text)) ids.set(text, `${local.slice(0, 1)}${ids.size}`);
        return [local, ids.get(text)];
      }));
      const distinct = new Set(colour.values()).size;
      if (distinct === count) break;
      count = distinct;
    }
    return (t) => colour.get(name(t));
  }

  // The triples of a formula, by shape.
  const byShape = (t, scopes, show) => {
    const groups = new Map();
    for (const x of t.triples) {
      const triple = { ...x, t: 'triple' }, key = shape(triple, scopes, show);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(triple);
    }
    return groups;
  };

  // Whether a renaming makes two formulas equal. The agenda, a linked list,
  // holds pairs of terms and pairs of groups of triples still to match, from
  // the triple at of the first group on. The other ways to pair that triple
  // are a choice to come back to.
  function same(a, b, aScopes, bScopes) {
    const ids = new Map(), aShow = colours(a, aScopes, ids), bShow = colours(b, bScopes, ids);
    const there = new Map(), back = new Map(), trail = [], choices = [];
    let agenda = { x: a, y: b, next: null }, steps = 0;
    // Take the first pair off the agenda; false when it cannot match.
    const step = () => {
      const { x, y, next } = agenda;
      if (Array.isArray(x)) {
        const { at, tried, used } = agenda, size = x.length;
        const isUsed = (k) => { for (let u = used; u; u = u.next) if (u.k === k) return true; return false; };
        let k = tried;
        while (k < size && isUsed((at + k) % size)) k++;
        if (k === size) return false;
        if (k + 1 < size) choices.push({ agenda: { ...agenda, tried: k + 1 }, mark: trail.length });
        const other = (at + k) % size;
        const rest = at + 1 < size ? { x, y, at: at + 1, tried: 0, used: { k: other, next: used }, next } : next;
        agenda = { x: x[at], y: y[other], next: rest };
        return true;
      }
      agenda = next;
      const local = isLocal(x, aScopes);
      if (x.t !== y.t || local !== isLocal(y, bScopes)) return false;
      if (local) {
        const [i, j] = [name(x), name(y)];
        if (there.has(i) || back.has(j)) return there.get(i) === j;
        there.set(i, j);
        back.set(j, i);
        trail.push([i, j]);
        return true;
      }
      if (x.t === 'graph') {
        const [p, r] = [byShape(x, aScopes, aShow), byShape(y, bScopes, bShow)];
        if (p.size !== r.size) return false;
        for (const [key, group] of p) {
          if (r.get(key)?.length !== group.length) return false;
          agenda = { x: group, y: r.get(key), at: 0, tried: 0, used: null, next: agenda };
        }
        return true;
      }
      const [p, r] = [partsOf(x), partsOf(y)];
      if (p.length !== r.length) return false;
      if (!p.length) return text(x) === text(y);
      p.forEach((part, k) => { agenda = { x: part, y: r[k], next: agenda }; });
      return true;
    };
    while (agenda) {
      if (step()) continue;
      if (!choices.length || ++steps > MATCH_STEPS) return false;
      const choice = choices.pop();
      while (trail.length > choice.mark) {
        const [i, j] = trail.pop();
        there.delete(i);
        back.delete(j);
      }
      agenda = choice.agenda;
    }
    return true;
  }

  const visit = (t) => {
    if (t.t === 'list') {
      const items = t.items.map(visit);
      return items.some((item, k) => item !== t.items[k]) ? { ...t, items } : t;
    }
    if (t.t !== 'graph') return t;
    const triples = t.triples.map((x) => {
      const [s, p, o] = spo(x).map(visit);
      return s === x.s && p === x.p && o === x.o ? x : { ...x, s, p, o };
    });
    // Two triples can have become one.
    const formula = triples.some((x, k) => x !== t.triples[k])
      ? { ...t, triples: [...new Map(triples.map((x) => [text({ ...x, t: 'triple' }), x])).values()] } : t;
    const scopes = graphScopes(formula);
    if (!isClosed(formula, scopes)) return formula;
    const key = shape(formula, scopes), own = (part) => isLocal(part, scopes) || partsOf(part).some(own), named = own(formula);
    if (!known.has(key)) known.set(key, []);
    const found = known.get(key).find((other) => !named || same(formula, other.formula, scopes, other.scopes));
    if (found) return found.formula;
    known.get(key).push({ formula, scopes });
    return formula;
  };
  return visit;
}
