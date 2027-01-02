# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### grandparent(?who, ?old)

- grandparent([Alice], [Charles])
- grandparent([Alice], [Charlie])

### child(?parent, ?who)

- child([Bob], [Alice])
- child([Charles], [Bob])
- child([Charlie], [Bob])

### person(?who)

- person([Alice])
- person([Bob])
- person([Charles])
- person([Charlie])

### same(?a, ?b)

- same([Charles], [Charlie])
- same([Charlie], [Charles])

### conflict(?a, ?b)

- conflict([Charles], [Charlie])

## Check results

- [x] grandparent(?who, ?old): holds for 2 answers, shares the rules of parent
- [x] conflict(?a, ?b): holds for 1 answer, shares the rules of same
- [x] same(?a, ?b): holds for 2 answers, shares the rules of same
- [x] person(?who): holds for 4 answers, shares the rules of person and parent

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Alice]: https://example.org/family#Alice
[Charles]: https://example.org/family#Charles
[Charlie]: https://example.org/family#Charlie
[Bob]: https://example.org/family#Bob
