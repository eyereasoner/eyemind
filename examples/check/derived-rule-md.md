# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### rule(?group, ?action, ?thing)

- rule(member, read, report)

### may(?person, ?action, ?thing)

- may(Alice, read, report)

## Check results

- [x] may(?person, ?action, ?thing): holds for 1 answer, shares only group, active and policy

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
