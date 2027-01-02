# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### group(?key, ?words)

- group((b, e, l, o, w), ((b, e, l, o, w), (b, o, w, e, l), (e, l, b, o, w)))
- group((e, i, l, n, s, t), ((e, n, l, i, s, t), (l, i, s, t, e, n), (s, i, l, e, n, t)))
- group((e, n, o, s, t), ((n, o, t, e, s), (o, n, s, e, t), (s, t, o, n, e), (t, o, n, e, s)))
- group((g, h, i, n, t), ((n, i, g, h, t), (t, h, i, n, g)))

## Check results

- [x] group(?key, ?words): holds for 4 answers, shares the rules of key, letter and rest
- [x] key(?word, ?key): holds for 14 answers, shares only word

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
