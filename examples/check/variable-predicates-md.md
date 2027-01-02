# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### field(Alice, ?name, ?value, ?from)

- field(Alice, age, 30, source\_age)
- field(Alice, name, Alice, source\_name)

### untranslated(?who, ?word)

- untranslated(Alice, source\_zip)

## Check results

- [x] field(?who, ?ours, ?value, ?theirs): holds for 2 answers, shares the rules of field
- [x] untranslated(?who, ?word): holds for 1 answer, shares only record and means

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
