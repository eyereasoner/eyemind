# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Alice]: https://example.org/handicap-card#Alice
[may issue]: https://example.org/handicap-card#mayIssue
[Bob]: https://example.org/handicap-card#Bob
[must wait]: https://example.org/handicap-card#mustWait
