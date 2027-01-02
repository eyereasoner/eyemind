## Answers

### true(?s, ?p, ?o)

- true(Alice, likes, pasta)
- true(Alice, likes, pizza)
- true(Alice, likes, spaghetti)
- true(Bob, is, wise)

### about(Lois Lane, ?name)

- about(Lois Lane, Superman)

### equal(G1, ?other)

- equal(G1, G2)

### says(Tom, ?what)

- says(Tom, (Tom, is, wise))

## Check results

- [x] equal(?g, ?h): holds for 2 answers, shares the rules of equal and compare
- [x] about(?who, ?name): holds for 1 answer, shares the rules of about
