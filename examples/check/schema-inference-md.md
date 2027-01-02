# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### new(?s, ?p, ?o)

- new(Alice, is a, person)
- new(Alice, is related to, Bob)
- new(Bob, is a, person)
- new(Koko, is a, animal)
- new(Koko, is a, mammal)
- new(cat, is a kind of, animal)

## Check results

- [x] new(?s, ?p, ?o): holds for 6 answers, shares the rules of holds

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
