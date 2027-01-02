# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reads(?sent, ?read)

- reads(0, 0)
- reads(1, 1)
- reads(2, 2)
- reads(3, 3)

### ways(0, ?read, ?number)

- ways(0, 0, 1)
- ways(0, 1, 2)
- ways(0, 2, 0)
- ways(0, 3, 2)

## Check results

- [x] reads(?sent, ?read): holds for 4 answers, shares the rules of reads, ways, way, encodes and decodes
- [x] alice(?message, ?a, ?b): holds for 4 answers, shares only alice

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
