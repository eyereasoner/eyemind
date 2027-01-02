# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### trade(?person, ?trade)

- trade(Joe, cobbler)
- trade(Mia, baker)

### skilled(?person, ?trade)

- skilled(Joe, cobbler)

## Check results

- [x] skilled(?person, ?trade): holds for 1 answer, shares only is
- [x] trade(?person, ?trade): holds for 2 answers, shares only is

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
