# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### alert(?number, ?sensor, ?degrees)

- alert(2, [sensor A], 29)

## Check results

- [x] alert(?number, ?sensor, ?degrees): holds for 1 answer, shares only offset, payload, temperature and limit

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[sensor A]: https://example.org/alerts#sensorA
