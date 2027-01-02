# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### result(?text, ?total)

- result(first, 9)
- result(second, 72)

### refused(?text)

- refused(wrong)

## Check results

- [x] value(?text, ?n, (), ?number, ?sum, ?factor, ()): holds for 2 answers, shares only text
- [x] result(?text, ?total): holds for 2 answers, shares only text

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
