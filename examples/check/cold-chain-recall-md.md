# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### conflict(?handover, ?batch)

- conflict(first, A)

### chosen(?batch, ?meter, ?degrees)

- chosen(A, logger, 9.4)
- chosen(B, logger, 7.5)

### aside(?batch)

- aside(A)

### tell(?place, ?batch)

- tell(north depot, A)
- tell(station shop, A)

### inspect(?batch, ?task)

- inspect(A, *task 1*)

## Check results

- [x] chosen(?batch, ?meter, ?degrees): holds for 2 answers, shares the rules of current, chosen and replaced
- [x] aside(?batch): holds for 1 answer, shares the rules of chosen, current, replaced and aside
- [x] tell(?place, ?batch): holds for 2 answers, shares the rules of aside, chosen, current and replaced

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
