# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### answers(?number)

- answers(100)

### relation(d, ?name, ?j)

- relation(d, before, i)
- relation(d, before, j)
- relation(d, during, h)
- relation(d, equals, d)
- relation(d, meets, b)
- relation(d, met by, f)
- relation(d, overlapped by, a)
- relation(d, overlapped by, e)
- relation(d, overlaps, c)
- relation(d, started by, g)

### relation(i, ?name, ?j)

- relation(i, after, a)
- relation(i, after, b)
- relation(i, after, c)
- relation(i, after, d)
- relation(i, after, e)
- relation(i, after, f)
- relation(i, after, g)
- relation(i, equals, i)
- relation(i, met by, h)
- relation(i, met by, j)

## Check results

- [x] relation(?i, ?name, ?j): holds for 100 answers, shares the rules of relation, slot and first
- [x] answers(?number): holds for 1 answer, shares the rules of slot

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
