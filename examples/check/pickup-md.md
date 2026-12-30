# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- take(1712, Express, 1734, 1735, 1750)

### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

## Check results

- [x] take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool): holds for 1 answer, shares the rules of inTime
- [x] train(?train, ?arrived, ?atStop): holds for 3 answers, shares only train

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
