# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### shape(?record, ?kind, ?boxes)

- shape((location, sensor, north), location, 2)
- shape((location, sensor, north, 3), location, 3)
- shape((temperature, room, 21), temperature, 2)
- shape((unexpected, on), unexpected, 1)

### rejected(?record, ?kind, ?boxes)

- rejected((location, sensor, north), location, 2)
- rejected((unexpected, on), unexpected, 1)

### receipt(?record, ?receipt)

- receipt((location, sensor, north, 3), (accepted, location, (sensor, north, 3)))
- receipt((temperature, room, 21), (accepted, temperature, (room, 21)))

## Check results

- [x] receipt((?kind, ...?values), (accepted, ?kind, ?values)): holds for 2 answers, shares only record and schema
- [x] rejected(?record, ?kind, ?boxes): holds for 2 answers, shares the rules of shape

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
