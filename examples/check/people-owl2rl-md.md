# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### person(?who)

- person([Alice])
- person([Bob])

### staff(?who)

- staff([Alice])

### contact(?who, ?other)

- contact([Alice], [Bob])

### unsure(?who)

- unsure([Bob])

## Check results

- [x] staff(?who): holds for 1 answer, shares the rules of staff
- [x] contact(?who, ?other): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.

[Alice]: https://example.org/people#Alice
[Bob]: https://example.org/people#Bob
