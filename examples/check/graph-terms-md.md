# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### true(?s, ?p, ?o)

- true(Alice, likes, pasta)
- true(Alice, likes, pizza)
- true(Alice, likes, spaghetti)
- true(Bob, is, wise)

### about(Lois Lane, ?name)

- about(Lois Lane, Superman)

### equal(G1, ?other)

- equal(G1, G2)

### says(Tom, ?what)

- says(Tom, (Tom, is, wise))

## Check results

- [x] equal(?g, ?h): holds for 2 answers, shares the rules of equal and compare
- [x] about(?who, ?name): holds for 1 answer, shares the rules of about

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
