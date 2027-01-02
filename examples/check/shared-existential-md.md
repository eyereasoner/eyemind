# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### loves(?person, ?someone)

- loves(Bob, [someone])
- loves(Liz, [someone])

### favourite(?person, ?own)

- favourite(Bob, *own 1*)
- favourite(Liz, *own 2*)

### same(?how, ?one, ?other)

- same(loves, Bob, Liz)
- same(loves, Liz, Bob)

## Check results

- [x] loves(?person, ?someone): holds for 2 answers, shares the rules of loves
- [x] favourite(?person, ?own): holds for 2 answers, shares the rules of favourite

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[someone]: #beloved
