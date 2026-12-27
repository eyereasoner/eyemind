# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain inspect(?car)

| car |
| --- |
| beetle |

### certain new(?car)

| car |
| --- |
| beetle |

### certain never old(?car)

| car |
| --- |
| beetle |

### open paint\_test(?car)

| car | open case |
| --- | --- |
| beetle | glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle) |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
