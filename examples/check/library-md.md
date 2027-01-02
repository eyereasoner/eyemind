# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### borrowed(?member, ?title)

- borrowed([Ada], Dune)
- borrowed([Ada], Good Omens)
- borrowed([Grace], Solaris)

### overdue(?loan, ?title)

- overdue([loan 1], Dune)
- overdue([loan 3], Good Omens)

## Check results

- [x] overdue(?loan, ?title): holds for 2 answers, shares only due, loan and title
- [x] borrowed(?member, ?title): holds for 3 answers, shares the rules of borrowed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Ada]: https://example.org/members/ada
[Grace]: https://example.org/members/grace
[loan 1]: https://example.org/loans/1
[loan 3]: https://example.org/loans/3
