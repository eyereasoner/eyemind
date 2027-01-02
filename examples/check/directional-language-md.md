# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### display(?sign, ?text, ?language, ?direction)

- display(welcome, Welcome, en, ltr)
- display(welcome, مرحبا, ar, rtl)

### align(?text, ?side)

- align(Welcome, left)
- align(مرحبا, right)

### mixed(?sign)

- mixed(welcome)

## Check results

- [x] align(?text, ?side): holds for 2 answers, shares the rules of align and display
- [x] mixed(?sign): holds for 1 answer, shares only label

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
