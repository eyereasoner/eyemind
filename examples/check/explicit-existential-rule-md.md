# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### mother(?human, ?mother)

- mother(Ann, *mother 1*)
- mother(Tom, *mother 2*)

### again(?human)

- again(Ann)
- again(Tom)

### teacher(?human, ?teacher)

- teacher(Ann, *teacher 1*)
- teacher(Tom, *teacher 2*)

### known(?human, ?what)

No answers.

## Check results

- [x] mother(?human, ?mother): holds for 2 answers, shares the rules of mother
- [x] teacher(?human, ?teacher): holds for 2 answers, shares the rules of teacher

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
