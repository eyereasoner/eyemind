# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### result(now, ?who, ?fee, ?back, ?how)

- result(now, Anna, 600, 1800, money in 14 days)
- result(now, Ben, 1800, 0, money in 14 days)
- result(now, Chloe, 0, 1500, money in 14 days)
- result(now, David, 2100, 0, money in 14 days)
- result(now, Emma, 0, 1200, money in 14 days)
- result(now, Farid, 0, 1600, "a voucher, as agreed")

### refused(?booking, ?why)

- refused(b7, the trip has begun)
- refused(b8, only the person who booked can cancel)

### changed(?who, ?now, ?revision)

- changed(David, (2100, money in 14 days), (0, money in 14 days))
- changed(Farid, (0, "a voucher, as agreed"), (0, "a voucher for 12 months, and money for what is left"))

### handled(?rules, ?complaint, ?when)

- handled(now, no refund, when national law says so)
- handled(now, pool closed, when national law says so)
- handled(revision, no refund, "a reply in 7 days, and reasons in 60")
- handled(revision, pool closed, "a reply in 7 days, and reasons in 60")

## Check results

- [x] result(?rules, ?who, ?fee, ?back, ?how): holds for 12 answers, shares the rules of result, refused, allowed, free, took and stopped
- [x] changed(?who, (?fee, ?how), (?new, ?other)): holds for 2 answers, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
