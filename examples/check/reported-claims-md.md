# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### acquired(?buyer, ?target)

- acquired(Acme, WidgetCo)

### supports(?first, ?second)

- supports(blog, wire)
- supports(wire, blog)

### leak(?source, ?what)

- leak(tabloid, memo)

### culprit(?source, ?who)

No answers.

### mentions(?source, ?other)

No answers.

## Check results

- [x] acquired(?buyer, ?target): holds for 1 answer, shares only says
- [x] supports(?first, ?second): holds for 2 answers, shares the rules of supports

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
