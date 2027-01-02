# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### holds(?map, ?way)

- holds(joined, wait)
- holds(joined, walk)
- holds(single, wait)

### fails(?map, ?way)

- fails(open, wait)
- fails(open, walk)
- fails(single, walk)

### meet(joined, wait, left, right, ?where)

- meet(joined, wait, left, right, tip)

## Check results

- [x] holds(?map, walk): holds for 1 answer, shares the rules of holds, place, fails, apart, goes, together and meet
- [x] fails(?map, ?way): holds for 3 answers, shares the rules of place, fails, apart, goes, together and meet
- [x] apart(?map, ?way, ?y, ?z): holds for 7 answers, shares the rules of apart, meet, goes, together and place

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
