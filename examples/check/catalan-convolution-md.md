# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### catalan(?n, ?number)

- catalan(0, 1)
- catalan(1, 1)
- catalan(2, 2)
- catalan(3, 5)
- catalan(4, 14)
- catalan(5, 42)
- catalan(6, 132)
- catalan(7, 429)
- catalan(8, 1430)
- catalan(9, 4862)
- catalan(10, 16796)
- catalan(11, 58786)
- catalan(12, 208012)

### ways(?what, ?number)

- ways(polygon with 14 sides, 208012)
- ways(polygon with 6 sides, 14)
- ways(product of 13 factors, 208012)

### together(?sum)

- together(6918)

## Check results

- [x] catalan(?n, ?number): holds for 13 answers, shares the rules of catalan and work

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
