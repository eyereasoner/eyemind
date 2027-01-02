# Property paths in Logic Markdown

*Follow a parent link twice, or backwards, and find a grandparent and two parents.*

[property-paths-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/property-paths-md.md) · [data/property-paths-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/property-paths-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/property-paths-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/property-paths-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/property-paths-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=property-paths-md)

## The question

Alice is Bob's parent and Bob is Carol's. Who is a grandparent of whom,
and who has which parent, when the data only states `parentOf`?

## Intuitive answer

Alice is Carol's grandparent, Bob has Alice as a parent and Carol has Bob. A link is a road you can use in two ways.
Follow two of them, one after the other, and you are at a grandchild. Follow one backwards, and you go from child to
parent.

## Historical background

SPARQL 1.1 added property paths in 2013, so a pattern can follow several
links in sequence or one link in reverse. A rule needs no special notation
for it: two conditions that share a variable are a sequence, and a link read
from the other side is the same condition with its places exchanged in the
conclusion.
[W3C, SPARQL 1.1 Property Paths](https://www.w3.org/TR/sparql11-query/#propertypaths)

## What we tell eyemind

The variable `?between` stands in both conditions, so the second step starts where the first one ends.

```markdown
<!-- Three generations of a family, with parent links only. Shows two ways to walk over links: two steps in a row, and
     one step back. -->

# How far does one link lead?

A link is a road. You can go on to the next one, and you can **go back**.

## Data

- parent(?parent, ?child) is [parent of](http://example.org/property-paths#parentOf)

## Rules

Two steps in a row.

### grandparent(?old, ?young) if

- parent(?old, ?between)
- parent(?between, ?young)

One step back.

### child(?child, ?parent) if

- parent(?parent, ?child)

## Questions

- grandparent(?old, ?young)
- child(?child, ?parent)

## Checks

Now walk back from the grandchild.

### grandparent(?old, ?young) only if

- child(?young, ?between)
- child(?between, ?old)

There are as many steps back as there are links.

### child(?child, ?parent) only if

- parent(?parent, ?child)
- count(child(?a, ?b)) = count(parent(?c, ?d))

## Expectations

- [x] grandparent([Alice], [Carol])
- [x] child([Carol], [Bob])

[Alice]: http://example.org/property-paths#alice
[Bob]: http://example.org/property-paths#bob
[Carol]: http://example.org/property-paths#carol
```

## What eyemind concludes

```text
### grandparent(?old, ?young)

- grandparent([Alice], [Carol])

### child(?child, ?parent)

- child([Bob], [Alice])
- child([Carol], [Bob])
```

Alice is the grandparent of Carol. Bob is a child of Alice, and Carol of Bob.

## What the proof establishes

The verdict is **checked**. The checker follows the links in both directions, and no other pair fits.

## Try it

```sh
node bin/eyemind.js examples/property-paths-md.md examples/data/property-paths-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/property-paths-md.md examples/data/property-paths-md.ttl
```

Add `:carol :parentOf :dan .` to the data. Bob becomes a grandparent too.
