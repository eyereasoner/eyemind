# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### messages(?total)

- messages(3)

### observation(?number, ?reading, ?degrees)

- observation(1, *blank node 1*, 22)
- observation(3, *blank node 2*, 23)

### heartbeat(?number)

- heartbeat(2)

### mixed(?one, ?other)

No answers.

## Check results

- [x] messages(?total): holds for 1 answer, shares only offset
- [x] observation(?number, ?reading, ?degrees): holds for 2 answers, shares the rules of observation

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
