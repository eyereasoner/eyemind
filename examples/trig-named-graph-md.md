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
