# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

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
- [x] refused(?person): holds for 2 answers, shares the rules of asks, cleared, accepted, forDoors, signer and vouched
- [x] clearance(?person, ?level, ?message): holds for 5 answers, shares only clearance
- [x] unused(?number, ?reason): holds for 3 answers, shares only number, payload and clearance

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Alice]: https://example.org/badges#alice
[Carol]: https://example.org/badges#carol
[Bob]: https://example.org/badges#bob
[Mallory]: https://example.org/badges#mallory
