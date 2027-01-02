# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### walk(?network)

- walk(six)

### problem(?network, ?what)

- problem(chain, odd point)
- problem(triangles, not connected)

### lines(?network, ?a, ?number)

- lines(chain, 1, 1)
- lines(chain, 2, 2)
- lines(chain, 3, 1)
- lines(six, 1, 4)
- lines(six, 2, 4)
- lines(six, 3, 4)
- lines(six, 4, 4)
- lines(six, 5, 2)
- lines(six, 6, 4)
- lines(triangles, 1, 2)
- lines(triangles, 2, 2)
- lines(triangles, 3, 2)
- lines(triangles, 4, 2)
- lines(triangles, 5, 2)
- lines(triangles, 6, 2)

## Check results

- [x] walk(?network): holds for 1 answer, shares the rules of point and joined
- [x] start(?network, ?a): holds for 3 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
