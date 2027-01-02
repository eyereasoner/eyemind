# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### route(?start, ?goal, ?route, ?distance)

- route(a, a, (a), 0)
- route(a, f, (a, c, b, d, e, f), 13)
- route(f, a, (f, e, d, b, c, a), 13)

### distance(a, ?place, ?distance)

- distance(a, a, 0)
- distance(a, b, 3)
- distance(a, c, 2)
- distance(a, d, 8)
- distance(a, e, 10)
- distance(a, f, 13)

## Check results

- [x] distance(?start, ?place, ?n): holds for 12 answers, shares the rules of distance, way, wet, later and runs
- [x] route(?start, ?goal, ?route, ?distance): holds for 3 answers, shares the rules of distance, wet, later, runs and way

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
