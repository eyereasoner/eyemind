# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### next(?student, ?course)

- next(Ada, calculus)
- next(Ada, discrete mathematics)
- next(Sam, algorithms)
- next(Sam, databases)
- next(Sam, linear algebra)
- next(Sam, probability)
- next(Sam, theory of computation)

### missing(?student, ?course)

- missing(Sam, algorithms)
- missing(Sam, linear algebra)
- missing(Sam, probability)

### loop(?course)

- loop(research seminar)
- loop(thesis proposal)

## Check results

- [x] next(?student, ?course): holds for 7 answers, shares only course, requires and passed
- [x] missing(?student, ?course): holds for 3 answers, shares the rules of needs

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
