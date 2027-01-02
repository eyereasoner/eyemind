# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### status(open, ?field, ?status)

- status(open, decision, absent)
- status(open, partner code, known)
- status(open, partner rent, unknown)
- status(open, rent, unknown)

### result(?file, ?outcome, ?value)

- result(complete, both rents are equal, true)
- result(complete, high and false, false)
- result(complete, high and true, true)
- result(complete, high or false, true)
- result(complete, high or true, true)
- result(complete, rent is high, true)
- result(complete, rent plus 100, 750)
- result(open, high and false, false)
- result(open, high or true, true)

### lacks(?file, ?outcome, ?field)

- lacks(open, both rents are equal, partner rent)
- lacks(open, both rents are equal, rent)
- lacks(open, high and true, rent)
- lacks(open, high or false, rent)
- lacks(open, rent is high, rent)
- lacks(open, rent plus 100, rent)

## Check results

- [x] result(?file, ?outcome, ?value): holds for 9 answers, shares the rules of result
- [x] lacks(?file, ?outcome, ?field): holds for 6 answers, shares only needs and filled
- [x] status(?file, ?field, ?status): holds for 8 answers, shares the rules of status and has

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
