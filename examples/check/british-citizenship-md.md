# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### citizen(?who)

- citizen(Anna)
- citizen(Ben)
- citizen(Eve)
- citizen(Gwen)

### qualifies(?parent, ?child)

- qualifies(Anna, Ben)
- qualifies(Anna, Jo)
- qualifies(Farid, Anna)
- qualifies(Gwen, Hugo)

## Check results

- [x] qualifies(?parent, ?child): holds for 4 answers, shares only parent
- [x] citizen(?who): holds for 4 answers, shares only born and contrary

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
