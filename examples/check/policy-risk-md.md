# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### report(?rank, ?clause, ?score, ?level, ?problem, ?repair)

- report(1, c1, 100, high, no notice at all, give notice)
- report(2, c3, 97, high, nobody asks for consent, ask for consent)
- report(3, c2, 85, high, the notice is too short, give 14 days)
- report(4, c4, 70, moderate, you cannot take your data along, allow export)

## Check results

- [x] report(?rank, ?clause, ?score, ?level, ?problem, ?repair): holds for 4 answers, shares the rules of score, higher, report, points, level and announced

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
