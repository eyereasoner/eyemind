# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### says(?list, ?x)

- says((1, 5, 3), 1)
- says((3), 3)
- says((5, 3), 3)

### largest(?list, ?x)

- largest((1, 5, 3), 5)
- largest((3), 3)
- largest((5, 3), 5)

### blame(?list, ?said, ?expected)

- blame((5, 3), 3, 5)

## Check results

- [x] blame(?list, ?said, ?expected): holds for 1 answer, shares the rules of part
- [x] largest(?list, ?x): holds for 3 answers, shares the rules of part and exceeded

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
