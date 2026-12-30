# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain inspect(?vehicle)

- certain inspect(beetle)
- certain inspect(truck)
- certain inspect(van)

### open coating\_test(?vehicle)

- open coating\_test(beetle): green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)
- open coating\_test(van): green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)

## Check results

- [x] kind(?vehicle, ?kind): holds for 3 answers, shares only kind

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
