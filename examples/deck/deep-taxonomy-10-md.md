# Deep taxonomy (10 levels) in Logic Markdown

*Climb ten levels of categories, past twenty side branches.*

[deep-taxonomy-10-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-10-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-10-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-10-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-10-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-10-md)

## The question

A **taxonomy** is a tree of categories: a poodle is a dog, a dog is a mammal,
a mammal is an animal. Knowing something's lowest category tells you all the
higher ones.

Here we have one individual, `ind`, in category `n0`, and a chain of ten
levels above it. At every level the chain also branches into two side
categories that lead nowhere.

**Does `ind` belong to `n10`, the top of the chain?**

## Intuitive answer

Yes. Climb a ladder: whoever is on one rung can reach the next, ten times. The side categories are balconies without
an exit. The page looks at them, but nothing leads on from there.

## Historical background

The Deep Taxonomy benchmark grew out of the 2009 WellnessRules work on
exchanging rules between systems. It uses a small factual starting point and
varies the depth of inference. Ten levels make the benchmark's structure easy
to follow by hand.
[Boley, Osmun and Craig, WellnessRules](https://link.springer.com/chapter/10.1007/978-3-642-04985-9_7) · [Notation3 as an Existential Rule Language](https://iccl.inf.tu-dresden.de/w/images/4/49/RR23-N3Rules.pdf)

## What we tell eyemind

The ladder is a list of facts, and there is only one rule for climbing. With more facts, the same rule climbs higher.

```markdown
<!-- One thing in the lowest of ten levels of categories. Shows recursion over facts: one rule climbs the whole ladder, however long it
     is. -->

# Does it belong to the top?

A poodle is a dog, a dog is a mammal, a mammal is an animal. Here the categories only have numbers, and there are **ten steps** to take.

## Facts

- type(ind, n0)

Each category has one wider category that goes on, and two that go nowhere.

- wider(n0, n1)
- wider(n0, i1)
- wider(n0, j1)

- wider(n1, n2)
- wider(n1, i2)
- wider(n1, j2)

- wider(n2, n3)
- wider(n2, i3)
- wider(n2, j3)

- wider(n3, n4)
- wider(n3, i4)
- wider(n3, j4)

- wider(n4, n5)
- wider(n4, i5)
- wider(n4, j5)

- wider(n5, n6)
- wider(n5, i6)
- wider(n5, j6)

- wider(n6, n7)
- wider(n6, i7)
- wider(n6, j7)

- wider(n7, n8)
- wider(n7, i8)
- wider(n7, j8)

- wider(n8, n9)
- wider(n8, i9)
- wider(n8, j9)

- wider(n9, n10)
- wider(n9, i10)
- wider(n9, j10)

## Rules

### type(?thing, ?wide) if

- type(?thing, ?category)
- wider(?category, ?wide)

### categories(?thing, ?number) if

- type(?thing, n0)
- ?number = count(type(?thing, ?category))

## Questions

- type(?thing, n10)
- categories(?thing, ?number)

## Checks

Whoever is at the top came there through the level below it.

### type(?thing, n10) only if

- type(?thing, n9)
- type(?thing, n0)

Three categories for each level, and the one where it began.

### categories(?thing, ?number) only if

- ?number = 3 * 10 + 1

## Expectations

- [x] type(ind, n10)
- [x] categories(ind, 31)
- [ ] type(n0, n10)
```

## What eyemind concludes

```text
### type(?thing, n10)

- type(ind, n10)

### categories(?thing, ?number)

- categories(ind, 31)
```

Yes, `ind` belongs to n10. On the way it gets 31 categories, with the side branches included.

## What the proof establishes

The verdict is **checked**. The proof climbs in ten steps, and each step names the fact that it uses.

## Try it

```sh
node bin/eyemind.js examples/deep-taxonomy-10-md.md
node bin/eyemind.js --prove-and-check --to md examples/deep-taxonomy-10-md.md
```

Ask `type(ind, ?category)`, and you see the whole ladder. Or add `- wider(n10, n0)`: the ladder becomes a circle, and the page still stops.
