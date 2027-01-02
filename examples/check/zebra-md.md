# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### answer(?water, ?zebra)

- answer(Norwegian, Japanese)

### street(?people, ?drinks, ?pets)

- street((3, 4, 2, 1, 5), (5, 2, 3, 4, 1), (4, 3, 1, 2, 5))

## Check results

- [x] street(?people, ?drinks, ?pets): holds for 1 answer, shares the rules of street, brands, drinks, colours and people

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
