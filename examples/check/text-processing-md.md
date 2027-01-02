# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### name(?sensor, ?name)

- name(first, (sensor, 0, 0, 4, 2))
- name(second, (sensor, 7))

### number(?sensor, ?number)

- number(first, 42)
- number(second, 7)

### refused(?sensor)

- refused(empty)
- refused(letters)
- refused(signed)

## Check results

- [x] number(?sensor, ?number): holds for 2 answers, shares only reading
- [x] name(?sensor, (sensor, ...?digits)): holds for 2 answers, shares only reading

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
