# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### relative(Lia, ?who)

- relative(Lia, Carl)
- relative(Lia, Noor)

### onlyDaughters(?parent)

- onlyDaughters(Carl)

### noGrandchildren(?parent)

- noGrandchildren(Noor)

### parent(?parent, ?child)

- parent(Ada, Carl)
- parent(Ben, Carl)
- parent(Ben, Eva)
- parent(Carl, Lia)
- parent(Carl, Noor)
- parent(Noor, Finn)

### hasGrandchild(?grandparent)

- hasGrandchild(Ada)
- hasGrandchild(Ben)
- hasGrandchild(Carl)

### mother(?mother, ?child)

- mother(Ada, Carl)
- mother(Noor, Finn)

## Check results

- [x] onlyDaughters(?parent): holds for 1 answer, shares only parent
- [x] noGrandchildren(?parent): holds for 1 answer, shares only parent
- [x] mother(?mother, ?child): holds for 2 answers, shares only parent
- [x] relative(?a, ?b): holds for 16 answers, shares the rules of relative

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
