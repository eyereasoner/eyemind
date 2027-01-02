# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### decided(?name, ?root, ?end)

- decided(not not (p or q), 1, 1)
- decided(p at the end, 0, 1)
- decided(p implies p or q, 1, 1)
- decided(p or not p, 0, 1)
- decided(p or q, 0, 1)

## Check results

- [x] truth(?n, ?formula, (?r, ?s, ?t, ?u)): holds for 34 answers, shares only levels
- [x] decided(?name, ?root, ?end): holds for 5 answers, shares only asked

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
