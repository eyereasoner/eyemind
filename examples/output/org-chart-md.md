## Answers

### team(?name, ?number, ?names)

- team(Ada, 6, (Alan, Barbara, Dennis, Grace, Ken, Linus))
- team(Alan, 1, (Dennis))
- team(Grace, 3, (Alan, Barbara, Dennis))
- team(Linus, 1, (Ken))

### largest(?name)

- largest(Ada)

## Check results

- [x] team(?name, ?number, ?names): holds for 4 answers, shares nothing
- [x] largest(?name): holds for 1 answer, shares the rules of team, manager and under
