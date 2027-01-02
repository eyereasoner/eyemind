## Answers

### developer(?person, ?level)

- developer([Ada], 3)
- developer([Linus], 2)

### joins(?person, ?team)

- joins([Ada], platform)
- joins([Linus], tools)

### contact(?person, ?manager)

- contact([Ada], [Grace])
- contact([Linus], nobody)

## Check results

- [x] developer(?person, ?level): holds for 2 answers, shares the rules of developer and away

[Ada]: https://example.org/staff#ada
[Linus]: https://example.org/staff#linus
[Grace]: https://example.org/staff#grace
