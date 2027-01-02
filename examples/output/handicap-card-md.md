## Answers

### issued(?person, ?rule)

- issued([Alice], [may issue])

### refused(?person, ?rule)

- refused([Bob], [must wait])

### conflict(?person, ?may, ?wait)

- conflict([Bob], [may issue], [must wait])

## Check results

- [x] issued(?person, ?rule): holds for 1 answer, shares only subject, decision and permitted
- [x] conflict(?person, ?may, ?wait): holds for 1 answer, shares only subject and forbidden
- [x] refused(?person, ?rule): holds for 1 answer, shares the rules of refused

[Alice]: https://example.org/handicap-card#Alice
[may issue]: https://example.org/handicap-card#mayIssue
[Bob]: https://example.org/handicap-card#Bob
[must wait]: https://example.org/handicap-card#mustWait
