## Answers

### loves(?person, ?someone)

- loves(Bob, [someone])
- loves(Liz, [someone])

### favourite(?person, ?own)

- favourite(Bob, *own 1*)
- favourite(Liz, *own 2*)

### same(?how, ?one, ?other)

- same(loves, Bob, Liz)
- same(loves, Liz, Bob)

## Check results

- [x] loves(?person, ?someone): holds for 2 answers, shares the rules of loves
- [x] favourite(?person, ?own): holds for 2 answers, shares the rules of favourite

[someone]: #beloved
