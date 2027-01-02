## Answers

### holds(?map, ?way)

- holds(joined, wait)
- holds(joined, walk)
- holds(single, wait)

### fails(?map, ?way)

- fails(open, wait)
- fails(open, walk)
- fails(single, walk)

### meet(joined, wait, left, right, ?where)

- meet(joined, wait, left, right, tip)

## Check results

- [x] holds(?map, walk): holds for 1 answer, shares the rules of holds, place, fails, apart, goes, together and meet
- [x] fails(?map, ?way): holds for 3 answers, shares the rules of place, fails, apart, goes, together and meet
- [x] apart(?map, ?way, ?y, ?z): holds for 7 answers, shares the rules of apart, meet, goes, together and place
