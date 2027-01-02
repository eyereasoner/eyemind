# Ancestry inside a named graph in Logic Markdown

*Each family keeps its ancestors in its own notebook, and two notebooks never mix.*

[named-graph-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graph-md.md) · [data/named-graph-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graph-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graph-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graph-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graph-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=named-graph-md)

## The question

The parent links of two families are kept in two named graphs. How do
ancestry rules derive new links inside each graph, without mixing the
families?

## Intuitive answer

By taking the address of the graph along. Think of the links of each family as written in a notebook of their own. The rule
reads two links in one notebook and writes the new one in that same notebook. Bob stands in both notebooks, and still
the neighbors do not become descendants of Alice.

## Historical background

Work on named graphs in 2005 tied the identity of a graph to its provenance
and use. RDF 1.1 standardized datasets and TriG in 2014. Here the graph name
stays attached to the data while the ancestry rules run within it.
[Carroll, Bizer, Hayes and Stickler, Named Graphs, Provenance and Trust](https://tjkopena.com/wiki/uploads/Papers/carroll-2005.pdf) · [W3C, RDF 1.1 TriG](https://www.w3.org/TR/2014/REC-trig-20140225/)

## What we tell eyemind

The last place of `parent` is the graph. The same variable `?graph` in both conditions keeps a chain within one notebook.

```markdown
<!-- Two families keep their parent links in named graphs of one RDF file. Shows a relation with a last place for the
     graph, which keeps the conclusions of each family apart. -->

# Whose ancestors are these?

There are two notebooks. One says that Bob is the parent of Carol, the other one that Bob is the parent of Dan.
Is that the same Bob? **We do not know.** So we leave the notebooks apart.

## Data

- parent(?parent, ?child, ?graph) is [parent](https://example.org/parent)

## Rules

### ancestor(?a, ?b, ?graph) if

- parent(?a, ?b, ?graph)

Both steps must stand in one graph.

### ancestor(?a, ?c, ?graph) if

- parent(?a, ?b, ?graph)
- ancestor(?b, ?c, ?graph)

## Questions

- ancestor(?a, ?b, ?graph)

## Checks

Both people occur in the graph of the conclusion.

### ancestor(?a, ?b, ?graph) only if

- parent(?a, ?child, ?graph)
- parent(?parent, ?b, ?graph)

## Expectations

- [x] ancestor([Alice], [Carol], [family])
- [x] ancestor([Bob], [Dan], [neighbors])
- [ ] ancestor([Alice], [Dan], [family])
- [ ] ancestor([Alice], [Dan], [neighbors])

[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[Carol]: https://example.org/carol
[Dan]: https://example.org/dan
[family]: https://example.org/family
[neighbors]: https://example.org/neighbors
```

## What eyemind concludes

```text
### ancestor(?a, ?b, ?graph)

- ancestor([Alice], [Bob], [family])
- ancestor([Alice], [Carol], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Bob], [Dan], [neighbors])
```

The family has three ancestor links, and the neighbors have one. Alice is no ancestor of Dan.

## What the proof establishes

The verdict is **checked**. The checker follows each link in its own graph. Whether the two Bobs are one person is left open.

## Try it

```sh
node bin/eyemind.js examples/named-graph-md.md examples/data/named-graph-md.trig
node bin/eyemind.js --prove-and-check --to md examples/named-graph-md.md examples/data/named-graph-md.trig
```

Write `?other` instead of `?graph` in the line with `ancestor` under the second rule. The notebooks now mix, and the check complains about Alice and Dan.
