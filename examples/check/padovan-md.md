# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### padovan(?n, ?number)

- padovan(1, 1)
- padovan(2, 1)
- padovan(3, 1)
- padovan(4, 2)
- padovan(5, 2)
- padovan(10, 9)
- padovan(91, 70748973084)
- padovan(100, 888855064897)
- padovan(283, 19834325738278984504790864536272129)

### ratio(?n, ?ratio)

- ratio(1, 1)
- ratio(2, 1)
- ratio(3, 2)
- ratio(4, 1)
- ratio(5, 1.5)
- ratio(10, 1.333333333333)
- ratio(91, 1.324717957245)
- ratio(100, 1.324717957245)
- ratio(283, 1.324717957245)

## Check results

- [x] three(?n, ?a, ?b, ?c): holds for 285 answers, shares only last

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
