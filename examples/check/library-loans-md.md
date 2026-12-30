# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### overdue(?loan)

- overdue([the first loan])

### reminder(?name, ?title, ?cost)

- reminder(Ann, Emma, 15.45)

## Check results

- [x] overdue(?loan): holds for 1 answer, shares only today, due and returned
- [x] overdue(?loan): holds for 1 answer, shares the rules of overdue and back
- [x] reminder(?name, ?title, ?cost): holds for 1 answer, shares only title, price and fee

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[the first loan]: https://example.org/library#loan1
