# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### report(?name, ?duty, ?amperes, ?volts)

- report(demo, 0.20833333, 0.35984848, 0.00191409)

### steady(?name)

- steady(demo)

## Check results

- [x] current(?name, ?amperes): holds for 1 answer, shares only in, out, coil and frequency

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
