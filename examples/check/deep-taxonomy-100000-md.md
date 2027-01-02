# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### at\_top(?thing)

- at\_top(ind)

### needed(?n, ?far)

- needed(5, 32)
- needed(7, 128)
- needed(9, 512)
- needed(10, 1024)
- needed(15, 32768)
- needed(16, 65536)

## Check results

- [x] at\_top(?thing): holds for 1 answer, shares the rules of needed and jump

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
