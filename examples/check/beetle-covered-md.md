# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain inspect(?car)

| car |
| --- |
| beetle |

### open inspect(?car)

No answers.

### open green(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), inspect(beetle), matte(beetle), never green(beetle) |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
