## Answers

### best(?ready)

- best(9)

### optimal(?ready, ?one, ?two, ?three)

- optimal(9, (0, 3), (0, 5), (3, 5))
- optimal(9, (0, 3), (0, 5), (3, 6))
- optimal(9, (0, 3), (1, 5), (3, 5))
- optimal(9, (0, 3), (1, 5), (3, 6))
- optimal(9, (0, 4), (0, 5), (3, 6))
- optimal(9, (0, 4), (1, 5), (3, 6))
- optimal(9, (0, 4), (2, 5), (3, 6))
- optimal(9, (2, 5), (0, 5), (0, 2))
- optimal(9, (2, 6), (0, 5), (0, 2))
- optimal(9, (2, 6), (0, 5), (0, 3))
- optimal(9, (2, 6), (1, 5), (0, 3))

### plans(?number)

- plans(35)

## Check results

- [x] best(?ready): holds for 1 answer, shares only job
- [x] optimal(?ready, (?a, ?b), (?c, ?d), (?e, ?f)): holds for 11 answers, shares only hour
