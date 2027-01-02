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
