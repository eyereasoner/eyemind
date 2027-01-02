# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### number(?kind, ?number)

- number(large\_airport, 13)
- number(medium\_airport, 19)

### quiet(?number)

- quiet(718)

## Check results

- [x] number(?kind, ?number): holds for 2 answers, shares the rules of flights, number and size
- [x] quiet(?number): holds for 1 answer, shares only scheduled

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
