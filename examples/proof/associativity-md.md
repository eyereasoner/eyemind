# Proof in Logic Markdown

## Answers

### complete(?table)

- complete(cyclic)
- complete(changed)

### identity(?table, ?x)

- identity(cyclic, e)
- identity(changed, e)

### commutative(?table)

- commutative(cyclic)
- commutative(changed)

### associative(?table)

- associative(cyclic)

### differs(?table, ?triple, ?left, ?right)

- differs(changed, \[a, a, b\], e, a)
- differs(changed, \[a, b, b\], b, a)
- differs(changed, \[b, a, a\], a, e)
- differs(changed, \[b, b, a\], a, b)

## Check results

### identity(?table, ?x)

- [x] identity(cyclic, e)
- [x] identity(changed, e)

### differs(?table, (?x, ?y, ?z), ?left, ?right)

- [x] differs(changed, \[a, a, b\], e, a)
- [x] differs(changed, \[a, b, b\], b, a)
- [x] differs(changed, \[b, a, a\], a, e)
- [x] differs(changed, \[b, b, a\], a, b)

## Steps

### question 1(cyclic)

Clause 33, line 96:

?table = cyclic

- complete(cyclic)

### complete(cyclic)

Clause 24, line 43:

?table = cyclic, ?x = ?A, ?y = ?B, ?z = ?C, `List0` = \[\[a, a, b\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\], `Total0` = 9

- table(cyclic)
- every \[?A, ?B, ?C\] for makes(cyclic, ?A, ?B, ?C): \[\[a, a, b\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\]
- 9 = count(\[\[a, a, b\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\])
- 9 = 9

### question 1(changed)

Clause 33, line 96:

?table = changed

- complete(changed)

### complete(changed)

Clause 24, line 43:

?table = changed, ?x = ?A, ?y = ?B, ?z = ?C, `List0` = \[\[a, a, a\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\], `Total0` = 9

- table(changed)
- every \[?A, ?B, ?C\] for makes(changed, ?A, ?B, ?C): \[\[a, a, a\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\]
- 9 = count(\[\[a, a, a\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\])
- 9 = 9

### question 2(cyclic, e)

Clause 35, line 97:

?table = cyclic, ?x = e

- identity(cyclic, e)

### identity(cyclic, e)

Clause 27, line 58:

?table = cyclic, ?x = e

- complete(cyclic)
- symbol(e)
- not changes(cyclic, e)

### question 2(changed, e)

Clause 35, line 97:

?table = changed, ?x = e

- identity(changed, e)

### identity(changed, e)

Clause 27, line 58:

?table = changed, ?x = e

- complete(changed)
- symbol(e)
- not changes(changed, e)

### changes(cyclic, a)

Clause 25, line 48:

?table = cyclic, ?x = a, ?y = e, ?z = a

- makes(cyclic, a, e, a)
- a \!= e

### changes(cyclic, b)

Clause 25, line 48:

?table = cyclic, ?x = b, ?y = e, ?z = b

- makes(cyclic, b, e, b)
- b \!= e

### changes(changed, a)

Clause 25, line 48:

?table = changed, ?x = a, ?y = e, ?z = a

- makes(changed, a, e, a)
- a \!= e

### changes(changed, b)

Clause 25, line 48:

?table = changed, ?x = b, ?y = e, ?z = b

- makes(changed, b, e, b)
- b \!= e

### question 3(cyclic)

Clause 37, line 98:

?table = cyclic

- commutative(cyclic)

### commutative(cyclic)

Clause 29, line 70:

?table = cyclic

- complete(cyclic)
- not turns(cyclic)

### question 3(changed)

Clause 37, line 98:

?table = changed

- commutative(changed)

### commutative(changed)

Clause 29, line 70:

?table = changed

- complete(changed)
- not turns(changed)

### question 4(cyclic)

Clause 39, line 99:

?table = cyclic

- associative(cyclic)

### associative(cyclic)

Clause 32, line 89:

?table = cyclic

- complete(cyclic)
- not breaks(cyclic)

### breaks(changed)

Clause 31, line 85:

?table = changed, ?triple = \[a, a, b\], ?left = e, ?right = a

- differs(changed, \[a, a, b\], e, a)

### differs(changed, \[a, a, b\], e, a)

Clause 30, line 77:

?table = changed, ?x = a, ?y = a, ?xy = a, ?z = b, ?left = e, ?yz = e, ?right = a

- makes(changed, a, a, a)
- makes(changed, a, b, e)
- makes(changed, a, b, e)
- makes(changed, a, e, a)
- e \!= a

### differs(changed, \[a, b, b\], b, a)

Clause 30, line 77:

?table = changed, ?x = a, ?y = b, ?xy = e, ?z = b, ?left = b, ?yz = a, ?right = a

- makes(changed, a, b, e)
- makes(changed, e, b, b)
- makes(changed, b, b, a)
- makes(changed, a, a, a)
- b \!= a

### differs(changed, \[b, a, a\], a, e)

Clause 30, line 77:

?table = changed, ?x = b, ?y = a, ?xy = e, ?z = a, ?left = a, ?yz = a, ?right = e

- makes(changed, b, a, e)
- makes(changed, e, a, a)
- makes(changed, a, a, a)
- makes(changed, b, a, e)
- a \!= e

### differs(changed, \[b, b, a\], a, b)

Clause 30, line 77:

?table = changed, ?x = b, ?y = b, ?xy = a, ?z = a, ?left = a, ?yz = e, ?right = b

- makes(changed, b, b, a)
- makes(changed, a, a, a)
- makes(changed, b, a, e)
- makes(changed, b, e, b)
- a \!= b

### question 5(changed, \[a, a, b\], e, a)

Clause 41, line 100:

?table = changed, ?triple = \[a, a, b\], ?left = e, ?right = a

- differs(changed, \[a, a, b\], e, a)

### question 5(changed, \[a, b, b\], b, a)

Clause 41, line 100:

?table = changed, ?triple = \[a, b, b\], ?left = b, ?right = a

- differs(changed, \[a, b, b\], b, a)

### question 5(changed, \[b, a, a\], a, e)

Clause 41, line 100:

?table = changed, ?triple = \[b, a, a\], ?left = a, ?right = e

- differs(changed, \[b, a, a\], a, e)

### question 5(changed, \[b, b, a\], a, b)

Clause 41, line 100:

?table = changed, ?triple = \[b, b, a\], ?left = a, ?right = b

- differs(changed, \[b, b, a\], a, b)

### check 1 holds(cyclic, e)

Clause 43, line 106:

?table = cyclic, ?x = e, ?any = ?D, `List0` = \[e\], `Total0` = 1

- identity(cyclic, e)
- makes(cyclic, e, e, e)
- every ?D for identity(cyclic, ?D): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 1 holds(changed, e)

Clause 43, line 106:

?table = changed, ?x = e, ?any = ?D, `List0` = \[e\], `Total0` = 1

- identity(changed, e)
- makes(changed, e, e, e)
- every ?D for identity(changed, ?D): \[e\]
- 1 = count(\[e\])
- 1 = 1

### check 2 holds(changed, a, a, b, e, a)

Clause 47, line 113:

?table = changed, ?x = a, ?y = a, ?z = b, ?left = e, ?right = a

- differs(changed, \[a, a, b\], e, a)
- differs(changed, \[b, a, a\], a, e)
- commutative(changed)

### check 2 holds(changed, a, b, b, b, a)

Clause 47, line 113:

?table = changed, ?x = a, ?y = b, ?z = b, ?left = b, ?right = a

- differs(changed, \[a, b, b\], b, a)
- differs(changed, \[b, b, a\], a, b)
- commutative(changed)

### check 2 holds(changed, b, a, a, a, e)

Clause 47, line 113:

?table = changed, ?x = b, ?y = a, ?z = a, ?left = a, ?right = e

- differs(changed, \[b, a, a\], a, e)
- differs(changed, \[a, a, b\], e, a)
- commutative(changed)

### check 2 holds(changed, b, b, a, a, b)

Clause 47, line 113:

?table = changed, ?x = b, ?y = b, ?z = a, ?left = a, ?right = b

- differs(changed, \[b, b, a\], a, b)
- differs(changed, \[a, b, b\], b, a)
- commutative(changed)

## Derived facts

### question 1(?E)

- question 1(cyclic)
- question 1(changed)

### complete(?E)

- complete(cyclic)
- complete(changed)

### question 2(?E, ?F)

- question 2(cyclic, e)
- question 2(changed, e)

### identity(?E, ?F)

- identity(cyclic, e)
- identity(changed, e)

### changes(?E, ?F)

- changes(cyclic, a)
- changes(cyclic, b)
- changes(changed, a)
- changes(changed, b)

### question 3(?E)

- question 3(cyclic)
- question 3(changed)

### commutative(?E)

- commutative(cyclic)
- commutative(changed)

### turns(?E)

No answers.

### question 4(?E)

- question 4(cyclic)

### associative(?E)

- associative(cyclic)

### breaks(?E)

- breaks(changed)

### differs(?E, ?F, ?G, ?H)

- differs(changed, \[a, a, b\], e, a)
- differs(changed, \[a, b, b\], b, a)
- differs(changed, \[b, a, a\], a, e)
- differs(changed, \[b, b, a\], a, b)

### question 5(?E, ?F, ?G, ?H)

- question 5(changed, \[a, a, b\], e, a)
- question 5(changed, \[a, b, b\], b, a)
- question 5(changed, \[b, a, a\], a, e)
- question 5(changed, \[b, b, a\], a, b)

### check 1 holds(?E, ?F)

- check 1 holds(cyclic, e)
- check 1 holds(changed, e)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F, ?G, ?H, ?I, ?J)

- check 2 holds(changed, a, a, b, e, a)
- check 2 holds(changed, a, b, b, b, a)
- check 2 holds(changed, b, a, a, a, e)
- check 2 holds(changed, b, b, a, a, b)

### check 2 fails(?E, ?F, ?G, ?H, ?I, ?J)

No answers.

## Calls

### question 1(?A)

- question 1(cyclic)
- question 1(changed)

### complete(?B)

- complete(cyclic)
- complete(changed)

### md:count(\[\[a, a, b\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\], ?C)

- md:count(\[\[a, a, b\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\], 9)

### md:count(\[\[a, a, a\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\], ?C)

- md:count(\[\[a, a, a\], \[a, b, e\], \[a, e, a\], \[b, a, e\], \[b, b, a\], \[b, e, b\], \[e, a, a\], \[e, b, b\], \[e, e, e\]\], 9)

### question 2(?D, ?E)

- question 2(cyclic, e)
- question 2(changed, e)

### identity(?F, ?G)

- identity(cyclic, e)
- identity(changed, e)

### changes(cyclic, e)

No.

### changes(cyclic, a)

Yes.

### changes(cyclic, b)

Yes.

### changes(changed, e)

No.

### changes(changed, a)

Yes.

### changes(changed, b)

Yes.

### question 3(?H)

- question 3(cyclic)
- question 3(changed)

### commutative(?I)

- commutative(cyclic)
- commutative(changed)

### turns(cyclic)

No.

### turns(changed)

No.

### question 4(?J)

- question 4(cyclic)

### associative(?K)

- associative(cyclic)

### breaks(cyclic)

No.

### breaks(changed)

Yes.

### differs(?L, ?M, ?N, ?O)

- differs(changed, \[a, a, b\], e, a)
- differs(changed, \[a, b, b\], b, a)
- differs(changed, \[b, a, a\], a, e)
- differs(changed, \[b, b, a\], a, b)

### question 5(?P, ?Q, ?R, ?S)

- question 5(changed, \[a, a, b\], e, a)
- question 5(changed, \[a, b, b\], b, a)
- question 5(changed, \[b, a, a\], a, e)
- question 5(changed, \[b, b, a\], a, b)

### check 1 holds(?T, ?U)

- check 1 holds(cyclic, e)
- check 1 holds(changed, e)

### identity(cyclic, ?V)

- identity(cyclic, e)

### md:count(\[e\], ?W)

- md:count(\[e\], 1)

### identity(changed, ?V)

- identity(changed, e)

### check 1 fails(?X, ?Y)

No answers.

### check 1 holds(cyclic, e)

Yes.

### check 1 holds(changed, e)

Yes.

### check 2 holds(?Z, ?A1, ?B1, ?C1, ?D1, ?E1)

- check 2 holds(changed, a, a, b, e, a)
- check 2 holds(changed, a, b, b, b, a)
- check 2 holds(changed, b, a, a, a, e)
- check 2 holds(changed, b, b, a, a, b)

### differs(?F1, \[?G1, ?H1, ?I1\], ?J1, ?K1)

- differs(changed, \[a, a, b\], e, a)
- differs(changed, \[a, b, b\], b, a)
- differs(changed, \[b, a, a\], a, e)
- differs(changed, \[b, b, a\], a, b)

### differs(changed, \[b, a, a\], a, e)

Yes.

### commutative(changed)

Yes.

### differs(changed, \[b, b, a\], a, b)

Yes.

### differs(changed, \[a, a, b\], e, a)

Yes.

### differs(changed, \[a, b, b\], b, a)

Yes.

### check 2 fails(?L1, ?M1, ?N1, ?O1, ?P1, ?Q1)

No answers.

### check 2 holds(changed, a, a, b, e, a)

Yes.

### check 2 holds(changed, a, b, b, b, a)

Yes.

### check 2 holds(changed, b, a, a, a, e)

Yes.

### check 2 holds(changed, b, b, a, a, b)

Yes.

### complete(cyclic)

Yes.

### complete(changed)

Yes.

### identity(cyclic, e)

Yes.

### identity(changed, e)

Yes.

### commutative(cyclic)

Yes.

### associative(cyclic)

Yes.

### associative(changed)

No.
