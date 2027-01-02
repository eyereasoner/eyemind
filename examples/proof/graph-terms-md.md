# Proof in Logic Markdown

## Answers

### true(?s, ?p, ?o)

- true(Bob, is, wise)
- true(Alice, likes, pizza)
- true(Alice, likes, pasta)
- true(Alice, likes, spaghetti)

### about(Lois Lane, ?name)

- about(Lois Lane, Superman)

### equal(G1, ?other)

- equal(G1, G2)

### says(Tom, ?what)

- says(Tom, \[Tom, is, wise\])

## Check results

### equal(?g, ?h)

- [x] equal(G1, G2)
- [x] equal(G2, G1)

### about(?who, ?name)

- [x] about(Lois Lane, Superman)

## Steps

### question 1(Bob, is, wise)

Clause 19, line 75:

?s = Bob, ?p = is, ?o = wise

- true(Bob, is, wise)

### true(Bob, is, wise)

Clause 12, line 37:

?s = Bob, ?p = is, ?o = wise

- says(Bob, \[Bob, is, wise\])

### says(Bob, \[Bob, is, wise\])

Clause 11, line 31:

?who = Bob

- person(Bob)

### question 1(Alice, likes, pizza)

Clause 19, line 75:

?s = Alice, ?p = likes, ?o = pizza

- true(Alice, likes, pizza)

### true(Alice, likes, pizza)

Clause 12, line 37:

?s = Alice, ?p = likes, ?o = pizza

- says(Bob, \[Alice, likes, pizza\])

### says(Bob, \[Alice, likes, pizza\])

Clause 1, line 11.

### question 1(Alice, likes, pasta)

Clause 19, line 75:

?s = Alice, ?p = likes, ?o = pasta

- true(Alice, likes, pasta)

### true(Alice, likes, pasta)

Clause 12, line 37:

?s = Alice, ?p = likes, ?o = pasta

- says(Bob, \[Alice, likes, pasta\])

### says(Bob, \[Alice, likes, pasta\])

Clause 2, line 12.

### question 1(Alice, likes, spaghetti)

Clause 19, line 75:

?s = Alice, ?p = likes, ?o = spaghetti

- true(Alice, likes, spaghetti)

### true(Alice, likes, spaghetti)

Clause 13, line 43:

?who = Alice

- true(Alice, likes, pasta)

### says(Alice, \[Alice, is, wise\])

Clause 11, line 31:

?who = Alice

- person(Alice)

### says(Tom, \[Tom, is, wise\])

Clause 11, line 31:

?who = Tom

- person(Tom)

### question 2(Superman)

Clause 21, line 76:

?name = Superman

- about(Lois Lane, Superman)

### about(Lois Lane, Superman)

Clause 14, line 49:

?who = Lois Lane, ?name = Superman

- knows(Lois Lane, \[Superman, can, fly\])

### question 3(G2)

Clause 23, line 77:

?other = G2

- equal(G1, G2)

### equal(G1, G2)

Clause 18, line 69:

?g = G1, ?h = G2

- compare(G1, G2, "\[\]", "\[\]")

### compare(G1, G2, "\[\]", "\[\]")

Clause 16, line 61:

?g = G1, ?h = G2, ?word = genius, ?words = "\[\]", ?others = "\[\]"

- compare(G1, G2, \[genius\], \[genius\])

### compare(G1, G2, \[genius\], \[genius\])

Clause 16, line 61:

?g = G1, ?h = G2, ?word = a, ?words = \[genius\], ?others = \[genius\]

- compare(G1, G2, \[a, genius\], \[a, genius\])

### compare(G1, G2, \[a, genius\], \[a, genius\])

Clause 17, line 65:

?g = G1, ?h = G2, ?x = y, ?words = \[a, genius\], ?y = x, ?others = \[a, genius\]

- compare(G1, G2, \[\[unknown, y\], a, genius\], \[\[unknown, x\], a, genius\])

### compare(G1, G2, \[\[unknown, y\], a, genius\], \[\[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G1, ?h = G2, ?word = calls, ?words = \[\[unknown, y\], a, genius\], ?others = \[\[unknown, x\], a, genius\]

- compare(G1, G2, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, x\], a, genius\])

### compare(G1, G2, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G1, ?h = G2, ?word = P, ?words = \[calls, \[unknown, y\], a, genius\], ?others = \[calls, \[unknown, x\], a, genius\]

- compare(G1, G2, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, x\], a, genius\])

### compare(G1, G2, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G1, ?h = G2, ?word = and, ?words = \[P, calls, \[unknown, y\], a, genius\], ?others = \[P, calls, \[unknown, x\], a, genius\]

- compare(G1, G2, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G2, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G1, ?h = G2, ?word = P, ?words = \[and, P, calls, \[unknown, y\], a, genius\], ?others = \[and, P, calls, \[unknown, x\], a, genius\]

- compare(G1, G2, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G2, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G1, ?h = G2, ?word = knows, ?words = \[P, and, P, calls, \[unknown, y\], a, genius\], ?others = \[P, and, P, calls, \[unknown, x\], a, genius\]

- compare(G1, G2, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G2, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])

Clause 17, line 65:

?g = G1, ?h = G2, ?x = x, ?words = \[knows, P, and, P, calls, \[unknown, y\], a, genius\], ?y = y, ?others = \[knows, P, and, P, calls, \[unknown, x\], a, genius\]

- compare(G1, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

Clause 15, line 55:

?g = G1, ?words = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], ?h = G2, ?others = \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\]

- quote(G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- quote(G2, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- G1 \!= G2

### equal(G2, G1)

Clause 18, line 69:

?g = G2, ?h = G1

- compare(G2, G1, "\[\]", "\[\]")

### compare(G2, G1, "\[\]", "\[\]")

Clause 16, line 61:

?g = G2, ?h = G1, ?word = genius, ?words = "\[\]", ?others = "\[\]"

- compare(G2, G1, \[genius\], \[genius\])

### compare(G2, G1, \[genius\], \[genius\])

Clause 16, line 61:

?g = G2, ?h = G1, ?word = a, ?words = \[genius\], ?others = \[genius\]

- compare(G2, G1, \[a, genius\], \[a, genius\])

### compare(G2, G1, \[a, genius\], \[a, genius\])

Clause 17, line 65:

?g = G2, ?h = G1, ?x = x, ?words = \[a, genius\], ?y = y, ?others = \[a, genius\]

- compare(G2, G1, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, genius\])

### compare(G2, G1, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G2, ?h = G1, ?word = calls, ?words = \[\[unknown, x\], a, genius\], ?others = \[\[unknown, y\], a, genius\]

- compare(G2, G1, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, genius\])

### compare(G2, G1, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G2, ?h = G1, ?word = P, ?words = \[calls, \[unknown, x\], a, genius\], ?others = \[calls, \[unknown, y\], a, genius\]

- compare(G2, G1, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, genius\])

### compare(G2, G1, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G2, ?h = G1, ?word = and, ?words = \[P, calls, \[unknown, x\], a, genius\], ?others = \[P, calls, \[unknown, y\], a, genius\]

- compare(G2, G1, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G1, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G2, ?h = G1, ?word = P, ?words = \[and, P, calls, \[unknown, x\], a, genius\], ?others = \[and, P, calls, \[unknown, y\], a, genius\]

- compare(G2, G1, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G1, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G2, ?h = G1, ?word = knows, ?words = \[P, and, P, calls, \[unknown, x\], a, genius\], ?others = \[P, and, P, calls, \[unknown, y\], a, genius\]

- compare(G2, G1, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G1, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])

Clause 17, line 65:

?g = G2, ?h = G1, ?x = y, ?words = \[knows, P, and, P, calls, \[unknown, x\], a, genius\], ?y = x, ?others = \[knows, P, and, P, calls, \[unknown, y\], a, genius\]

- compare(G2, G1, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G1, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

Clause 15, line 55:

?g = G2, ?words = \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], ?h = G1, ?others = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\]

- quote(G2, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- quote(G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- G2 \!= G1

### compare(G1, G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 15, line 55:

?g = G1, ?words = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], ?h = G3, ?others = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- quote(G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- quote(G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- G1 \!= G3

### compare(G2, G3, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 15, line 55:

?g = G2, ?words = \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], ?h = G3, ?others = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- quote(G2, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- quote(G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- G2 \!= G3

### compare(G3, G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

Clause 15, line 55:

?g = G3, ?words = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?h = G1, ?others = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\]

- quote(G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- quote(G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- G3 \!= G1

### compare(G3, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

Clause 15, line 55:

?g = G3, ?words = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?h = G2, ?others = \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\]

- quote(G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- quote(G2, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- G3 \!= G2

### compare(G1, G3, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = \[unknown, x\], ?words = \[knows, P, and, P, calls, \[unknown, y\], a, genius\], ?others = \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G1, G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = \[unknown, x\], ?words = \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[knows, P, and, P, calls, \[unknown, y\], a, genius\]

- compare(G3, G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G3, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 17, line 65:

?g = G2, ?h = G3, ?x = y, ?words = \[knows, P, and, P, calls, \[unknown, x\], a, genius\], ?y = x, ?others = \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G2, G3, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])

Clause 17, line 65:

?g = G3, ?h = G2, ?x = x, ?words = \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?y = y, ?others = \[knows, P, and, P, calls, \[unknown, x\], a, genius\]

- compare(G3, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G3, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = knows, ?words = \[P, and, P, calls, \[unknown, y\], a, genius\], ?others = \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G1, G3, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = knows, ?words = \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[P, and, P, calls, \[unknown, y\], a, genius\]

- compare(G3, G1, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G3, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G2, ?h = G3, ?word = knows, ?words = \[P, and, P, calls, \[unknown, x\], a, genius\], ?others = \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G2, G3, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G2, ?word = knows, ?words = \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[P, and, P, calls, \[unknown, x\], a, genius\]

- compare(G3, G2, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G3, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = P, ?words = \[and, P, calls, \[unknown, y\], a, genius\], ?others = \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G1, G3, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = P, ?words = \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[and, P, calls, \[unknown, y\], a, genius\]

- compare(G3, G1, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G3, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G2, ?h = G3, ?word = P, ?words = \[and, P, calls, \[unknown, x\], a, genius\], ?others = \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G2, G3, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G2, ?word = P, ?words = \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[and, P, calls, \[unknown, x\], a, genius\]

- compare(G3, G2, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G3, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = and, ?words = \[P, calls, \[unknown, y\], a, genius\], ?others = \[P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G1, G3, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = and, ?words = \[P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[P, calls, \[unknown, y\], a, genius\]

- compare(G3, G1, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, y\], a, genius\])

### compare(G2, G3, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G2, ?h = G3, ?word = and, ?words = \[P, calls, \[unknown, x\], a, genius\], ?others = \[P, calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G2, G3, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G2, ?word = and, ?words = \[P, calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[P, calls, \[unknown, x\], a, genius\]

- compare(G3, G2, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, x\], a, genius\])

### compare(G1, G3, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = P, ?words = \[calls, \[unknown, y\], a, genius\], ?others = \[calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G1, G3, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = P, ?words = \[calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[calls, \[unknown, y\], a, genius\]

- compare(G3, G1, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, y\], a, genius\])

### compare(G2, G3, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G2, ?h = G3, ?word = P, ?words = \[calls, \[unknown, x\], a, genius\], ?others = \[calls, \[unknown, y\], a, \[unknown, z\]\]

- compare(G2, G3, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G2, ?word = P, ?words = \[calls, \[unknown, y\], a, \[unknown, z\]\], ?others = \[calls, \[unknown, x\], a, genius\]

- compare(G3, G2, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, x\], a, genius\])

### compare(G1, G3, \[\[unknown, y\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = calls, ?words = \[\[unknown, y\], a, genius\], ?others = \[\[unknown, y\], a, \[unknown, z\]\]

- compare(G1, G3, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = calls, ?words = \[\[unknown, y\], a, \[unknown, z\]\], ?others = \[\[unknown, y\], a, genius\]

- compare(G3, G1, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, y\], a, genius\])

### compare(G2, G3, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])

Clause 16, line 61:

?g = G2, ?h = G3, ?word = calls, ?words = \[\[unknown, x\], a, genius\], ?others = \[\[unknown, y\], a, \[unknown, z\]\]

- compare(G2, G3, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], a, genius\])

Clause 16, line 61:

?g = G3, ?h = G2, ?word = calls, ?words = \[\[unknown, y\], a, \[unknown, z\]\], ?others = \[\[unknown, x\], a, genius\]

- compare(G3, G2, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, x\], a, genius\])

### compare(G1, G3, \[a, genius\], \[a, \[unknown, z\]\])

Clause 17, line 65:

?g = G1, ?h = G3, ?x = y, ?words = \[a, genius\], ?y = y, ?others = \[a, \[unknown, z\]\]

- compare(G1, G3, \[\[unknown, y\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G1, \[a, \[unknown, z\]\], \[a, genius\])

Clause 17, line 65:

?g = G3, ?h = G1, ?x = y, ?words = \[a, \[unknown, z\]\], ?y = y, ?others = \[a, genius\]

- compare(G3, G1, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], a, genius\])

### compare(G2, G3, \[a, genius\], \[a, \[unknown, z\]\])

Clause 17, line 65:

?g = G2, ?h = G3, ?x = x, ?words = \[a, genius\], ?y = y, ?others = \[a, \[unknown, z\]\]

- compare(G2, G3, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])

### compare(G3, G2, \[a, \[unknown, z\]\], \[a, genius\])

Clause 17, line 65:

?g = G3, ?h = G2, ?x = y, ?words = \[a, \[unknown, z\]\], ?y = x, ?others = \[a, genius\]

- compare(G3, G2, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], a, genius\])

### compare(G1, G3, \[genius\], \[\[unknown, z\]\])

Clause 16, line 61:

?g = G1, ?h = G3, ?word = a, ?words = \[genius\], ?others = \[\[unknown, z\]\]

- compare(G1, G3, \[a, genius\], \[a, \[unknown, z\]\])

### compare(G3, G1, \[\[unknown, z\]\], \[genius\])

Clause 16, line 61:

?g = G3, ?h = G1, ?word = a, ?words = \[\[unknown, z\]\], ?others = \[genius\]

- compare(G3, G1, \[a, \[unknown, z\]\], \[a, genius\])

### compare(G2, G3, \[genius\], \[\[unknown, z\]\])

Clause 16, line 61:

?g = G2, ?h = G3, ?word = a, ?words = \[genius\], ?others = \[\[unknown, z\]\]

- compare(G2, G3, \[a, genius\], \[a, \[unknown, z\]\])

### compare(G3, G2, \[\[unknown, z\]\], \[genius\])

Clause 16, line 61:

?g = G3, ?h = G2, ?word = a, ?words = \[\[unknown, z\]\], ?others = \[genius\]

- compare(G3, G2, \[a, \[unknown, z\]\], \[a, genius\])

### question 4(\[Tom, is, wise\])

Clause 25, line 78:

?what = \[Tom, is, wise\]

- says(Tom, \[Tom, is, wise\])

### check 1 holds(G1, G2)

Clause 27, line 82:

?g = G1, ?h = G2, ?words = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], ?others = \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], `Length0` = 9

- equal(G1, G2)
- equal(G2, G1)
- quote(G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- quote(G2, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- 9 = length(\[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- 9 = length(\[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- genius in \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\]
- genius in \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\]

### check 1 holds(G2, G1)

Clause 27, line 82:

?g = G2, ?h = G1, ?words = \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], ?others = \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], `Length0` = 9

- equal(G2, G1)
- equal(G1, G2)
- quote(G2, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- quote(G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- 9 = length(\[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- 9 = length(\[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- genius in \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\]
- genius in \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\]

### check 2 holds(Lois Lane, Superman)

Clause 31, line 91:

?who = Lois Lane, ?name = Superman, ?other = Clark Kent, `List0` = "\[\]", `Total0` = 0

- about(Lois Lane, Superman)
- same(Superman, Clark Kent)
- every "\[\]" for about(Lois Lane, Clark Kent): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(Bob, is, wise)
- question 1(Alice, likes, pizza)
- question 1(Alice, likes, pasta)
- question 1(Alice, likes, spaghetti)

### true(?A, ?B, ?C)

- true(Bob, is, wise)
- true(Alice, likes, pizza)
- true(Alice, likes, pasta)
- true(Alice, likes, spaghetti)

### says(?A, ?B)

- says(Alice, \[Alice, is, wise\])
- says(Bob, \[Bob, is, wise\])
- says(Tom, \[Tom, is, wise\])

### question 2(?A)

- question 2(Superman)

### about(?A, ?B)

- about(Lois Lane, Superman)

### question 3(?A)

- question 3(G2)

### equal(?A, ?B)

- equal(G1, G2)
- equal(G2, G1)

### compare(?A, ?B, ?C, ?D)

- compare(G1, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G2, G1, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G3, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[\[unknown, y\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], a, genius\])
- compare(G1, G2, \[\[unknown, y\], a, genius\], \[\[unknown, x\], a, genius\])
- compare(G2, G1, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, genius\])
- compare(G2, G3, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], a, genius\])
- compare(G1, G3, \[a, genius\], \[a, \[unknown, z\]\])
- compare(G3, G1, \[a, \[unknown, z\]\], \[a, genius\])
- compare(G1, G2, \[a, genius\], \[a, genius\])
- compare(G2, G1, \[a, genius\], \[a, genius\])
- compare(G2, G3, \[a, genius\], \[a, \[unknown, z\]\])
- compare(G3, G2, \[a, \[unknown, z\]\], \[a, genius\])
- compare(G1, G3, \[genius\], \[\[unknown, z\]\])
- compare(G3, G1, \[\[unknown, z\]\], \[genius\])
- compare(G1, G2, \[genius\], \[genius\])
- compare(G2, G1, \[genius\], \[genius\])
- compare(G2, G3, \[genius\], \[\[unknown, z\]\])
- compare(G3, G2, \[\[unknown, z\]\], \[genius\])
- compare(G1, G2, "\[\]", "\[\]")
- compare(G2, G1, "\[\]", "\[\]")

### question 4(?A)

- question 4(\[Tom, is, wise\])

### check 1 holds(?A, ?B)

- check 1 holds(G1, G2)
- check 1 holds(G2, G1)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(Lois Lane, Superman)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Bob, is, wise)
- question 1(Alice, likes, pizza)
- question 1(Alice, likes, pasta)
- question 1(Alice, likes, spaghetti)

### true(?D, ?E, ?F)

- true(Bob, is, wise)
- true(Alice, likes, pizza)
- true(Alice, likes, pasta)
- true(Alice, likes, spaghetti)

### says(Bob, \[?G, ?H, ?I\])

- says(Bob, \[Bob, is, wise\])
- says(Bob, \[Alice, likes, pizza\])
- says(Bob, \[Alice, likes, pasta\])

### true(?J, likes, pasta)

- true(Alice, likes, pasta)

### question 2(?K)

- question 2(Superman)

### about(Lois Lane, ?L)

- about(Lois Lane, Superman)

### question 3(?M)

- question 3(G2)

### equal(G1, ?N)

- equal(G1, G2)

### compare(?O, ?P, "\[\]", "\[\]")

- compare(G1, G2, "\[\]", "\[\]")
- compare(G2, G1, "\[\]", "\[\]")

### compare(?Q, ?R, `[S, ...T]`, `[S, ...U]`)

- compare(G1, G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G3, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[knows, P, and, P, calls, \[unknown, y\], a, genius\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[knows, P, and, P, calls, \[unknown, x\], a, genius\], \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[P, and, P, calls, \[unknown, y\], a, genius\], \[P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[P, and, P, calls, \[unknown, x\], a, genius\], \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[and, P, calls, \[unknown, y\], a, genius\], \[and, P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[and, P, calls, \[unknown, x\], a, genius\], \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[P, calls, \[unknown, y\], a, genius\], \[P, calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[P, calls, \[unknown, x\], a, genius\], \[P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[P, calls, \[unknown, y\], a, \[unknown, z\]\], \[P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, y\], a, genius\])
- compare(G1, G2, \[calls, \[unknown, y\], a, genius\], \[calls, \[unknown, x\], a, genius\])
- compare(G2, G1, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[calls, \[unknown, x\], a, genius\], \[calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[calls, \[unknown, y\], a, \[unknown, z\]\], \[calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[\[unknown, y\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], a, genius\])
- compare(G1, G3, \[a, genius\], \[a, \[unknown, z\]\])
- compare(G3, G1, \[a, \[unknown, z\]\], \[a, genius\])
- compare(G1, G2, \[a, genius\], \[a, genius\])
- compare(G2, G1, \[a, genius\], \[a, genius\])
- compare(G2, G3, \[a, genius\], \[a, \[unknown, z\]\])
- compare(G3, G2, \[a, \[unknown, z\]\], \[a, genius\])
- compare(G1, G2, \[genius\], \[genius\])
- compare(G2, G1, \[genius\], \[genius\])

### compare(?V, ?W, `[['unknown', X], ...Y]`, `[['unknown', Z], ...A1]`)

- compare(G1, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G2, G1, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G2, G3, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])
- compare(G3, G2, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])
- compare(G1, G3, \[\[unknown, y\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G1, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, y\], a, genius\])
- compare(G1, G2, \[\[unknown, y\], a, genius\], \[\[unknown, x\], a, genius\])
- compare(G2, G1, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, genius\])
- compare(G2, G3, \[\[unknown, x\], a, genius\], \[\[unknown, y\], a, \[unknown, z\]\])
- compare(G3, G2, \[\[unknown, y\], a, \[unknown, z\]\], \[\[unknown, x\], a, genius\])

### question 4(?B1)

- question 4(\[Tom, is, wise\])

### says(Tom, ?C1)

- says(Tom, \[Tom, is, wise\])

### check 1 holds(?D1, ?E1)

- check 1 holds(G1, G2)
- check 1 holds(G2, G1)

### equal(?F1, ?G1)

- equal(G1, G2)
- equal(G2, G1)

### equal(G2, G1)

Yes.

### md:length(\[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], ?H1)

- md:length(\[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], 9)

### md:list(\[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

Yes.

### md:length(\[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], 9)

Yes.

### md:list(\[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

Yes.

### md:in(genius, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[knows, P, and, P, calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[P, and, P, calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[and, P, calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[P, calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[calls, \[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[\[unknown, y\], a, genius\])

Yes.

### md:member(genius, \[a, genius\])

Yes.

### md:member(genius, \[genius\])

Yes.

### md:member(genius, "\[\]")

No.

### md:in(genius, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[knows, P, and, P, calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[P, and, P, calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[and, P, calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[P, calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[calls, \[unknown, x\], a, genius\])

Yes.

### md:member(genius, \[\[unknown, x\], a, genius\])

Yes.

### equal(G1, G2)

Yes.

### md:length(\[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], ?H1)

- md:length(\[\[unknown, y\], knows, P, and, P, calls, \[unknown, x\], a, genius\], 9)

### md:length(\[\[unknown, x\], knows, P, and, P, calls, \[unknown, y\], a, genius\], 9)

Yes.

### check 1 fails(?I1, ?J1)

No answers.

### check 1 holds(G1, G2)

Yes.

### check 1 holds(G2, G1)

Yes.

### check 2 holds(?K1, ?L1)

- check 2 holds(Lois Lane, Superman)

### about(?M1, ?N1)

- about(Lois Lane, Superman)

### about(Lois Lane, Clark Kent)

No.

### md:count("\[\]", ?O1)

- md:count("\[\]", 0)

### check 2 fails(?P1, ?Q1)

No answers.

### check 2 holds(Lois Lane, Superman)

Yes.

### true(Alice, likes, spaghetti)

Yes.

### true(Bob, is, wise)

Yes.

### true(Alice, is, wise)

No.

### about(Lois Lane, Superman)

Yes.

### equal(G1, G3)

No.

### equal(G1, G1)

No.

### says(Tom, \[Tom, is, wise\])

Yes.
