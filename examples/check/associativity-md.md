# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### complete(?table)

- complete(changed)
- complete(cyclic)

### identity(?table, ?x)

- identity(changed, e)
- identity(cyclic, e)

### commutative(?table)

- commutative(changed)
- commutative(cyclic)

### associative(?table)

- associative(cyclic)

### differs(?table, ?triple, ?left, ?right)

- differs(changed, (a, a, b), e, a)
- differs(changed, (a, b, b), b, a)
- differs(changed, (b, a, a), a, e)
- differs(changed, (b, b, a), a, b)

## Check results

- [x] identity(?table, ?x): holds for 2 answers, shares the rules of identity, complete and changes
- [x] differs(?table, (?x, ?y, ?z), ?left, ?right): holds for 4 answers, shares the rules of differs

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
