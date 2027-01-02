# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### connected(?x, ?y)

- connected(a, b)
- connected(a, d)
- connected(b, d)

### reported(?source, ?link)

- reported(rumor, (b, link, c))
- reported(survey, (a, link, b))
- reported(survey, (b, link, d))

## Check results

- [x] connected(?x, ?y): holds for 3 answers, shares only note and weight
- [x] reported(?source, ?link): holds for 3 answers, shares the rules of reported

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
