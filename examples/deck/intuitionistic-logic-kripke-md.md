# Information growth in a Kripke model in Logic Markdown

*At the root nobody knows p or q yet, but it can never be ruled out.*

[intuitionistic-logic-kripke-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/intuitionistic-logic-kripke-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/intuitionistic-logic-kripke-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/intuitionistic-logic-kripke-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/intuitionistic-logic-kripke-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=intuitionistic-logic-kripke-md)

## The question

Information grows from a world root through left and right to both. The
proposition p becomes known on the left and q on the right, and what is known
stays known. Which of these hold at root: p implies p or q, the double
negation of p or q, p or q itself, and excluded middle, p or not p?

## Intuitive answer

The first two hold, and the last two do not. Here "true" means "we know it now". At the root we do not know yet
whether the road goes left or right, so we cannot say that p or q holds. But we do know that it can never be ruled
out. That is a weaker claim, and it does hold. In the answers, 1 means yes and 0 means not yet.

## Historical background

Saul Kripke gave intuitionistic logic a semantics of growing information in
"Semantical Analysis of Intuitionistic Logic I" (1965): a formula is forced at
a world, an implication holds when every later world that forces its premise
forces its conclusion, and negation is implication to absurdity. In this
model excluded middle fails at root, since neither p nor its negation is
forced there, while the double negation of p or q is forced.
[Kripke semantics](https://en.wikipedia.org/wiki/Kripke_semantics)

## What we tell eyemind

A formula is a list, and its truth is a list of four numbers, one for each moment. `Not a` is the same as `a implies never`. The levels make sure that small formulas come before large ones.

```markdown
<!-- Four moments of knowledge: the root, then left or right, and then both. Shows the logic where true means known, with each formula as a
     list and its truth as four numbers, 1 for known and 0 for not yet. -->

# Is it true before we know it?

At the root we know nothing. On the left we learn `p`, and on the right `q`. In the end we know both. **What we know, we never forget.**

## Facts

Root, left, right, both. `never` is what nobody can ever know.

- known(p, (0, 1, 0, 1))
- known(q, (0, 0, 1, 1))
- known(never, (0, 0, 0, 0))

- asked("p at the end", p)
- asked("p implies p or q", (implies, p, (or, p, q)))
- asked("not not (p or q)", (implies, (implies, (or, p, q), never), never))
- asked("p or q", (or, p, q))
- asked("p or not p", (or, p, (implies, p, never)))

- levels(4)

## Rules

### part(?formula) if

- asked(?name, ?formula)

### part(?a) if

- part((?what, ?a, ?b))

### part(?b) if

- part((?what, ?a, ?b))

### truth(0, ?atom, ?values) if

- known(?atom, ?values)

What is decided stays decided on the next level.

### truth(?next, ?formula, ?values) if

- truth(?n, ?formula, ?values)
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most

We know `a or b` when we know one of them.

### truth(?next, (or, ?a, ?b), (?r, ?s, ?t, ?u)) if

- part((or, ?a, ?b))
- truth(?n, ?a, (?a1, ?a2, ?a3, ?a4))
- truth(?n, ?b, (?b1, ?b2, ?b3, ?b4))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?r = ?a1 + ?b1 - ?a1 * ?b1
- ?s = ?a2 + ?b2 - ?a2 * ?b2
- ?t = ?a3 + ?b3 - ?a3 * ?b3
- ?u = ?a4 + ?b4 - ?a4 * ?b4

We know `a implies b` when, from now on, we know b whenever we know a. So look ahead: the root sees all, left and right see the end.

### truth(?next, (implies, ?a, ?b), (?r, ?s, ?t, ?u)) if

- part((implies, ?a, ?b))
- truth(?n, ?a, (?a1, ?a2, ?a3, ?a4))
- truth(?n, ?b, (?b1, ?b2, ?b3, ?b4))
- levels(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?u = 1 - ?a4 + ?a4 * ?b4
- ?t = (1 - ?a3 + ?a3 * ?b3) * ?u
- ?s = (1 - ?a2 + ?a2 * ?b2) * ?u
- ?r = (1 - ?a1 + ?a1 * ?b1) * ?s * ?t

### decided(?name, ?root, ?end) if

- asked(?name, ?formula)
- levels(?most)
- truth(?most, ?formula, (?root, ?left, ?right, ?end))

## Questions

- decided(?name, ?root, ?end)

## Checks

What is known stays known: no value goes down along the way.

### truth(?n, ?formula, (?r, ?s, ?t, ?u)) only if

- levels(?most)
- ?n <= ?most
- ?r <= ?s
- ?r <= ?t
- ?s <= ?u
- ?t <= ?u

At the end nothing is open any more, and ordinary logic holds. So all five are true there.

### decided(?name, ?root, ?end) only if

- asked(?name, ?formula)
- ?end = 1

## Expectations

- [x] decided("p at the end", 0, 1)
- [x] decided("p implies p or q", 1, 1)
- [x] decided("not not (p or q)", 1, 1)
- [x] decided("p or q", 0, 1)
- [x] decided("p or not p", 0, 1)
```

## What eyemind concludes

```text
### decided(?name, ?root, ?end)

- decided(not not (p or q), 1, 1)
- decided(p at the end, 0, 1)
- decided(p implies p or q, 1, 1)
- decided(p or not p, 0, 1)
- decided(p or q, 0, 1)
```

The first number is for the root, the second one for the end. At the root, `p implies p or q` and the double negation hold. `p or q` and `p or not p` do not hold there yet.

## What the proof establishes

The verdict is **checked**. The checker works out every formula again. The first check sees to it that knowledge never gets lost, for all formulas and their parts.

## Try it

```sh
node bin/eyemind.js examples/intuitionistic-logic-kripke-md.md
node bin/eyemind.js --prove-and-check --to md examples/intuitionistic-logic-kripke-md.md
```

Ask for `not p`: add `- asked("not p", (implies, p, never))` and remove the second check. It is false from the start, because we may still learn p.
