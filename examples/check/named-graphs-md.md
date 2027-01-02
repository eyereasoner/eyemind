# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### score([Milan], ?score, ?report)

- score([Milan], 4, [original])
- score([Milan], 6, [corrected])

### different(?who, ?one, ?other)

- different([Milan], [original], [corrected])

## Check results

- [x] score(?who, ?score, ?report): holds for 2 answers, shares only score
- [x] different(?who, ?one, ?other): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Milan]: https://example.org/study/milan
[original]: https://example.org/study/original
[corrected]: https://example.org/study/corrected
