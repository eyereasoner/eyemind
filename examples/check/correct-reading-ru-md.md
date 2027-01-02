# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### current(?station, ?reading)

- current([north], 18)
- current([south], 21)

### history(?station, ?reading)

- history([north], 19)

### replaced(?station)

- replaced([north])

## Check results

- [x] current(?station, ?reading): holds for 2 answers, shares the rules of current, changed and replaced
- [x] history(?station, ?reading): holds for 1 answer, shares the rules of changed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[north]: https://example.org/stations/north
[south]: https://example.org/stations/south
