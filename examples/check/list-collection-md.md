# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### pick(?order, ?list)

- pick(alpha, ((bolts, 4), (bolts, 4), (nuts, 4)))
- pick(beta, ((washers, 12)))
- pick(empty, ())

### pallets(?order, ?list)

- pallets(alpha, ())
- pallets(beta, ((washers, 12)))
- pallets(empty, ())

## Check results

- [x] pick(?order, ?list): holds for 3 answers, shares only order and line
- [x] pallets(?order, ?list): holds for 3 answers, shares only order and line

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
