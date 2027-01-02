# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### finding(?what, ?problem, ?value)

- finding(c1, two addresses, (ada@example.org, ada.new@example.org))
- finding(c2, empty address, 6)
- finding(c3, no address, none)
- finding(o2, unknown customer, c9)
- finding(o3, negative amount, -5)
- finding(o3, order stands there twice, (9, 10))
- finding(shipment, no such record, 2)

### problems(?number)

- problems(7)

## Check results

- [x] finding(?what, ?problem, ?value): holds for 7 answers, shares the rules of finding, customer and reachable

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
