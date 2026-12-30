# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### order(?kind, ?pizzas)

- order(gluten-free, 1)
- order(regular, 4)

### total(?pizzas)

- total(5)

## Check results

- [x] order(?kind, ?pizzas): holds for 2 answers, shares only slices and guest
- [x] guest(?guest, ?slices, ?kind): holds for 5 answers, shares only guest

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
