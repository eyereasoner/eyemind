# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### arrives(?n, ?numbers)

- arrives(1, (1))
- arrives(2, (2, 1))
- arrives(3, (3, 10, 5, 16, 8, 4, 2, 1))
- arrives(4, (4, 2, 1))
- arrives(5, (5, 16, 8, 4, 2, 1))
- arrives(6, (6, 3, 10, 5, 16, 8, 4, 2, 1))
- arrives(7, (7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(8, (8, 4, 2, 1))
- arrives(9, (9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(10, (10, 5, 16, 8, 4, 2, 1))
- arrives(11, (11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(12, (12, 6, 3, 10, 5, 16, 8, 4, 2, 1))
- arrives(13, (13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(14, (14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(15, (15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(16, (16, 8, 4, 2, 1))
- arrives(17, (17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(18, (18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(19, (19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1))
- arrives(20, (20, 10, 5, 16, 8, 4, 2, 1))

### longest(?n, ?length)

- longest(18, 21)
- longest(19, 21)

### lost(?n)

No answers.

## Check results

- [x] arrives(?n, ?numbers): holds for 20 answers, shares the rules of start

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
