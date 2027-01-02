# OWL property chain in Logic Markdown

*Define a grandparent as a chain of two steps, and walk along the chain.*

[owl-property-chain-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/owl-property-chain-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/owl-property-chain-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/owl-property-chain-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/owl-property-chain-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=owl-property-chain-md)

## The question

A family tree records only who is whose parent: Alice is Bob's parent, Bob
is Carol's, and Carol is Dave's.

Nobody wrote down grandparents. But a grandparent is just *a parent of a
parent*. OWL, the Web Ontology Language, calls such a definition a
**property chain**: one relationship spelled out as a sequence of others.

**Given the chain, who is whose grandparent?**

## Intuitive answer

Alice is Carol's grandparent and Bob is Dave's. Take two steps in a row, each from parent to child, and you are at a
grandchild. The chain says just that: first this step, then that one. Alice and Dave are three steps apart, so they
need a longer chain, and for that there is another word.

## Historical background

A brother of a parent is an uncle. The word stands for one relationship made
of two others, which mathematicians call a composition of relations. The
first version of OWL, in 2004, had no way to say it. OWL 2 added property
chains in 2009, with *uncle* as the example of what had been missing. Here
the chain has two parent steps, and gives a grandparent.
[Composition of relations](https://en.wikipedia.org/wiki/Composition_of_relations) · [OWL 2 New Features and Rationale](https://www.w3.org/TR/owl2-new-features/#F8:_Property_Chain_Inclusion)

## What we tell eyemind

A definition is a list, such as `(parent, parent)`. The rules do not know about families. They take the first word off the list, follow that link, and go on with the rest.

```markdown
<!-- A grandparent is a chain of two parent steps, written down as a list of words. Shows two rules that walk along any such chain,
     after the property chains of OWL 2 (W3C). -->

# Can one definition make a new word?

"Grandparent" means: a parent, and then a parent again. We write that down **once**, as a list.

## Facts

- link(Alice, parent, Bob)
- link(Bob, parent, Carol)
- link(Carol, parent, Dave)

The new words, each with its chain of steps.

- chain(grandparent, (parent, parent))
- chain(great-grandparent, (parent, parent, parent))

## Rules

Each step takes one word off the chain.

### walk(?word, ?from, ?to, ?rest) if

- chain(?word, (?step, ...?rest))
- link(?from, ?step, ?to)

### walk(?word, ?from, ?to, ?rest) if

- walk(?word, ?from, ?between, (?step, ...?rest))
- link(?between, ?step, ?to)

The chain is used up.

### relation(?from, ?word, ?to) if

- walk(?word, ?from, ?to, ())

## Questions

- relation(?from, ?word, ?to)

## Checks

Walk the two steps by hand.

### relation(?from, grandparent, ?to) only if

- link(?from, parent, ?between)
- link(?between, parent, ?to)

### relation(?from, great-grandparent, ?to) only if

- link(?from, parent, ?child)
- relation(?child, grandparent, ?to)

## Expectations

- [x] relation(Alice, grandparent, Carol)
- [x] relation(Bob, grandparent, Dave)
- [ ] relation(Alice, grandparent, Dave)
- [x] relation(Alice, great-grandparent, Dave)
```

## What eyemind concludes

```text
### relation(?from, ?word, ?to)

- relation(Alice, grandparent, Carol)
- relation(Alice, great-grandparent, Dave)
- relation(Bob, grandparent, Dave)
```

Alice is the grandparent of Carol, and Bob of Dave. With the longer chain, Alice is the great-grandparent of Dave.

## What the proof establishes

The verdict is **checked**. The checker repeats each walk and sees that the chain is empty at the end.

## Try it

```sh
node bin/eyemind.js examples/owl-property-chain-md.md
node bin/eyemind.js --prove-and-check --to md examples/owl-property-chain-md.md
```

Add `- link(Dave, partner, Eve)` and `- chain(parent in law, (parent, partner))`. The answer has a new word: Carol is the parent in law of Eve.
