# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### father(?child, ?father)

- father(Ann, *father 1*)
- father(Jo, Bob)

### man(?father)

- man(Bob)
- man(*father 1*)

### alarm(?child)

No answers.

## Check results

- [x] father(?child, ?father): holds for 2 answers, shares the rules of father and named
- [x] man(?father): holds for 2 answers, shares the rules of father, man and named

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
