# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### balance(?cow, ?energy)

- balance(early, -43.5)
- balance(late, 20.4)
- balance(middle, 7.05)
- balance(pasture, -8)

### supports(?cow, ?kilograms)

- supports(early, 26.40625)
- supports(late, 24.375)
- supports(middle, 30.203125)
- supports(pasture, 11.5)

### group(?cow, ?group)

- group(early, short)
- group(late, to spare)
- group(middle, in balance)
- group(pasture, in balance)

## Check results

- [x] balance(?cow, ?energy): holds for 4 answers, shares the rules of needs
- [x] group(?cow, ?group): holds for 4 answers, shares the rules of group, balance and needs

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
