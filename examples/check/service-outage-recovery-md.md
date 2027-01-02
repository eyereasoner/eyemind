# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### broken(?part)

- broken(app)
- broken(checkout service)
- broken(payment service)
- broken(website)

### best(?plan, ?cost)

- best((catalog replica, bank backup), 3)

## Check results

- [x] best(?plan, ?cost): holds for 1 answer, shares the rules of plan, works, choice and waits
- [x] broken(?part): holds for 4 answers, shares the rules of works, waits, plan and choice

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
