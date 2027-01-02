# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### delivery(?order, ?record)

- delivery(order1, *record 1*)
- delivery(order2, *record 2*)

### ready(?record)

- ready(*record 1*)
- ready(*record 2*)

### records(?number)

- records(2)

## Check results

- [x] delivery(?order, ?record): holds for 2 answers, shares the rules of delivery

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
