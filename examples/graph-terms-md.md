<!-- Quotes as lists: a claim of Bob, something Lois Lane knows, and three statements about unknown people. Shows when
     the quotation marks come off, and when two quotes say the same. After D. Arndt and P.-A. Champin,
     "Notation3: Graph Terms for RDF" (arXiv:2610.31266). -->

# When do two quotes say the same?

"Somebody knows P, and P calls somebody else a genius." Call the first person X or Y: **it is the same sentence**.

## Facts

- says(Bob, (Alice, likes, pizza))
- says(Bob, (Alice, likes, pasta))

- knows(Lois Lane, (Superman, can, fly))
- same(Superman, Clark Kent)

- person(Alice)
- person(Bob)
- person(Tom)

An unknown person is a list with a name that matters only inside the quote.

- quote(G1, ((unknown, x), knows, P, and, P, calls, (unknown, y), a, genius))
- quote(G2, ((unknown, y), knows, P, and, P, calls, (unknown, x), a, genius))
- quote(G3, ((unknown, x), knows, P, and, P, calls, (unknown, y), a, (unknown, z)))

## Rules

Everyone says of themselves that they are wise.

### says(?who, (?who, is, wise)) if

- person(?who)

Everything Bob says is true.

### true(?s, ?p, ?o) if

- says(Bob, (?s, ?p, ?o))

Whoever likes pasta also likes spaghetti.

### true(?who, likes, spaghetti) if

- true(?who, likes, pasta)

What Lois knows is about the names that she would use.

### about(?who, ?name) if

- knows(?who, (?name, can, fly))

Lay two quotes side by side and read them word by word. In these quotes every unknown stands only once.

### compare(?g, ?h, ?words, ?others) if

- quote(?g, ?words)
- quote(?h, ?others)
- ?g != ?h

### compare(?g, ?h, ?words, ?others) if

- compare(?g, ?h, (?word, ...?words), (?word, ...?others))

### compare(?g, ?h, ?words, ?others) if

- compare(?g, ?h, ((unknown, ?x), ...?words), ((unknown, ?y), ...?others))

### equal(?g, ?h) if

- compare(?g, ?h, (), ())

## Questions

- true(?s, ?p, ?o)
- about(Lois Lane, ?name)
- equal(G1, ?other)
- says(Tom, ?what)

## Checks

### equal(?g, ?h) only if

- equal(?h, ?g)
- quote(?g, ?words)
- quote(?h, ?others)
- length(?words) = length(?others)
- genius in ?words
- genius in ?others

### about(?who, ?name) only if

- same(?name, ?other)
- count(about(?who, ?other)) = 0

## Expectations

- [x] true(Alice, likes, spaghetti)
- [x] true(Bob, is, wise)
- [ ] true(Alice, is, wise)
- [x] about(Lois Lane, Superman)
- [ ] about(Lois Lane, Clark Kent)
- [x] equal(G1, G2)
- [ ] equal(G1, G3)
- [ ] equal(G1, G1)
- [x] says(Tom, (Tom, is, wise))
