# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### lampAfter(?number, ?state)

- lampAfter(7, on)
- lampAfter(1000000, off)
- lampAfter(1000000000000000000000000000001, on)

### certain never endless(?task)

- certain never endless(pressing)
- certain never endless(running)

### open stops(?task)

- open stops(counting): endless(counting), never stops(counting)

## Check results

- [x] lampAfter(?number, ?state): holds for 3 answers, shares the rules of lampAfter

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
