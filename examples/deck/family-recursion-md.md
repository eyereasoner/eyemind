# Ancestry on demand in Logic Markdown

*Three parent links make Ann an ancestor of three people.*

[family-recursion-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/family-recursion-md.md) · [data/family-recursion-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/family-recursion-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-recursion-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-recursion-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-recursion-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-recursion-md)

## The question

Ann is Bob's parent, Bob is Cat's parent, and Cat is Dan's parent. Who can
we establish that Ann is an ancestor of?

## Intuitive answer

Of Bob, Cat and Dan. Bob is Ann's child. To find the others, ask the same question again, one generation down: who
descends from Bob? Each answer is one of Ann's descendants too. It stops at Dan, because Dan has no children.

## Historical background

Tim Berners-Lee's 2005 description of Notation3 Logic gives a family rule
as an example and describes backward chaining as a way to establish a
requested consequence without computing a whole deductive closure. The
ancestry query illustrates that approach by starting with Ann and following
the parent links needed to answer the query.
[Notation3 Logic](https://www.w3.org/DesignIssues/Notation3)

## What we tell eyemind

One line under `## Data` turns the property of the file into the relation `parent`. The two rules do the rest.

```markdown
<!-- The parent links of a family come from an RDF file. Shows recursion over RDF data: one rule for
     children, and one that goes a generation further. -->

# Who descends from Ann?

The data says only who is the parent of whom. The rest follows.

## Data

- parent(?parent, ?child) is [parent](http://example.org/family#parent)

## Rules

### ancestor(?a, ?b) if

- parent(?a, ?b)

The ancestor of a parent is an ancestor too.

### ancestor(?a, ?c) if

- parent(?a, ?b)
- ancestor(?b, ?c)

## Questions

- ancestor([Ann], ?who)

## Checks

Every descendant has a parent, and nobody descends from themselves.

### ancestor(?a, ?b) only if

- parent(?someone, ?b)
- ?a != ?b

## Expectations

- [x] ancestor([Ann], [Bob])
- [x] ancestor([Ann], [Dan])
- [ ] ancestor([Dan], [Ann])

[Ann]: http://example.org/family#ann
[Bob]: http://example.org/family#bob
[Dan]: http://example.org/family#dan
```

## What eyemind concludes

```text
### ancestor([Ann], ?who)

- ancestor([Ann], [Bob])
- ancestor([Ann], <http://example.org/family#cat>)
- ancestor([Ann], [Dan])
```

Ann is an ancestor of Bob, Cat and Dan.

## What the proof establishes

The verdict is **checked**. The checker reads the three links from the data and follows them down the generations.

## Try it

```sh
node bin/eyemind.js examples/family-recursion-md.md examples/data/family-recursion-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/family-recursion-md.md examples/data/family-recursion-md.ttl
```

Ask `ancestor(?who, [Dan])` instead. The same rules also find the ancestors of Dan: Ann, Bob and Cat.
