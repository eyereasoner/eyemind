# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### chance(?fault, ?weight, ?total, ?chance)

- chance(network loss, 14250, 37200, 0.383065)
- chance(paper jam, 18000, 37200, 0.483871)
- chance(power loss, 4950, 37200, 0.133065)

### likely(?fault)

- likely(paper jam)

## Check results

- [x] total(?total): holds for 1 answer, shares the rules of weight and total
- [x] likely(?fault): holds for 1 answer, shares the rules of weight

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
