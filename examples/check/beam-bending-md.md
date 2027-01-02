# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### stress(?beam, ?kilopascals)

- stress(floor, 11250)
- stress(light shelf, 8333.333)
- stress(overloaded floor, 22500)
- stress(taller floor, 5000)

### verdict(?beam, ?verdict)

- verdict(floor, holds)
- verdict(light shelf, holds)
- verdict(overloaded floor, over the limit)
- verdict(taller floor, holds)

### times(?beam, ?other, ?times)

- times(floor, taller floor, 2.25)
- times(overloaded floor, floor, 2)
- times(overloaded floor, taller floor, 4.5)

## Check results

- [x] stress(?beam, ?stress): holds for 4 answers, shares the rules of stress
- [x] times(?beam, ?other, ?times): holds for 3 answers, shares only beam

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
