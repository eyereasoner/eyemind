# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### social(?bundle)

- social(g1)

### mentions(?bundle, ?who)

- mentions(g1, Alice)
- mentions(g1, Bob)
- mentions(g1, Carol)
- mentions(g2, Alice)
- mentions(g2, tea)

### topic(?note, ?who)

- topic(note 1, Alice)
- topic(note 1, Bob)
- topic(note 1, Carol)

## Check results

- [x] mentions(?bundle, ?who): holds for 5 answers, shares the rules of sentence and rest
- [x] social(?bundle): holds for 1 answer, shares the rules of sentence and rest

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
