# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### speed(?thing, ?value)

- speed([bicycle], 10.0e0)
- speed([car], 15.0e0)

### fast(?thing, ?text)

- fast([car], Speed must be at most 10 m/s.)

### fine(?thing)

- fine([bicycle])

### allowed(?kmh)

- allowed(36)

## Check results

- [x] fast(?thing, ?text): holds for 1 answer, shares nothing
- [x] fine(?thing): holds for 1 answer, shares the rules of speed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[bicycle]: https://example.org/readings#bicycle
[car]: https://example.org/readings#car
