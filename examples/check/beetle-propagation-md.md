# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain varnished(?car)

| car |
| --- |
| beetle |

### open matte(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle) |

### open glossy(?car)

| car | open case |
| --- | --- |
| beetle | green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle) |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
