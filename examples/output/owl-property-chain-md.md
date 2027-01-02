## Answers

### relation(?from, ?word, ?to)

- relation(Alice, grandparent, Carol)
- relation(Alice, great-grandparent, Dave)
- relation(Bob, grandparent, Dave)

## Check results

- [x] relation(?from, grandparent, ?to): holds for 2 answers, shares only link
- [x] relation(?from, great-grandparent, ?to): holds for 1 answer, shares the rules of relation and walk
