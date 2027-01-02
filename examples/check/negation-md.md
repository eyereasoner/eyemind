# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ready(?who)

- ready(Milo)
- ready(Rex)

### eager(?who)

- eager(Milo)
- eager(Rex)

### team(?number)

- team(2)

## Check results

- [x] ready(?who): holds for 2 answers, shares only player and tired
- [x] eager(?who): holds for 2 answers, shares only player and tired

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
