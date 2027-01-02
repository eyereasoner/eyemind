# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### associated(?person, ?city, ?from, ?to)

- associated(Alice, Berlin, 2019, 2020)
- associated(Alice, Berlin, 2023, 2025)

### years(?person, ?city, ?number)

- years(Alice, Berlin, 5)

## Check results

- [x] associated(?person, ?city, ?from, ?to): holds for 2 answers, shares the rules of associated

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
