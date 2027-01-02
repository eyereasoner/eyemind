# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### record(?order, ?record)

- record(first, *record 1*)
- record(second, *record 2*)

### recorded(?record, ?who, ?day)

- recorded(*record 1*, Alice, 2026-11-12)
- recorded(*record 2*, Alice, 2026-11-12)

## Check results

- [x] recorded(?record, ?who, ?day): holds for 2 answers, shares the rules of record and recorded

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
