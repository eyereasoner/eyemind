# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### event(?line, ?event, ?user, ?ip, ?trace)

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### alarm(?user, ?ip, ?trace)

- alarm(Alice, "203.0.113.9", 4bf92f35)

### unreadable(?line)

- unreadable(4)

## Check results

- [x] alarm(?user, ?ip, ?trace): holds for 1 answer, shares the rules of field and event
- [x] unreadable(?line): holds for 1 answer, shares the rules of field

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
