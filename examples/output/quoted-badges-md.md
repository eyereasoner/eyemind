## Answers

### granted(?request, ?person)

- granted([request 1], [Dave])

### refused(?request, ?person)

- refused([request 2], [Mallory])
- refused([request 3], [Mallory])

## Check results

- [x] refused(?request, ?person): holds for 2 answers, shares only department, clearance and requires
- [x] requires(?department, ?level): holds for 2 answers, shares only requires

[request 1]: https://example.org/badges#request1
[Dave]: https://example.org/badges#dave
[request 2]: https://example.org/badges#request2
[Mallory]: https://example.org/badges#mallory
[request 3]: https://example.org/badges#request3
