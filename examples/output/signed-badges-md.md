## Answers

### granted(?person, ?department)

- granted([Alice], [finance])
- granted([Alice], [payroll])

### refused(?person, ?department)

- refused([Bob], [finance])
- refused([Mallory], [finance])
- refused([Mallory], [payroll])

### ignored(?number, ?statement)

- ignored(3, [same as])
- ignored(4, [clearance])
- ignored(5, [clearance])
- ignored(6, [required clearance])

## Check results

- [x] granted(?person, ?department): holds for 2 answers, shares only clearance, signed and holder
- [x] accepted(?message, ?statement): holds for 6 answers, shares only claimedMinimum

[Alice]: https://example.org/badges#alice
[finance]: https://example.org/badges#finance
[payroll]: https://example.org/badges#payroll
[Bob]: https://example.org/badges#bob
[Mallory]: https://example.org/badges#mallory
[same as]: http://www.w3.org/2002/07/owl#sameAs
[clearance]: https://example.org/badges#clearance
[required clearance]: https://example.org/badges#requiredClearance
