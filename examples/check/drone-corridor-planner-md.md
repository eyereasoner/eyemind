# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### arrives(?actions, ?time, ?money, ?success)

- arrives((fly Gent Brugge, buy permit, public coastline), 3250, 0.014, 0.941094)
- arrives((fly Gent Brugge, buy permit, top up, cross corridor), 3250, 0.015, 0.949845204)
- arrives((fly Gent Brugge, buy permit, top up, public coastline), 3550, 0.017, 0.944999055)
- arrives((fly Gent Brugge, public coastline), 2800, 0.012, 0.9603)
- arrives((fly Gent Brugge, top up, buy permit, cross corridor), 3250, 0.015, 0.949845204)
- arrives((fly Gent Brugge, top up, buy permit, public coastline), 3550, 0.017, 0.944999055)
- arrives((fly Gent Brugge, top up, public coastline), 3100, 0.015, 0.96428475)
- arrives((fly Gent Kortrijk, emergency charge, get zone permit, direct corridor), 3500, 0.02, 0.94356004545)
- arrives((fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor), 5150, 0.024, 0.94034675196)
- arrives((fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor), 5150, 0.024, 0.94034675196)
- arrives((fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline), 5000, 0.024, 0.9546419025)
- arrives((fly Gent Kortrijk, get zone permit, emergency charge, direct corridor), 3500, 0.02, 0.94356004545)
- arrives((fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor), 5000, 0.023, 0.958577964498)
- arrives((fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline), 5300, 0.025, 0.9536872605975)
- arrives((train Gent Brugge, buy permit, cross corridor), 3050, 0.018, 0.9594396)
- arrives((train Gent Brugge, buy permit, public coastline), 3350, 0.02, 0.9545445)
- arrives((train Gent Brugge, public coastline), 2900, 0.018, 0.974025)

### plans(?number)

- plans(17)

## Check results

- [x] arrives(?actions, ?time, ?money, ?success): holds for 17 answers, shares the rules of arrives, plan and act

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
