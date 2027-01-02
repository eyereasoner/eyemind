# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### shown(?step, ?x, ?y)

- shown(0, 1, 0)
- shown(1, 3, 2)
- shown(5, 3363, 2378)
- shown(8, 665857, 470832)
- shown(50, 94741125149636933417873079920900017937, 66992092050551637663438906713182313772)

## Check results

- [x] solution(?step, ?x, ?y): holds for 51 answers, shares only steps

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
