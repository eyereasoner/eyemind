# Modal logic in a Kripke model in Logic Markdown

*Repair is possible from here, but not necessary, as only one of two roads leads to it.*

[modal-logic-kripke-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/modal-logic-kripke-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/modal-logic-kripke-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/modal-logic-kripke-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/modal-logic-kripke-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=modal-logic-kripke-md)

## The question

From w0 the worlds w1 and w2 are accessible, from w1 the worlds w1 and w3,
and w2 and w3 see only themselves. The worlds w1, w2 and w3 are clear, and
only w2 is repaired. At w0, is every accessible world clear? Is repair
possible, and is it necessary?

## Intuitive answer

Yes, every one is clear. Repair is possible and not necessary. Think of a crossroads where you can see only the next
places. "Necessary" means that it is so wherever you go, and "possible" that it is so somewhere. Two roads lead on,
and only at the end of one of them is it repaired.

## Historical background

Saul Kripke gave modal logic its possible-worlds semantics in "A Completeness
Theorem in Modal Logic" (*Journal of Symbolic Logic*, 1959) and "Semantical
Considerations on Modal Logic" (*Acta Philosophica Fennica*, 1963): a model
is a set of worlds with an accessibility relation, necessity is truth in
every accessible world, and possibility truth in some. This example states
such a model as facts and those two clauses as rules.
[Saul Kripke](https://en.wikipedia.org/wiki/Saul_Kripke) · [Modal logic, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/logic-modal/)

## What we tell eyemind

Possible is one rule: some road leads to it. Necessary needs two: no road may lead to a place without it.

```markdown
<!-- Four places with one-way roads. Possible means: at some next place. Necessary means: at every next place. Shows `not` for
     what holds everywhere, and a formula inside another one. -->

# What is possible, and what is necessary?

You stand at a crossroads and see only the **next** places.

## Facts

- road(w0, w1)
- road(w0, w2)
- road(w1, w1)
- road(w1, w3)
- road(w2, w2)
- road(w3, w3)

- is(w1, clear)
- is(w2, clear)
- is(w3, clear)
- is(w2, repaired)

- word(clear)
- word(repaired)

## Rules

### place(?from) if

- road(?from, ?to)

### possible(?place, ?word) if

- road(?place, ?next)
- is(?next, ?word)

A road to a place where it is not so is a way to avoid it.

### avoidable(?place, ?word) if

- road(?place, ?next)
- word(?word)
- not is(?next, ?word)

### necessary(?place, ?word) if

- place(?place)
- word(?word)
- not avoidable(?place, ?word)

Two steps away: a place from where it is necessary.

### reachable(?place, ?word) if

- road(?place, ?next)
- necessary(?next, ?word)

## Questions

- necessary(w0, ?word)
- possible(w0, ?word)
- possible(w1, ?word)
- reachable(w0, ?word)

## Checks

Every place here has a road, so what is necessary is possible too.

### necessary(?place, ?word) only if

- possible(?place, ?word)
- count(avoidable(?place, ?word)) = 0

### possible(?place, ?word) only if

- road(?place, ?next)
- is(?next, ?word)

## Expectations

- [x] necessary(w0, clear)
- [x] possible(w0, repaired)
- [ ] necessary(w0, repaired)
- [x] possible(w1, clear)
- [ ] possible(w1, repaired)
- [x] reachable(w0, repaired)
- [x] avoidable(w0, repaired)
```

## What eyemind concludes

```text
### necessary(w0, ?word)

- necessary(w0, clear)

### possible(w0, ?word)

- possible(w0, clear)
- possible(w0, repaired)

### possible(w1, ?word)

- possible(w1, clear)

### reachable(w0, ?word)

- reachable(w0, clear)
- reachable(w0, repaired)
```

From w0 the next places are all clear. Repair is possible through w2. It is not necessary, as w1 is not repaired.

## What the proof establishes

The verdict is **checked**. For what is necessary, the checker confirms the complete list of roads that avoid it.

## Try it

```sh
node bin/eyemind.js examples/modal-logic-kripke-md.md
node bin/eyemind.js --prove-and-check --to md examples/modal-logic-kripke-md.md
```

Add `- is(w1, repaired)` and remove the expectations. Now both roads from w0 lead to a repaired place, and repair is necessary.
