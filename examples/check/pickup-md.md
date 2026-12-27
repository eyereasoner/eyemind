# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

| train | bus | atStop | busLeaves | atSchool |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |

### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

| bus | reason | arrival | deadline |
| --- | --- | --- | --- |
| Express | I reach the stop after the bus leaves | 1736 | 1735 |
| Local | I reach the stop after the bus leaves | 1736 | 1728 |
| Riverside | I reach school after it closes | 1803 | 1800 |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
