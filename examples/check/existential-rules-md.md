# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### hasParent(?child, ?parent)

| child | parent |
| --- | --- |
| Ann | *parent 1* |
| Bob | *parent 2* |
| Dan | Eve |
| Fay | Eve |

### sibling(?one, ?other)

| one | other |
| --- | --- |
| Dan | Fay |
| Fay | Dan |

### invoice(?customer, ?invoice)

| customer | invoice |
| --- | --- |
| Carl | *invoice 1* |
| Dora | *invoice 2* |

### attends(?person, ?meeting)

| person | meeting |
| --- | --- |
| Ann | *meeting 1* |
| Dora | *meeting 1* |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
