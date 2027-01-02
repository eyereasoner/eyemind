# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### result(?tape, ?out)

- result((), (1, "#"))
- result((1, 0, 1, 0, 0, 1), (1, 0, 1, 0, 1, 0, "#"))
- result((1, 0, 1, 1, 1, 1), (1, 1, 0, 0, 0, 0, "#"))
- result((1, 1, 1, 1, 1, 1), (1, 0, 0, 0, 0, 0, 0, "#"))

### moves(?tape, ?n)

- moves((), 2)
- moves((1, 0, 1, 0, 0, 1), 9)
- moves((1, 0, 1, 1, 1, 1), 12)
- moves((1, 1, 1, 1, 1, 1), 14)

## Check results

- [x] result(?tape, ?out): holds for 4 answers, shares only tape
- [x] result((?a, ?b, ?c, ?d, ?e, ?f), (?u, ?v, ?w, ?x, ?y, ?z, "#")): holds for 2 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
