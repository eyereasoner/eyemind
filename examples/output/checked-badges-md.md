## Answers

### granted(?person)

- granted([Alice])
- granted([Carol])

### refused(?person)

- refused([Bob])
- refused([Mallory])

### unused(?number, ?reason)

- unused(4, not meant for doors)
- unused(5, changed after it was signed)
- unused(7, not signed)

## Check results

- [x] granted(?person): holds for 2 answers, shares only clearance and purpose
- [x] accepted(?message, ?statement): holds for 4 answers, shares nothing

[Alice]: https://example.org/badges#alice
[Carol]: https://example.org/badges#carol
[Bob]: https://example.org/badges#bob
[Mallory]: https://example.org/badges#mallory
