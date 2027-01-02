# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### line(?number, ?text)

- line(0, (fruit, number, each, together))
- line(1, (pear, 4, 0.75, 3))
- line(2, (apple, 6, 0.5, 3))
- line(3, (total, "", "", 6))

## Check results

- [x] line(?number, ?text): holds for 4 answers, shares the rules of line and cost

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
