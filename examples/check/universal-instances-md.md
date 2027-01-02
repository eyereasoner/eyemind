# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### has(stone, weight)

Yes.

### yes(Bob has a mother)

Yes.

### mother(?person, ?mother)

- mother(Bob, *mother 1*)
- mother(Liz, *mother 2*)

### share(?one, ?other)

No answers.

## Check results

- [x] mother(?person, ?mother): holds for 2 answers, shares the rules of mother

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
