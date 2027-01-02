# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### over(?station, ?hour, ?more)

- over(Havenkade, 9, 14)
- over(Havenkade, 10, 2)
- over(Stationsplein, 8, 5)
- over(Stationsplein, 9, 31)

### times(?station, ?number)

- times(Havenkade, 2)
- times(Parkweg, 0)
- times(Stationsplein, 2)

### highest(?station, ?value)

- highest(Havenkade, 214)
- highest(Parkweg, 81)
- highest(Stationsplein, 231)

### gap(?station, ?hour, ?reason)

- gap(Parkweg, 9, nobody knows)
- gap(Stationsplein, 10, maintenance)

## Check results

- [x] cell(?station, ?hour, ?value): holds for 15 answers, shares the rules of cell
- [x] highest(?station, ?value): holds for 3 answers, shares the rules of cell

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
