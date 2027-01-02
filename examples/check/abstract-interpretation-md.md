# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### has(?program, ?point, ?sign)

- has(countdown, body, positive)
- has(countdown, body, zero)
- has(countdown, divide, zero)
- has(countdown, left, positive)
- has(countdown, loop, positive)
- has(countdown, loop, zero)
- has(countdown, right, positive)
- has(countdown, right, zero)
- has(countdown, start, negative)
- has(countdown, start, positive)
- has(countdown, start, zero)
- has(guarded, divide, positive)
- has(guarded, left, positive)
- has(guarded, right, positive)
- has(guarded, right, zero)
- has(guarded, start, negative)
- has(guarded, start, positive)
- has(guarded, start, zero)
- has(guarded, stop, zero)
- has(guarded, test, positive)
- has(guarded, test, zero)

### warning(?program)

- warning(countdown)

### safe(?program)

- safe(guarded)

## Check results

- [x] has(?program, divide, ?sign): holds for 2 answers, shares the rules of has and makes

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
