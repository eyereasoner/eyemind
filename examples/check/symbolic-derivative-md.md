# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### answer(?name, ?d)

- answer(line, (plus, 1, 0))
- answer(logarithms, (divide, (divide, 1, x), (log, x)))
- answer(product, (plus, (times, (plus, 1, 0), (times, (plus, (power, x, 2), 2), (plus, (power, x, 3), 3))), (times, (plus, x, 1), (plus, (times, (plus, (times, (times, 2, (power, x, 1)), 1), 0), (plus, (power, x, 3), 3)), (times, (plus, (power, x, 2), 2), (plus, (times, (times, 3, (power, x, 2)), 1), 0))))))
- answer(quotient, (divide, (minus, (times, 0, (minus, x, 1)), (times, y, (minus, 1, 0))), (power, (minus, x, 1), 2)))
- answer(square, (plus, (times, 1, x), (times, x, 1)))

## Check results

- [x] answer(?name, ?d): holds for 5 answers, shares the rules of answer, derivative, part and fork
- [x] answer(square, (plus, (times, ?a, ?u), (times, ?v, ?b))): holds for 1 answer, shares the rules of answer, derivative, part and fork

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
