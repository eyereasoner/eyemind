# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ackermann(?x, ?y, ?a)

- ackermann(0, 6, 7)
- ackermann(1, 2, 4)
- ackermann(1, 7, 9)
- ackermann(2, 2, 7)
- ackermann(2, 9, 21)
- ackermann(3, 4, 125)
- ackermann(3, 14, 131069)
- ackermann(4, 0, 13)
- ackermann(4, 1, 65533)
- ackermann(5, 0, 65533)

### giant(?x, ?y, ?digits, ?ending)

- giant(4, 2, 19729, 5719156733)

## Check results

- [x] ackermann(3, 4, ?a): holds for 1 answer, shares nothing
- [x] ackermann(4, 0, ?a): holds for 1 answer, shares nothing
- [x] ackermann(4, 1, ?a): holds for 1 answer, shares the rules of ackermann and tower
- [x] ackermann(5, 0, ?a): holds for 1 answer, shares the rules of ackermann and tower

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
