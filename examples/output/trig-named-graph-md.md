## Answers

### ancestor(?a, ?b, [family])

- ancestor([Alice], [Bob], [family])
- ancestor([Alice], [Carol], [family])
- ancestor([Bob], [Carol], [family])

### added(?a, ?b, ?graph)

- added([Alice], [Carol], [family])

## Check results

- [x] added(?a, ?b, ?graph): holds for 1 answer, shares the rules of ancestor

[family]: https://example.org/family
[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[Carol]: https://example.org/carol
