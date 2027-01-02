## Answers

### points(?name, ?object)

- points(q, b)
- points(r, b)
- points(x, a)
- points(y, a)
- points(z, b)

### holds(?object, ?value)

- holds(a, b)

### same(x, ?other, ?object)

- same(x, y, a)

## Check results

- [x] points(?name, ?object): holds for 5 answers, shares only address
- [x] same(?one, ?other, ?object): holds for 8 answers, shares the rules of points, same and holds
