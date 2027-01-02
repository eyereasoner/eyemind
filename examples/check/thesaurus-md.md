# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### under(?word, ?wide)

- under([active travel], [travel])
- under([cycling], [active travel])
- under([cycling], [travel])

### equal(?a, ?b)

- equal([bike travel], [bike travel])
- equal([bike travel], [biking])
- equal([bike travel], [cycling])
- equal([biking], [bike travel])
- equal([biking], [biking])
- equal([biking], [cycling])
- equal([cycling], [bike travel])
- equal([cycling], [biking])
- equal([cycling], [cycling])

### related(?a, ?b)

- related([cycling], [walking])
- related([walking], [cycling])

### listed(?word, ?top)

- listed([cycling], [travel])

## Check results

- [x] under(?word, ?wide): holds for 3 answers, shares the rules of under
- [x] equal(?a, ?b): holds for 9 answers, shares the rules of equal
- [x] related(?a, ?b): holds for 2 answers, shares the rules of related

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[active travel]: https://example.org/transport#activeTravel
[travel]: https://example.org/transport#travel
[cycling]: https://example.org/transport#cycling
[bike travel]: https://example.org/transport#bikeTravel
[biking]: https://example.org/transport#biking
[walking]: https://example.org/transport#walking
