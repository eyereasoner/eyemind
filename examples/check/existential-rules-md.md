# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### hasParent(?child, ?parent)

- hasParent(Ann, *parent 1*)
- hasParent(Bob, *parent 2*)
- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### sibling(?one, ?other)

- sibling(Dan, Fay)
- sibling(Fay, Dan)

### invoice(?customer, ?invoice)

- invoice(Carl, *invoice 1*)
- invoice(Dora, *invoice 2*)

### attends(?person, ?meeting)

- attends(Ann, *meeting 1*)
- attends(Dora, *meeting 1*)

## Check results

- [x] sibling(?one, ?other): holds for 2 answers, shares the rules of sibling and hasParent
- [x] person(?person): holds for 2 answers, shares only person
- [x] invoice(?customer, ?invoice): holds for 2 answers, shares the rules of invoice
- [x] attends(?person, ?meeting): holds for 2 answers, shares the rules of attends and meeting

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
