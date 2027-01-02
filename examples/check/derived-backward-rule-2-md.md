# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### type(Socrates, ?kind)

- type(Socrates, human)
- type(Socrates, mortal)

### passed(?what)

- passed(test)

## Check results

- [x] type(?who, mortal): holds for 1 answer, shares the rules of type and kind
- [x] passed(?what): holds for 1 answer, shares the rules of type and kind

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
