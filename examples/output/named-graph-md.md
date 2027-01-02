## Answers

### ancestor(?a, ?b, ?graph)

- ancestor([Alice], [Bob], [family])
- ancestor([Alice], [Carol], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Bob], [Dan], [neighbors])

## Check results

- [x] ancestor(?a, ?b, ?graph): holds for 4 answers, shares only parent

[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[family]: https://example.org/family
[Carol]: https://example.org/carol
[Dan]: https://example.org/dan
[neighbors]: https://example.org/neighbors
