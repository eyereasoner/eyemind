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

[Ada]: https://example.org/members/ada
[Grace]: https://example.org/members/grace
[loan 1]: https://example.org/loans/1
[loan 3]: https://example.org/loans/3
