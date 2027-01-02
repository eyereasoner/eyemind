# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### goldbach(?number, ?p, ?rest)

- goldbach(4, 2, 2)
- goldbach(8, 3, 5)
- goldbach(16, 3, 13)
- goldbach(32, 3, 29)
- goldbach(64, 3, 61)
- goldbach(128, 19, 109)
- goldbach(256, 5, 251)
- goldbach(512, 3, 509)
- goldbach(1024, 3, 1021)
- goldbach(2048, 19, 2029)
- goldbach(4096, 3, 4093)
- goldbach(8192, 13, 8179)
- goldbach(16384, 3, 16381)
- goldbach(32768, 19, 32749)
- goldbach(65536, 17, 65519)

## Check results

- [x] goldbach(?number, ?p, ?rest): holds for 15 answers, shares the rules of split, number, tried, divisible, power, prime and composite
- [x] power(?n, ?number): holds for 15 answers, shares the rules of power

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
