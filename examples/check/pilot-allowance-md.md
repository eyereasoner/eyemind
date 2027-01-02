# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### verdict(?who, ?verdict)

- verdict(at the line, refused)
- verdict(first application, granted)

### supplement(?who, ?cents)

- supplement(at the line, 0)
- supplement(first application, 12345.68)

## Check results

- [x] supplement(?who, ?cents): holds for 2 answers, shares only income and limit
- [x] verdict(?who, granted): holds for 1 answer, shares only income and limit

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
