# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### group(?p, ?r)

- group(nothing, nothing)
- group(nothing, swap12)
- group(swap13, left)
- group(swap13, swap13)
- group(swap23, right)
- group(swap23, swap23)

### lagrange(?all, ?small, ?groups)

- lagrange(6, 2, 3)

### differs(?p, ?r)

- differs(left, swap13)
- differs(right, swap23)
- differs(swap13, left)
- differs(swap23, right)

## Check results

- [x] group(?p, ?r): holds for 6 answers, shares the rules of group, after, together and goes
- [x] differs(?p, ?r): holds for 4 answers, shares the rules of together and goes
- [x] together(?p, ?q, ?r): holds for 36 answers, shares the rules of together and goes

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
