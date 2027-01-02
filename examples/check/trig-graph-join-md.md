# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reported(?sensor, ?station, ?value)

- reported([sensor 1], [station 7], 21.5)

### anonymous(?sensor, ?envelope)

- anonymous([sensor 2], [the loose envelope])

## Check results

- [x] reported(?sensor, ?station, ?value): holds for 1 answer, shares the rules of reported

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[sensor 1]: https://example.org/sensor1
[station 7]: https://example.org/station7
[sensor 2]: https://example.org/sensor2
[the loose envelope]: https://example.org/looseGraph
