## Answers

### says(?list, ?x)

- says((1, 5, 3), 1)
- says((3), 3)
- says((5, 3), 3)

### largest(?list, ?x)

- largest((1, 5, 3), 5)
- largest((3), 3)
- largest((5, 3), 5)

### blame(?list, ?said, ?expected)

- blame((5, 3), 3, 5)

## Check results

- [x] blame(?list, ?said, ?expected): holds for 1 answer, shares the rules of part
- [x] largest(?list, ?x): holds for 3 answers, shares the rules of part and exceeded
