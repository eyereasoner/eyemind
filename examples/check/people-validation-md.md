# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### problem(?who, ?box, ?text)

- problem([Bob], age, The directory requires adults.)
- problem([Bob], name, Supply one name.)

### complete(?who)

- complete([Alice])

## Check results

- [x] complete(?who): holds for 1 answer, shares only name and age

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Bob]: https://example.org/directory#Bob
[Alice]: https://example.org/directory#Alice
