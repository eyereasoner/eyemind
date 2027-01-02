# Proof in Logic Markdown

## Answers

### answer(?name, ?type)

- answer(identity, \[t0, to, t0\])
- answer(call identity, integer)
- answer(first of pair, boolean)
- answer(constant, \[t0, to, \[t1, to, t0\]\])
- answer(branch, integer)
- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### refused(?name)

- refused(mistake)

## Check results

### answer(?name, ?type)

- [x] answer(identity, \[t0, to, t0\])
- [x] answer(call identity, integer)
- [x] answer(first of pair, boolean)
- [x] answer(constant, \[t0, to, \[t1, to, t0\]\])
- [x] answer(branch, integer)
- [x] answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

## Steps

### question 1(identity, \[t0, to, t0\])

Clause 31, line 143:

?name = identity, ?type = \[t0, to, t0\]

- answer(identity, \[t0, to, t0\])

### answer(identity, \[t0, to, t0\])

Clause 28, line 127:

?name = identity, ?expression = \[fun, x, t0, \[use, x\]\], ?type = \[t0, to, t0\]

- program(identity, \[fun, x, t0, \[use, x\]\])
- type(\[fun, x, t0, \[use, x\]\], "\[\]", \[t0, to, t0\], 0)

### type(\[fun, x, t0, \[use, x\]\], "\[\]", \[t0, to, t0\], 0)

Clause 22, line 80:

?x = x, ?in = t0, ?body = \[use, x\], ?known = "\[\]", ?any = 0, ?out = t0, ?deeper = 1, ?depth = 0

- part(\[fun, x, t0, \[use, x\]\], "\[\]", 0)
- type(\[use, x\], \[\[x, t0\]\], t0, 1)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 0 = 1 - 1
- 0 \>= 0

### part(\[fun, x, t0, \[use, x\]\], "\[\]", 0)

Clause 14, line 34:

?name = identity, ?expression = \[fun, x, t0, \[use, x\]\]

- program(identity, \[fun, x, t0, \[use, x\]\])

### type(\[use, x\], \[\[x, t0\]\], t0, 1)

Clause 21, line 75:

?x = x, ?known = \[\[x, t0\]\], ?depth = 1, ?type = t0, ?rest = "\[\]"

- part(\[use, x\], \[\[x, t0\]\], 1)
- search(x, \[\[x, t0\]\], \[\[x, t0\]\])

### part(\[use, x\], \[\[x, t0\]\], 1)

Clause 15, line 38:

?x = x, ?type = t0, ?body = \[use, x\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?next = 1

- part(\[fun, x, t0, \[use, x\]\], "\[\]", 0)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### search(x, \[\[x, t0\]\], \[\[x, t0\]\])

Clause 17, line 56:

?x = x, ?known = \[\[x, t0\]\], ?depth = 1

- part(\[use, x\], \[\[x, t0\]\], 1)

### question 1(call identity, integer)

Clause 31, line 143:

?name = call identity, ?type = integer

- answer(call identity, integer)

### answer(call identity, integer)

Clause 28, line 127:

?name = call identity, ?expression = \[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], ?type = integer

- program(call identity, \[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\])
- type(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", integer, 0)

### type(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", integer, 0)

Clause 23, line 87:

?f = \[fun, x, integer, \[use, x\]\], ?a = \[number, 42\], ?known = "\[\]", ?any = 0, ?in = integer, ?out = integer, ?deeper = 1, ?depth = 0

- part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)
- type(\[fun, x, integer, \[use, x\]\], "\[\]", \[integer, to, integer\], 1)
- type(\[number, 42\], "\[\]", integer, 1)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 0 = 1 - 1
- 0 \>= 0

### part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)

Clause 14, line 34:

?name = call identity, ?expression = \[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\]

- program(call identity, \[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\])

### type(\[fun, x, integer, \[use, x\]\], "\[\]", \[integer, to, integer\], 1)

Clause 22, line 80:

?x = x, ?in = integer, ?body = \[use, x\], ?known = "\[\]", ?any = 1, ?out = integer, ?deeper = 2, ?depth = 1

- part(\[fun, x, integer, \[use, x\]\], "\[\]", 1)
- type(\[use, x\], \[\[x, integer\]\], integer, 2)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 1 = 2 - 1
- 1 \>= 0

### part(\[fun, x, integer, \[use, x\]\], "\[\]", 1)

Clause 16, line 45:

?word = call, ?pieces = \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[fun, x, integer, \[use, x\]\], ?next = 1

- part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)
- holder(call)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[fun, x, integer, \[use, x\]\] in \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### type(\[use, x\], \[\[x, integer\]\], integer, 2)

Clause 21, line 75:

?x = x, ?known = \[\[x, integer\]\], ?depth = 2, ?type = integer, ?rest = "\[\]"

- part(\[use, x\], \[\[x, integer\]\], 2)
- search(x, \[\[x, integer\]\], \[\[x, integer\]\])

### part(\[use, x\], \[\[x, integer\]\], 2)

Clause 15, line 38:

?x = x, ?type = integer, ?body = \[use, x\], ?known = "\[\]", ?depth = 1, ?limit = 10, ?next = 2

- part(\[fun, x, integer, \[use, x\]\], "\[\]", 1)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### search(x, \[\[x, integer\]\], \[\[x, integer\]\])

Clause 17, line 56:

?x = x, ?known = \[\[x, integer\]\], ?depth = 2

- part(\[use, x\], \[\[x, integer\]\], 2)

### type(\[number, 42\], "\[\]", integer, 1)

Clause 19, line 67:

?n = 42, ?known = "\[\]", ?depth = 1

- part(\[number, 42\], "\[\]", 1)

### part(\[number, 42\], "\[\]", 1)

Clause 16, line 45:

?word = call, ?pieces = \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[number, 42\], ?next = 1

- part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)
- holder(call)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[number, 42\] in \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### question 1(first of pair, boolean)

Clause 31, line 143:

?name = first of pair, ?type = boolean

- answer(first of pair, boolean)

### answer(first of pair, boolean)

Clause 28, line 127:

?name = first of pair, ?expression = \[first, \[pair, \[truth, yes\], \[number, 7\]\]\], ?type = boolean

- program(first of pair, \[first, \[pair, \[truth, yes\], \[number, 7\]\]\])
- type(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", boolean, 0)

### type(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", boolean, 0)

Clause 27, line 120:

?p = \[pair, \[truth, yes\], \[number, 7\]\], ?known = "\[\]", ?any = 0, ?one = boolean, ?two = integer, ?deeper = 1, ?depth = 0

- part(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", 0)
- type(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", \[boolean, and, integer\], 1)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 0 = 1 - 1
- 0 \>= 0

### part(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", 0)

Clause 14, line 34:

?name = first of pair, ?expression = \[first, \[pair, \[truth, yes\], \[number, 7\]\]\]

- program(first of pair, \[first, \[pair, \[truth, yes\], \[number, 7\]\]\])

### type(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", \[boolean, and, integer\], 1)

Clause 26, line 112:

?a = \[truth, yes\], ?b = \[number, 7\], ?known = "\[\]", ?any = 1, ?one = boolean, ?deeper = 2, ?two = integer, ?depth = 1

- part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)
- type(\[truth, yes\], "\[\]", boolean, 2)
- type(\[number, 7\], "\[\]", integer, 2)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 1 = 2 - 1
- 1 \>= 0

### part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)

Clause 16, line 45:

?word = first, ?pieces = \[\[pair, \[truth, yes\], \[number, 7\]\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[pair, \[truth, yes\], \[number, 7\]\], ?next = 1

- part(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", 0)
- holder(first)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[pair, \[truth, yes\], \[number, 7\]\] in \[\[pair, \[truth, yes\], \[number, 7\]\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### type(\[truth, yes\], "\[\]", boolean, 2)

Clause 20, line 71:

?t = yes, ?known = "\[\]", ?depth = 2

- part(\[truth, yes\], "\[\]", 2)

### part(\[truth, yes\], "\[\]", 2)

Clause 16, line 45:

?word = pair, ?pieces = \[\[truth, yes\], \[number, 7\]\], ?known = "\[\]", ?depth = 1, ?limit = 10, ?piece = \[truth, yes\], ?next = 2

- part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)
- holder(pair)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[truth, yes\] in \[\[truth, yes\], \[number, 7\]\]
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### type(\[number, 7\], "\[\]", integer, 2)

Clause 19, line 67:

?n = 7, ?known = "\[\]", ?depth = 2

- part(\[number, 7\], "\[\]", 2)

### part(\[number, 7\], "\[\]", 2)

Clause 16, line 45:

?word = pair, ?pieces = \[\[truth, yes\], \[number, 7\]\], ?known = "\[\]", ?depth = 1, ?limit = 10, ?piece = \[number, 7\], ?next = 2

- part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)
- holder(pair)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[number, 7\] in \[\[truth, yes\], \[number, 7\]\]
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### question 1(constant, \[t0, to, \[t1, to, t0\]\])

Clause 31, line 143:

?name = constant, ?type = \[t0, to, \[t1, to, t0\]\]

- answer(constant, \[t0, to, \[t1, to, t0\]\])

### answer(constant, \[t0, to, \[t1, to, t0\]\])

Clause 28, line 127:

?name = constant, ?expression = \[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], ?type = \[t0, to, \[t1, to, t0\]\]

- program(constant, \[fun, x, t0, \[fun, y, t1, \[use, x\]\]\])
- type(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", \[t0, to, \[t1, to, t0\]\], 0)

### type(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", \[t0, to, \[t1, to, t0\]\], 0)

Clause 22, line 80:

?x = x, ?in = t0, ?body = \[fun, y, t1, \[use, x\]\], ?known = "\[\]", ?any = 0, ?out = \[t1, to, t0\], ?deeper = 1, ?depth = 0

- part(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", 0)
- type(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], \[t1, to, t0\], 1)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 0 = 1 - 1
- 0 \>= 0

### part(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", 0)

Clause 14, line 34:

?name = constant, ?expression = \[fun, x, t0, \[fun, y, t1, \[use, x\]\]\]

- program(constant, \[fun, x, t0, \[fun, y, t1, \[use, x\]\]\])

### type(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], \[t1, to, t0\], 1)

Clause 22, line 80:

?x = y, ?in = t1, ?body = \[use, x\], ?known = \[\[x, t0\]\], ?any = 1, ?out = t0, ?deeper = 2, ?depth = 1

- part(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], 1)
- type(\[use, x\], \[\[y, t1\], \[x, t0\]\], t0, 2)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 1 = 2 - 1
- 1 \>= 0

### part(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], 1)

Clause 15, line 38:

?x = x, ?type = t0, ?body = \[fun, y, t1, \[use, x\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?next = 1

- part(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", 0)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### type(\[use, x\], \[\[y, t1\], \[x, t0\]\], t0, 2)

Clause 21, line 75:

?x = x, ?known = \[\[y, t1\], \[x, t0\]\], ?depth = 2, ?type = t0, ?rest = "\[\]"

- part(\[use, x\], \[\[y, t1\], \[x, t0\]\], 2)
- search(x, \[\[y, t1\], \[x, t0\]\], \[\[x, t0\]\])

### part(\[use, x\], \[\[y, t1\], \[x, t0\]\], 2)

Clause 15, line 38:

?x = y, ?type = t1, ?body = \[use, x\], ?known = \[\[x, t0\]\], ?depth = 1, ?limit = 10, ?next = 2

- part(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], 1)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### search(x, \[\[y, t1\], \[x, t0\]\], \[\[x, t0\]\])

Clause 18, line 60:

?x = x, ?known = \[\[y, t1\], \[x, t0\]\], ?other = y, ?type = t1, ?rest = \[\[x, t0\]\]

- search(x, \[\[y, t1\], \[x, t0\]\], \[\[y, t1\], \[x, t0\]\])
- y \!= x

### search(x, \[\[y, t1\], \[x, t0\]\], \[\[y, t1\], \[x, t0\]\])

Clause 17, line 56:

?x = x, ?known = \[\[y, t1\], \[x, t0\]\], ?depth = 2

- part(\[use, x\], \[\[y, t1\], \[x, t0\]\], 2)

### question 1(branch, integer)

Clause 31, line 143:

?name = branch, ?type = integer

- answer(branch, integer)

### answer(branch, integer)

Clause 28, line 127:

?name = branch, ?expression = \[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], ?type = integer

- program(branch, \[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])
- type(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", integer, 0)

### type(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", integer, 0)

Clause 24, line 95:

?c = \[truth, yes\], ?yes = \[add, \[number, 20\], \[number, 22\]\], ?no = \[number, 0\], ?known = "\[\]", ?any = 0, ?deeper = 1, ?type = integer, ?depth = 0

- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)
- type(\[truth, yes\], "\[\]", boolean, 1)
- type(\[add, \[number, 20\], \[number, 22\]\], "\[\]", integer, 1)
- type(\[number, 0\], "\[\]", integer, 1)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 0 = 1 - 1
- 0 \>= 0

### part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)

Clause 14, line 34:

?name = branch, ?expression = \[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\]

- program(branch, \[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

### type(\[truth, yes\], "\[\]", boolean, 1)

Clause 20, line 71:

?t = yes, ?known = "\[\]", ?depth = 1

- part(\[truth, yes\], "\[\]", 1)

### part(\[truth, yes\], "\[\]", 1)

Clause 16, line 45:

?word = if, ?pieces = \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[truth, yes\], ?next = 1

- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)
- holder(if)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[truth, yes\] in \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### type(\[add, \[number, 20\], \[number, 22\]\], "\[\]", integer, 1)

Clause 25, line 104:

?a = \[number, 20\], ?b = \[number, 22\], ?known = "\[\]", ?any = 1, ?deeper = 2, ?depth = 1

- part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)
- type(\[number, 20\], "\[\]", integer, 2)
- type(\[number, 22\], "\[\]", integer, 2)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 1 = 2 - 1
- 1 \>= 0

### part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)

Clause 16, line 45:

?word = if, ?pieces = \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[add, \[number, 20\], \[number, 22\]\], ?next = 1

- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)
- holder(if)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[add, \[number, 20\], \[number, 22\]\] in \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### type(\[number, 20\], "\[\]", integer, 2)

Clause 19, line 67:

?n = 20, ?known = "\[\]", ?depth = 2

- part(\[number, 20\], "\[\]", 2)

### part(\[number, 20\], "\[\]", 2)

Clause 16, line 45:

?word = add, ?pieces = \[\[number, 20\], \[number, 22\]\], ?known = "\[\]", ?depth = 1, ?limit = 10, ?piece = \[number, 20\], ?next = 2

- part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)
- holder(add)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[number, 20\] in \[\[number, 20\], \[number, 22\]\]
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### type(\[number, 22\], "\[\]", integer, 2)

Clause 19, line 67:

?n = 22, ?known = "\[\]", ?depth = 2

- part(\[number, 22\], "\[\]", 2)

### part(\[number, 22\], "\[\]", 2)

Clause 16, line 45:

?word = add, ?pieces = \[\[number, 20\], \[number, 22\]\], ?known = "\[\]", ?depth = 1, ?limit = 10, ?piece = \[number, 22\], ?next = 2

- part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)
- holder(add)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[number, 22\] in \[\[number, 20\], \[number, 22\]\]
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### type(\[number, 0\], "\[\]", integer, 1)

Clause 19, line 67:

?n = 0, ?known = "\[\]", ?depth = 1

- part(\[number, 0\], "\[\]", 1)

### part(\[number, 0\], "\[\]", 1)

Clause 16, line 45:

?word = if, ?pieces = \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[number, 0\], ?next = 1

- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)
- holder(if)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[number, 0\] in \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### question 1(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

Clause 31, line 143:

?name = compose, ?type = \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]

- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

Clause 28, line 127:

?name = compose, ?expression = \[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], ?type = \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]

- program(compose, \[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\])
- type(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\], 0)

### type(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\], 0)

Clause 22, line 80:

?x = f, ?in = \[t1, to, t2\], ?body = \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], ?known = "\[\]", ?any = 0, ?out = \[\[t0, to, t1\], to, \[t0, to, t2\]\], ?deeper = 1, ?depth = 0

- part(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", 0)
- type(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], \[\[t0, to, t1\], to, \[t0, to, t2\]\], 1)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 0 = 1 - 1
- 0 \>= 0

### part(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", 0)

Clause 14, line 34:

?name = compose, ?expression = \[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\]

- program(compose, \[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\])

### type(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], \[\[t0, to, t1\], to, \[t0, to, t2\]\], 1)

Clause 22, line 80:

?x = g, ?in = \[t0, to, t1\], ?body = \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], ?known = \[\[f, \[t1, to, t2\]\]\], ?any = 1, ?out = \[t0, to, t2\], ?deeper = 2, ?depth = 1

- part(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], 1)
- type(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t2\], 2)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 1 = 2 - 1
- 1 \>= 0

### part(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], 1)

Clause 15, line 38:

?x = f, ?type = \[t1, to, t2\], ?body = \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?next = 1

- part(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", 0)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### type(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t2\], 2)

Clause 22, line 80:

?x = x, ?in = t0, ?body = \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], ?known = \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?any = 2, ?out = t2, ?deeper = 3, ?depth = 2

- part(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 2)
- type(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t2, 3)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 2 = 3 - 1
- 2 \>= 0

### part(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 2)

Clause 15, line 38:

?x = g, ?type = \[t0, to, t1\], ?body = \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], ?known = \[\[f, \[t1, to, t2\]\]\], ?depth = 1, ?limit = 10, ?next = 2

- part(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], 1)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 2 = 1 + 1
- ?limit must be a number or a date
- 2 \<= 10

### type(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t2, 3)

Clause 23, line 87:

?f = \[use, f\], ?a = \[call, \[use, g\], \[use, x\]\], ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?any = 3, ?in = t1, ?out = t2, ?deeper = 4, ?depth = 3

- part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)
- type(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t1, to, t2\], 4)
- type(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t1, 4)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 3 = 4 - 1
- 3 \>= 0

### part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)

Clause 15, line 38:

?x = x, ?type = t0, ?body = \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], ?known = \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 2, ?limit = 10, ?next = 3

- part(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 2)
- deepest(10)
- ?depth must be a whole number, because it counts
- ?depth must be a number
- 3 = 2 + 1
- ?limit must be a number or a date
- 3 \<= 10

### type(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t1, to, t2\], 4)

Clause 21, line 75:

?x = f, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 4, ?type = \[t1, to, t2\], ?rest = "\[\]"

- part(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[f, \[t1, to, t2\]\]\])

### part(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)

Clause 16, line 45:

?word = call, ?pieces = \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\], ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 3, ?limit = 10, ?piece = \[use, f\], ?next = 4

- part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)
- holder(call)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[use, f\] in \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\]
- ?depth must be a number
- 4 = 3 + 1
- ?limit must be a number or a date
- 4 \<= 10

### search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[f, \[t1, to, t2\]\]\])

Clause 18, line 60:

?x = f, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?other = g, ?type = \[t0, to, t1\], ?rest = \[\[f, \[t1, to, t2\]\]\]

- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- g \!= f

### search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

Clause 18, line 60:

?x = f, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?other = x, ?type = t0, ?rest = \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\]

- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- x \!= f

### search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

Clause 17, line 56:

?x = f, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 4

- part(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)

### type(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t1, 4)

Clause 23, line 87:

?f = \[use, g\], ?a = \[use, x\], ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?any = 4, ?in = t0, ?out = t1, ?deeper = 5, ?depth = 4

- part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- type(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t1\], 5)
- type(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t0, 5)
- ?deeper must be a whole number, because it counts
- ?deeper must be a number
- 4 = 5 - 1
- 4 \>= 0

### part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)

Clause 16, line 45:

?word = call, ?pieces = \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\], ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 3, ?limit = 10, ?piece = \[call, \[use, g\], \[use, x\]\], ?next = 4

- part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)
- holder(call)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[call, \[use, g\], \[use, x\]\] in \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\]
- ?depth must be a number
- 4 = 3 + 1
- ?limit must be a number or a date
- 4 \<= 10

### type(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t1\], 5)

Clause 21, line 75:

?x = g, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 5, ?type = \[t0, to, t1\], ?rest = \[\[f, \[t1, to, t2\]\]\]

- part(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)
- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

### part(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

Clause 16, line 45:

?word = call, ?pieces = \[\[use, g\], \[use, x\]\], ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 4, ?limit = 10, ?piece = \[use, g\], ?next = 5

- part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- holder(call)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[use, g\] in \[\[use, g\], \[use, x\]\]
- ?depth must be a number
- 5 = 4 + 1
- ?limit must be a number or a date
- 5 \<= 10

### search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

Clause 18, line 60:

?x = g, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?other = x, ?type = t0, ?rest = \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\]

- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- x \!= g

### search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

Clause 17, line 56:

?x = g, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 5

- part(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

### type(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t0, 5)

Clause 21, line 75:

?x = x, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 5, ?type = t0, ?rest = \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\]

- part(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)
- search(x, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

### part(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

Clause 16, line 45:

?word = call, ?pieces = \[\[use, g\], \[use, x\]\], ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 4, ?limit = 10, ?piece = \[use, x\], ?next = 5

- part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- holder(call)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[use, x\] in \[\[use, g\], \[use, x\]\]
- ?depth must be a number
- 5 = 4 + 1
- ?limit must be a number or a date
- 5 \<= 10

### search(x, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

Clause 17, line 56:

?x = x, ?known = \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?depth = 5

- part(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

### type(\[number, 1\], "\[\]", integer, 1)

Clause 19, line 67:

?n = 1, ?known = "\[\]", ?depth = 1

- part(\[number, 1\], "\[\]", 1)

### part(\[number, 1\], "\[\]", 1)

Clause 16, line 45:

?word = add, ?pieces = \[\[truth, yes\], \[number, 1\]\], ?known = "\[\]", ?depth = 0, ?limit = 10, ?piece = \[number, 1\], ?next = 1

- part(\[add, \[truth, yes\], \[number, 1\]\], "\[\]", 0)
- holder(add)
- deepest(10)
- ?depth must be a whole number, because it counts
- \[number, 1\] in \[\[truth, yes\], \[number, 1\]\]
- ?depth must be a number
- 1 = 0 + 1
- ?limit must be a number or a date
- 1 \<= 10

### part(\[add, \[truth, yes\], \[number, 1\]\], "\[\]", 0)

Clause 14, line 34:

?name = mistake, ?expression = \[add, \[truth, yes\], \[number, 1\]\]

- program(mistake, \[add, \[truth, yes\], \[number, 1\]\])

### question 2(mistake)

Clause 33, line 144:

?name = mistake

- refused(mistake)

### refused(mistake)

Clause 30, line 136:

?name = mistake, ?expression = \[add, \[truth, yes\], \[number, 1\]\]

- program(mistake, \[add, \[truth, yes\], \[number, 1\]\])
- not typed(mistake)

### typed(identity)

Clause 29, line 132:

?name = identity, ?type = \[t0, to, t0\]

- answer(identity, \[t0, to, t0\])

### typed(call identity)

Clause 29, line 132:

?name = call identity, ?type = integer

- answer(call identity, integer)

### typed(first of pair)

Clause 29, line 132:

?name = first of pair, ?type = boolean

- answer(first of pair, boolean)

### typed(constant)

Clause 29, line 132:

?name = constant, ?type = \[t0, to, \[t1, to, t0\]\]

- answer(constant, \[t0, to, \[t1, to, t0\]\])

### typed(branch)

Clause 29, line 132:

?name = branch, ?type = integer

- answer(branch, integer)

### typed(compose)

Clause 29, line 132:

?name = compose, ?type = \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]

- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### check 1 holds(identity, \[t0, to, t0\])

Clause 35, line 150:

?name = identity, ?type = \[t0, to, t0\], ?any = ?A, `List0` = \[\[t0, to, t0\]\], `Total0` = 1

- answer(identity, \[t0, to, t0\])
- every ?A for answer(identity, ?A): \[\[t0, to, t0\]\]
- 1 = count(\[\[t0, to, t0\]\])
- 1 = 1

### check 1 holds(call identity, integer)

Clause 35, line 150:

?name = call identity, ?type = integer, ?any = ?A, `List0` = \[integer\], `Total0` = 1

- answer(call identity, integer)
- every ?A for answer(call identity, ?A): \[integer\]
- 1 = count(\[integer\])
- 1 = 1

### check 1 holds(first of pair, boolean)

Clause 35, line 150:

?name = first of pair, ?type = boolean, ?any = ?A, `List0` = \[boolean\], `Total0` = 1

- answer(first of pair, boolean)
- every ?A for answer(first of pair, ?A): \[boolean\]
- 1 = count(\[boolean\])
- 1 = 1

### check 1 holds(constant, \[t0, to, \[t1, to, t0\]\])

Clause 35, line 150:

?name = constant, ?type = \[t0, to, \[t1, to, t0\]\], ?any = ?A, `List0` = \[\[t0, to, \[t1, to, t0\]\]\], `Total0` = 1

- answer(constant, \[t0, to, \[t1, to, t0\]\])
- every ?A for answer(constant, ?A): \[\[t0, to, \[t1, to, t0\]\]\]
- 1 = count(\[\[t0, to, \[t1, to, t0\]\]\])
- 1 = 1

### check 1 holds(branch, integer)

Clause 35, line 150:

?name = branch, ?type = integer, ?any = ?A, `List0` = \[integer\], `Total0` = 1

- answer(branch, integer)
- every ?A for answer(branch, ?A): \[integer\]
- 1 = count(\[integer\])
- 1 = 1

### check 1 holds(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

Clause 35, line 150:

?name = compose, ?type = \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\], ?any = ?A, `List0` = \[\[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]\], `Total0` = 1

- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])
- every ?A for answer(compose, ?A): \[\[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]\]
- 1 = count(\[\[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]\])
- 1 = 1

## Derived facts

### question 1(?B, ?C)

- question 1(identity, \[t0, to, t0\])
- question 1(call identity, integer)
- question 1(first of pair, boolean)
- question 1(constant, \[t0, to, \[t1, to, t0\]\])
- question 1(branch, integer)
- question 1(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### answer(?B, ?C)

- answer(identity, \[t0, to, t0\])
- answer(call identity, integer)
- answer(first of pair, boolean)
- answer(constant, \[t0, to, \[t1, to, t0\]\])
- answer(branch, integer)
- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### type(?B, ?C, ?D, ?E)

- type(\[number, 42\], "\[\]", integer, 1)
- type(\[number, 0\], "\[\]", integer, 1)
- type(\[number, 1\], "\[\]", integer, 1)
- type(\[truth, yes\], "\[\]", boolean, 1)
- type(\[use, x\], \[\[x, t0\]\], t0, 1)
- type(\[fun, x, t0, \[use, x\]\], "\[\]", \[t0, to, t0\], 0)
- type(\[number, 20\], "\[\]", integer, 2)
- type(\[number, 22\], "\[\]", integer, 2)
- type(\[number, 7\], "\[\]", integer, 2)
- type(\[truth, yes\], "\[\]", boolean, 2)
- type(\[use, x\], \[\[y, t1\], \[x, t0\]\], t0, 2)
- type(\[use, x\], \[\[x, integer\]\], integer, 2)
- type(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], \[t1, to, t0\], 1)
- type(\[fun, x, integer, \[use, x\]\], "\[\]", \[integer, to, integer\], 1)
- type(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", integer, 0)
- type(\[add, \[number, 20\], \[number, 22\]\], "\[\]", integer, 1)
- type(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", \[boolean, and, integer\], 1)
- type(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", boolean, 0)
- type(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", \[t0, to, \[t1, to, t0\]\], 0)
- type(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", integer, 0)
- type(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t1, to, t2\], 4)
- type(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t1\], 5)
- type(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t0, 5)
- type(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t1, 4)
- type(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t2, 3)
- type(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t2\], 2)
- type(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], \[\[t0, to, t1\], to, \[t0, to, t2\]\], 1)
- type(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\], 0)

### part(?B, ?C, ?D)

- part(\[fun, x, t0, \[use, x\]\], "\[\]", 0)
- part(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", 0)
- part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)
- part(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", 0)
- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)
- part(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", 0)
- part(\[add, \[truth, yes\], \[number, 1\]\], "\[\]", 0)
- part(\[use, x\], \[\[x, t0\]\], 1)
- part(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], 1)
- part(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], 1)
- part(\[fun, x, integer, \[use, x\]\], "\[\]", 1)
- part(\[number, 42\], "\[\]", 1)
- part(\[truth, yes\], "\[\]", 1)
- part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)
- part(\[number, 0\], "\[\]", 1)
- part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)
- part(\[number, 1\], "\[\]", 1)
- part(\[use, x\], \[\[y, t1\], \[x, t0\]\], 2)
- part(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 2)
- part(\[use, x\], \[\[x, integer\]\], 2)
- part(\[number, 20\], "\[\]", 2)
- part(\[number, 22\], "\[\]", 2)
- part(\[truth, yes\], "\[\]", 2)
- part(\[number, 7\], "\[\]", 2)
- part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)
- part(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- part(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)
- part(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

### search(?B, ?C, ?D)

- search(x, \[\[x, t0\]\], \[\[x, t0\]\])
- search(x, \[\[y, t1\], \[x, t0\]\], \[\[y, t1\], \[x, t0\]\])
- search(x, \[\[x, integer\]\], \[\[x, integer\]\])
- search(x, \[\[y, t1\], \[x, t0\]\], \[\[x, t0\]\])
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(x, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[f, \[t1, to, t2\]\]\])
- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

### question 2(?B)

- question 2(mistake)

### refused(?B)

- refused(mistake)

### typed(?B)

- typed(identity)
- typed(call identity)
- typed(first of pair)
- typed(constant)
- typed(branch)
- typed(compose)

### check 1 holds(?B, ?C)

- check 1 holds(identity, \[t0, to, t0\])
- check 1 holds(call identity, integer)
- check 1 holds(first of pair, boolean)
- check 1 holds(constant, \[t0, to, \[t1, to, t0\]\])
- check 1 holds(branch, integer)
- check 1 holds(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### check 1 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(identity, \[t0, to, t0\])
- question 1(call identity, integer)
- question 1(first of pair, boolean)
- question 1(constant, \[t0, to, \[t1, to, t0\]\])
- question 1(branch, integer)
- question 1(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### answer(?C, ?D)

- answer(identity, \[t0, to, t0\])
- answer(call identity, integer)
- answer(first of pair, boolean)
- answer(constant, \[t0, to, \[t1, to, t0\]\])
- answer(branch, integer)
- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### type(\[fun, x, t0, \[use, x\]\], "\[\]", ?E, 0)

- type(\[fun, x, t0, \[use, x\]\], "\[\]", \[t0, to, t0\], 0)

### type(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", ?E, 0)

- type(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", \[t0, to, \[t1, to, t0\]\], 0)

### type(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", ?E, 0)

- type(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", integer, 0)

### type(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", ?E, 0)

- type(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\], 0)

### type(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", ?E, 0)

- type(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", integer, 0)

### type(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", ?E, 0)

- type(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", boolean, 0)

### type(\[add, \[truth, yes\], \[number, 1\]\], "\[\]", ?E, 0)

No answers.

### part(\[number, ?F\], ?G, ?H)

- part(\[number, 42\], "\[\]", 1)
- part(\[number, 0\], "\[\]", 1)
- part(\[number, 1\], "\[\]", 1)
- part(\[number, 20\], "\[\]", 2)
- part(\[number, 22\], "\[\]", 2)
- part(\[number, 7\], "\[\]", 2)

### part(\[truth, ?I\], ?J, ?K)

- part(\[truth, yes\], "\[\]", 1)
- part(\[truth, yes\], "\[\]", 2)

### part(\[use, ?L\], ?M, ?N)

- part(\[use, x\], \[\[x, t0\]\], 1)
- part(\[use, x\], \[\[y, t1\], \[x, t0\]\], 2)
- part(\[use, x\], \[\[x, integer\]\], 2)
- part(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- part(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)
- part(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

### search(x, \[\[x, t0\]\], `[['x', O], ...P]`)

- search(x, \[\[x, t0\]\], \[\[x, t0\]\])

### search(x, \[\[y, t1\], \[x, t0\]\], `[['x', O], ...P]`)

- search(x, \[\[y, t1\], \[x, t0\]\], \[\[x, t0\]\])

### search(x, \[\[x, integer\]\], `[['x', O], ...P]`)

- search(x, \[\[x, integer\]\], \[\[x, integer\]\])

### search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], `[['f', O], ...P]`)

- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[f, \[t1, to, t2\]\]\])

### search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], `[['g', O], ...P]`)

- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

### search(x, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], `[['x', O], ...P]`)

- search(x, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

### part(\[fun, ?Q, ?R, ?S\], ?T, ?U)

- part(\[fun, x, t0, \[use, x\]\], "\[\]", 0)
- part(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", 0)
- part(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", 0)
- part(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], 1)
- part(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], 1)
- part(\[fun, x, integer, \[use, x\]\], "\[\]", 1)
- part(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 2)

### type(\[use, x\], \[\[x, t0\]\], ?V, ?W)

- type(\[use, x\], \[\[x, t0\]\], t0, 1)

### type(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], ?V, ?W)

- type(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], \[t1, to, t0\], 1)

### type(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], ?V, ?W)

- type(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], \[\[t0, to, t1\], to, \[t0, to, t2\]\], 1)

### type(\[use, x\], \[\[y, t1\], \[x, t0\]\], ?V, ?W)

- type(\[use, x\], \[\[y, t1\], \[x, t0\]\], t0, 2)

### type(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?V, ?W)

- type(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t2\], 2)

### type(\[use, x\], \[\[x, integer\]\], ?V, ?W)

- type(\[use, x\], \[\[x, integer\]\], integer, 2)

### type(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], ?V, ?W)

- type(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t2, 3)

### part(\[call, ?X, ?Y\], ?Z, ?A1)

- part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)
- part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)
- part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)

### type(\[fun, x, integer, \[use, x\]\], "\[\]", \[?B1, to, ?C1\], ?D1)

- type(\[fun, x, integer, \[use, x\]\], "\[\]", \[integer, to, integer\], 1)

### type(\[number, 42\], "\[\]", integer, 1)

Yes.

### type(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[?B1, to, ?C1\], ?D1)

- type(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t1, to, t2\], 4)

### type(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t1, 4)

Yes.

### type(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[?B1, to, ?C1\], ?D1)

- type(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[t0, to, t1\], 5)

### type(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], t0, 5)

Yes.

### part(\[if, ?E1, ?F1, ?G1\], ?H1, ?I1)

- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)

### type(\[truth, yes\], "\[\]", boolean, ?J1)

- type(\[truth, yes\], "\[\]", boolean, 1)
- type(\[truth, yes\], "\[\]", boolean, 2)

### type(\[add, \[number, 20\], \[number, 22\]\], "\[\]", ?K1, 1)

- type(\[add, \[number, 20\], \[number, 22\]\], "\[\]", integer, 1)

### type(\[number, 0\], "\[\]", integer, 1)

Yes.

### type(\[add, \[number, 20\], \[number, 22\]\], "\[\]", ?K1, 2)

No answers.

### part(\[add, ?L1, ?M1\], ?N1, ?O1)

- part(\[add, \[truth, yes\], \[number, 1\]\], "\[\]", 0)
- part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)

### type(\[truth, yes\], "\[\]", integer, ?P1)

No answers.

### type(\[number, 20\], "\[\]", integer, ?P1)

- type(\[number, 20\], "\[\]", integer, 2)

### type(\[number, 22\], "\[\]", integer, 2)

Yes.

### part(\[pair, ?Q1, ?R1\], ?S1, ?T1)

- part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)

### type(\[truth, yes\], "\[\]", ?U1, ?V1)

- type(\[truth, yes\], "\[\]", boolean, 1)
- type(\[truth, yes\], "\[\]", boolean, 2)

### type(\[number, 7\], "\[\]", ?W1, 1)

No answers.

### type(\[number, 7\], "\[\]", ?W1, 2)

- type(\[number, 7\], "\[\]", integer, 2)

### part(\[first, ?X1\], ?Y1, ?Z1)

- part(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", 0)

### type(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", \[?A2, and, ?B2\], ?C2)

- type(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", \[boolean, and, integer\], 1)

### part(`[D2, ...E2]`, ?F2, ?G2)

- part(\[fun, x, t0, \[use, x\]\], "\[\]", 0)
- part(\[fun, x, t0, \[fun, y, t1, \[use, x\]\]\], "\[\]", 0)
- part(\[call, \[fun, x, integer, \[use, x\]\], \[number, 42\]\], "\[\]", 0)
- part(\[fun, f, \[t1, to, t2\], \[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\]\], "\[\]", 0)
- part(\[if, \[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\], "\[\]", 0)
- part(\[first, \[pair, \[truth, yes\], \[number, 7\]\]\], "\[\]", 0)
- part(\[add, \[truth, yes\], \[number, 1\]\], "\[\]", 0)
- part(\[use, x\], \[\[x, t0\]\], 1)
- part(\[fun, y, t1, \[use, x\]\], \[\[x, t0\]\], 1)
- part(\[fun, g, \[t0, to, t1\], \[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\]\], \[\[f, \[t1, to, t2\]\]\], 1)
- part(\[fun, x, integer, \[use, x\]\], "\[\]", 1)
- part(\[number, 42\], "\[\]", 1)
- part(\[truth, yes\], "\[\]", 1)
- part(\[add, \[number, 20\], \[number, 22\]\], "\[\]", 1)
- part(\[number, 0\], "\[\]", 1)
- part(\[pair, \[truth, yes\], \[number, 7\]\], "\[\]", 1)
- part(\[number, 1\], "\[\]", 1)
- part(\[use, x\], \[\[y, t1\], \[x, t0\]\], 2)
- part(\[fun, x, t0, \[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 2)
- part(\[use, x\], \[\[x, integer\]\], 2)
- part(\[number, 20\], "\[\]", 2)
- part(\[number, 22\], "\[\]", 2)
- part(\[truth, yes\], "\[\]", 2)
- part(\[number, 7\], "\[\]", 2)
- part(\[call, \[use, f\], \[call, \[use, g\], \[use, x\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 3)
- part(\[use, f\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- part(\[call, \[use, g\], \[use, x\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 4)
- part(\[use, g\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)
- part(\[use, x\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], 5)

### md:in(?H2, \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])

- md:in(\[fun, x, integer, \[use, x\]\], \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])
- md:in(\[number, 42\], \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])

### md:list(\[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])

Yes.

### md:member(?I2, \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])

- md:member(\[fun, x, integer, \[use, x\]\], \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])
- md:member(\[number, 42\], \[\[fun, x, integer, \[use, x\]\], \[number, 42\]\])

### md:member(?J2, \[\[number, 42\]\])

- md:member(\[number, 42\], \[\[number, 42\]\])

### md:member(?K2, "\[\]")

No answers.

### md:in(?H2, \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

- md:in(\[truth, yes\], \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])
- md:in(\[add, \[number, 20\], \[number, 22\]\], \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])
- md:in(\[number, 0\], \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

### md:list(\[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

Yes.

### md:member(?L2, \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

- md:member(\[truth, yes\], \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])
- md:member(\[add, \[number, 20\], \[number, 22\]\], \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])
- md:member(\[number, 0\], \[\[truth, yes\], \[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

### md:member(?M2, \[\[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

- md:member(\[add, \[number, 20\], \[number, 22\]\], \[\[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])
- md:member(\[number, 0\], \[\[add, \[number, 20\], \[number, 22\]\], \[number, 0\]\])

### md:member(?N2, \[\[number, 0\]\])

- md:member(\[number, 0\], \[\[number, 0\]\])

### md:in(?H2, \[\[pair, \[truth, yes\], \[number, 7\]\]\])

- md:in(\[pair, \[truth, yes\], \[number, 7\]\], \[\[pair, \[truth, yes\], \[number, 7\]\]\])

### md:list(\[\[pair, \[truth, yes\], \[number, 7\]\]\])

Yes.

### md:member(?O2, \[\[pair, \[truth, yes\], \[number, 7\]\]\])

- md:member(\[pair, \[truth, yes\], \[number, 7\]\], \[\[pair, \[truth, yes\], \[number, 7\]\]\])

### md:in(?H2, \[\[truth, yes\], \[number, 1\]\])

- md:in(\[truth, yes\], \[\[truth, yes\], \[number, 1\]\])
- md:in(\[number, 1\], \[\[truth, yes\], \[number, 1\]\])

### md:list(\[\[truth, yes\], \[number, 1\]\])

Yes.

### md:member(?P2, \[\[truth, yes\], \[number, 1\]\])

- md:member(\[truth, yes\], \[\[truth, yes\], \[number, 1\]\])
- md:member(\[number, 1\], \[\[truth, yes\], \[number, 1\]\])

### md:member(?Q2, \[\[number, 1\]\])

- md:member(\[number, 1\], \[\[number, 1\]\])

### md:in(?H2, \[\[number, 20\], \[number, 22\]\])

- md:in(\[number, 20\], \[\[number, 20\], \[number, 22\]\])
- md:in(\[number, 22\], \[\[number, 20\], \[number, 22\]\])

### md:list(\[\[number, 20\], \[number, 22\]\])

Yes.

### md:member(?R2, \[\[number, 20\], \[number, 22\]\])

- md:member(\[number, 20\], \[\[number, 20\], \[number, 22\]\])
- md:member(\[number, 22\], \[\[number, 20\], \[number, 22\]\])

### md:member(?S2, \[\[number, 22\]\])

- md:member(\[number, 22\], \[\[number, 22\]\])

### md:in(?H2, \[\[truth, yes\], \[number, 7\]\])

- md:in(\[truth, yes\], \[\[truth, yes\], \[number, 7\]\])
- md:in(\[number, 7\], \[\[truth, yes\], \[number, 7\]\])

### md:list(\[\[truth, yes\], \[number, 7\]\])

Yes.

### md:member(?T2, \[\[truth, yes\], \[number, 7\]\])

- md:member(\[truth, yes\], \[\[truth, yes\], \[number, 7\]\])
- md:member(\[number, 7\], \[\[truth, yes\], \[number, 7\]\])

### md:member(?U2, \[\[number, 7\]\])

- md:member(\[number, 7\], \[\[number, 7\]\])

### md:in(?H2, \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])

- md:in(\[use, f\], \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])
- md:in(\[call, \[use, g\], \[use, x\]\], \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])

### md:list(\[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])

Yes.

### md:member(?V2, \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])

- md:member(\[use, f\], \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])
- md:member(\[call, \[use, g\], \[use, x\]\], \[\[use, f\], \[call, \[use, g\], \[use, x\]\]\])

### md:member(?W2, \[\[call, \[use, g\], \[use, x\]\]\])

- md:member(\[call, \[use, g\], \[use, x\]\], \[\[call, \[use, g\], \[use, x\]\]\])

### md:in(?H2, \[\[use, g\], \[use, x\]\])

- md:in(\[use, g\], \[\[use, g\], \[use, x\]\])
- md:in(\[use, x\], \[\[use, g\], \[use, x\]\])

### md:list(\[\[use, g\], \[use, x\]\])

Yes.

### md:member(?X2, \[\[use, g\], \[use, x\]\])

- md:member(\[use, g\], \[\[use, g\], \[use, x\]\])
- md:member(\[use, x\], \[\[use, g\], \[use, x\]\])

### md:member(?Y2, \[\[use, x\]\])

- md:member(\[use, x\], \[\[use, x\]\])

### search(?Z2, ?A3, `[[B3, C3], ...D3]`)

- search(x, \[\[x, t0\]\], \[\[x, t0\]\])
- search(x, \[\[y, t1\], \[x, t0\]\], \[\[y, t1\], \[x, t0\]\])
- search(x, \[\[x, integer\]\], \[\[x, integer\]\])
- search(x, \[\[y, t1\], \[x, t0\]\], \[\[x, t0\]\])
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(x, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])
- search(f, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[f, \[t1, to, t2\]\]\])
- search(g, \[\[x, t0\], \[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\], \[\[g, \[t0, to, t1\]\], \[f, \[t1, to, t2\]\]\])

### question 2(?E3)

- question 2(mistake)

### refused(?F3)

- refused(mistake)

### typed(identity)

Yes.

### typed(constant)

Yes.

### typed(call identity)

Yes.

### typed(compose)

Yes.

### typed(branch)

Yes.

### typed(first of pair)

Yes.

### typed(mistake)

No.

### check 1 holds(?G3, ?H3)

- check 1 holds(identity, \[t0, to, t0\])
- check 1 holds(call identity, integer)
- check 1 holds(first of pair, boolean)
- check 1 holds(constant, \[t0, to, \[t1, to, t0\]\])
- check 1 holds(branch, integer)
- check 1 holds(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### answer(identity, ?I3)

- answer(identity, \[t0, to, t0\])

### md:count(\[\[t0, to, t0\]\], ?J3)

- md:count(\[\[t0, to, t0\]\], 1)

### answer(call identity, ?I3)

- answer(call identity, integer)

### md:count(\[integer\], ?J3)

- md:count(\[integer\], 1)

### answer(first of pair, ?I3)

- answer(first of pair, boolean)

### md:count(\[boolean\], ?J3)

- md:count(\[boolean\], 1)

### answer(constant, ?I3)

- answer(constant, \[t0, to, \[t1, to, t0\]\])

### md:count(\[\[t0, to, \[t1, to, t0\]\]\], ?J3)

- md:count(\[\[t0, to, \[t1, to, t0\]\]\], 1)

### answer(branch, ?I3)

- answer(branch, integer)

### answer(compose, ?I3)

- answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

### md:count(\[\[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]\], ?J3)

- md:count(\[\[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\]\], 1)

### check 1 fails(?K3, ?L3)

No answers.

### check 1 holds(identity, \[t0, to, t0\])

Yes.

### check 1 holds(call identity, integer)

Yes.

### check 1 holds(first of pair, boolean)

Yes.

### check 1 holds(constant, \[t0, to, \[t1, to, t0\]\])

Yes.

### check 1 holds(branch, integer)

Yes.

### check 1 holds(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

Yes.

### refused(branch)

No.

### answer(identity, \[t0, to, t0\])

Yes.

### answer(constant, \[t0, to, \[t1, to, t0\]\])

Yes.

### answer(call identity, integer)

Yes.

### answer(compose, \[\[t1, to, t2\], to, \[\[t0, to, t1\], to, \[t0, to, t2\]\]\])

Yes.

### answer(branch, integer)

Yes.

### answer(first of pair, boolean)

Yes.

### refused(mistake)

Yes.
