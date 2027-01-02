# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### conforms(?report, ?answer)

- conforms(*blank node 1*, false)

### correct(?who, ?box, ?text)

- correct([Bob], [age], The directory requires adults.)
- correct([Bob], [name], Supply one name.)

### missing(?who, ?box)

- missing([Bob], [name])

### fine(?who)

- fine([Alice])

## Check results

- [x] correct(?who, ?box, ?text): holds for 2 answers, shares the rules of correct
- [x] missing(?who, ?box): holds for 1 answer, shares only focus and where

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Bob]: https://example.org/directory#Bob
[age]: https://example.org/directory#age
[name]: https://example.org/directory#name
[Alice]: https://example.org/directory#Alice
