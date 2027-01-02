# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### judgment(?day, ?judgment)

- judgment(2026-01-31, no findings)
- judgment(2026-02-10, first support)
- judgment(2026-03-10, mixed)
- judgment(2026-04-10, support that was repeated)

### used(?day, ?report, ?study, ?finding)

- used(2026-02-10, first report, pilot, cooler)
- used(2026-03-10, first report, pilot, cooler)
- used(2026-03-10, second report, replication, unclear)
- used(2026-04-10, corrected report, replication, cooler)
- used(2026-04-10, first report, pilot, cooler)

## Check results

- [x] review(?day): holds for 4 answers, shares only review
- [x] used(?day, ?report, ?study, ?finding): holds for 5 answers, shares the rules of used and newer

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
