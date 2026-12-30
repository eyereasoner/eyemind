# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### mayUse(?person, ?machine)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### mayNotUse(?person, ?machine)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### unused(?number, ?reason)

- unused(4, not meant for access to machines)
- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)

## Check results

- [x] mayUse(?person, ?machine): holds for 2 answers, shares the rules of accepted, meantFor, signer and about
- [x] accepted(?message, ?statement): holds for 5 answers, shares nothing
- [x] mayNotUse(?person, ?machine): holds for 3 answers, shares the rules of mayUse, accepted, meantFor, signer and about
- [x] trainedOn(?person, ?machine, ?message): holds for 5 answers, shares only trainedOn
- [x] unused(?number, ?reason): holds for 3 answers, shares only number, payload and trainedOn

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Alice]: https://example.org/workshop#alice
[laser cutter]: https://example.org/workshop#laserCutter
[Carol]: https://example.org/workshop#carol
[Bob]: https://example.org/workshop#bob
[Dave]: https://example.org/workshop#dave
[Erin]: https://example.org/workshop#erin
