# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### open(?station, ?report)

- open(North Station, notice)

### unconfirmed(?station, ?issuer)

- unconfirmed(South Station, traveller)

## Check results

- [x] open(?station, ?report): holds for 1 answer, shares only report
- [x] unconfirmed(?station, ?issuer): holds for 1 answer, shares only report and trusted

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
