# Ancestors in a named graph in Logic Markdown

*An ancestor link is written into the same notebook that its parent links came from.*

[trig-named-graph-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/trig-named-graph-md.md) · [data/trig-named-graph-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/trig-named-graph-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/trig-named-graph-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/trig-named-graph-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/trig-named-graph-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=trig-named-graph-md)

## The question

How can ancestor conclusions stay attached to their family graph?

## Intuitive answer

By writing each conclusion in the same notebook that it came from. The family's links are in a notebook called
"family". The rule reads there, finds a new link, and writes it down there as well. So you can always see which source
a conclusion belongs to.

## Historical background

Work on named graphs in 2005 tied the identity of a graph to its provenance
and use. RDF 1.1 later standardized datasets and TriG in 2014. Here the graph
names stay attached to the data as the ancestry rules run within each graph.
[Carroll, Bizer, Hayes and Stickler, Named Graphs, Provenance and Trust](https://tjkopena.com/wiki/uploads/Papers/carroll-2005.pdf) · [W3C, RDF 1.1 TriG](https://www.w3.org/TR/2014/REC-trig-20140225/)

## What we tell eyemind

The third place of every relation is the graph. In each rule it is the same variable, so nothing leaves its notebook.

```markdown
<!-- The parent links of a family are in a named graph. Shows a relation with a last place for the graph, and how to ask for
     everything that one graph says. -->

# In which notebook does this belong?

The family's links are in a notebook. A new link belongs **in the same one**.

## Data

- parent(?parent, ?child, ?graph) is [parent](https://example.org/parent)

## Rules

### ancestor(?a, ?b, ?graph) if

- parent(?a, ?b, ?graph)

### ancestor(?a, ?c, ?graph) if

- parent(?a, ?b, ?graph)
- ancestor(?b, ?c, ?graph)

Everything that the notebook did not say itself.

### added(?a, ?b, ?graph) if

- ancestor(?a, ?b, ?graph)
- not parent(?a, ?b, ?graph)

## Questions

- ancestor(?a, ?b, [family])
- added(?a, ?b, ?graph)

## Checks

Each ancestor has a child in the same notebook.

### added(?a, ?b, ?graph) only if

- parent(?a, ?child, ?graph)
- ancestor(?child, ?b, ?graph)
- ?child != ?b

## Expectations

- [x] ancestor([Alice], [Carol], [family])
- [x] added([Alice], [Carol], [family])
- [ ] added([Alice], [Bob], [family])

[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[Carol]: https://example.org/carol
[family]: https://example.org/family
```

## What eyemind concludes

```text
### ancestor(?a, ?b, [family])

- ancestor([Alice], [Bob], [family])
- ancestor([Alice], [Carol], [family])
- ancestor([Bob], [Carol], [family])

### added(?a, ?b, ?graph)

- added([Alice], [Carol], [family])
```

In the family's notebook Alice is an ancestor of Bob and Carol, and Bob of Carol. Only Alice and Carol is new.

## What the proof establishes

The verdict is **checked**. The checker finds both parent links in the same graph, and the link between Alice and Carol in none.

## Try it

```sh
node bin/eyemind.js examples/trig-named-graph-md.md examples/data/trig-named-graph-md.trig
node bin/eyemind.js --prove-and-check --to md examples/trig-named-graph-md.md examples/data/trig-named-graph-md.trig
```

Ask `ancestor([Alice], ?b, ?graph)`. The answer names the notebook with each descendant.
