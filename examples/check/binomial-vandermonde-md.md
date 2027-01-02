# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### choose(22, 8, ?ways)

- choose(22, 8, 319770)

### together(?ways)

- together(319770)

### choose(24, 12, ?ways)

- choose(24, 12, 2704156)

### choose(100, 50, ?ways)

- choose(100, 50, 100891344545564193334812497256)

### row\_sum(?n, ?sum)

- row\_sum(12, 4096)

## Check results

- [x] together(?ways): holds for 1 answer, shares the rules of choose, asked and factorial
- [x] row\_sum(?n, ?sum): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
