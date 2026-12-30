# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### [type]([Socrates], ?class)

- [type]([Socrates], [Human])
- [type]([Socrates], [Mortal])

## Check results

- [x] [type](?human, [Human]): holds for 1 answer, shares the rules of [type]

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[Socrates]: http://example.org/socrates#Socrates
[Human]: http://example.org/socrates#Human
[Mortal]: http://example.org/socrates#Mortal
