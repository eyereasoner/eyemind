# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### folded(?name, ?shorter)

- folded(constant, 20)
- folded(mixed, (plus, 6, (times, reading, 4)))

### result(?name, ?reading, ?value)

- result(constant, 0, 20)
- result(mixed, 5, 26)
- result(mixed, 9, 42)

## Check results

- [x] result(mixed, ?reading, ?value): holds for 2 answers, shares the rules of value, part and fork
- [x] result(constant, ?reading, ?value): holds for 1 answer, shares the rules of value, part and fork

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
