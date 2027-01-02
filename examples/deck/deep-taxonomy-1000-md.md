# Deep taxonomy 1000 in Logic Markdown

*Take a thousand small steps, and have every one of them checked.*

[deep-taxonomy-1000-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-1000-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-1000-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-1000-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-1000-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-1000-md)

## The question

A *taxonomy* is a tree of categories: a robin is a bird, a bird is an
animal, an animal is a living thing, and so on. Here the tree is a thousand
levels deep. Every level also has two side branches that lead nowhere.

We know one thing: an individual, `ind`, is at level 0.

**Is `ind` at level 1,000 as well, and can every one of the
thousand steps be shown and checked?**

## Intuitive answer

Yes, and yes. The chain is long, but each link is the same simple step: whoever is at one level is at the next one too. A thousand easy
steps are long, not difficult.

## Historical background

In 1735 Carl Linnaeus published the first edition of *Systema Naturae*,
during a stay in the Netherlands. It ordered nature in kingdoms, classes,
orders, genera and species. Five levels were enough for all animals, plants
and minerals. The Deep Taxonomy benchmark, from the WellnessRules project of
2009, asks what happens when the levels keep coming. Here there are a
thousand.
[Systema Naturae](https://en.wikipedia.org/wiki/Systema_Naturae) · [Boley, Osmun and Craig, *WellnessRules*](https://link.springer.com/chapter/10.1007/978-3-642-04985-9_7)

## What we tell eyemind

The rule is the same as for a small ladder. Only the number in `top` is larger.

```markdown
<!-- A ladder of a thousand categories. Shows that a long proof is no harder to check than a short one: a thousand times the same
     step. -->

# Can you climb a thousand levels?

One step is easy. A thousand steps are a thousand times **as easy**, and nobody gets tired here.

## Facts

- start(ind)
- top(1000)

- branch(left)
- branch(right)

## Rules

### level(0, ?thing) if

- start(?thing)

One rule for every step up.

### level(?next, ?thing) if

- level(?n, ?thing)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

### at_top(?thing) if

- top(?top)
- level(?top, ?thing)

A side branch is open to whoever is one level lower. This page names only the last two.

### side(?branch, ?top, ?thing) if

- branch(?branch)
- top(?top)
- level(?below, ?thing)
- ?below = ?top - 1

## Questions

- at_top(?thing)
- side(?branch, ?level, ?thing)

## Checks

Count the levels: 1,000 steps make 1,001 levels.

### at_top(?thing) only if

- top(?top)
- count(level(?n, ?thing)) = ?top + 1

## Expectations

- [x] at_top(ind)
- [x] side(left, 1000, ind)
- [x] side(right, 1000, ind)
- [ ] level(1001, ind)
```

## What eyemind concludes

```text
### at\_top(?thing)

- at\_top(ind)

### side(?branch, ?level, ?thing)

- side(left, 1000, ind)
- side(right, 1000, ind)
```

Yes, `ind` is at level 1,000. The two side branches at the top are open to it as well, but they lead nowhere.

## What the proof establishes

The verdict is **checked**. The proof is long, but every line of it looks like the one before. A person would skip a few, and the checker does not.

## Try it

```sh
node bin/eyemind.js examples/deep-taxonomy-1000-md.md
node bin/eyemind.js --prove-and-check --to md examples/deep-taxonomy-1000-md.md
```

Change `top(1000)` to `top(2000)` and remove the expectations. It takes about twice as long.
