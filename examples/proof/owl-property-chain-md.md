# Proof in Logic Markdown

## Answers

### relation(?from, ?word, ?to)

- relation(Alice, grandparent, Carol)
- relation(Bob, grandparent, Dave)
- relation(Alice, great-grandparent, Dave)

## Check results

### relation(?from, grandparent, ?to)

- [x] relation(Alice, grandparent, Carol)
- [x] relation(Bob, grandparent, Dave)

### relation(?from, great-grandparent, ?to)

- [x] relation(Alice, great-grandparent, Dave)

## Steps

### question 1(Alice, grandparent, Carol)

Clause 9, line 41:

?from = Alice, ?word = grandparent, ?to = Carol

- relation(Alice, grandparent, Carol)

### relation(Alice, grandparent, Carol)

Clause 8, line 35:

?word = grandparent, ?from = Alice, ?to = Carol

- walk(grandparent, Alice, Carol, "\[\]")

### walk(grandparent, Alice, Carol, "\[\]")

Clause 7, line 28:

?word = grandparent, ?from = Alice, ?between = Bob, ?step = parent, ?rest = "\[\]", ?to = Carol

- walk(grandparent, Alice, Bob, \[parent\])
- link(Bob, parent, Carol)

### walk(grandparent, Alice, Bob, \[parent\])

Clause 6, line 23:

?word = grandparent, ?step = parent, ?rest = \[parent\], ?from = Alice, ?to = Bob

- chain(grandparent, \[parent, parent\])
- link(Alice, parent, Bob)

### question 1(Bob, grandparent, Dave)

Clause 9, line 41:

?from = Bob, ?word = grandparent, ?to = Dave

- relation(Bob, grandparent, Dave)

### relation(Bob, grandparent, Dave)

Clause 8, line 35:

?word = grandparent, ?from = Bob, ?to = Dave

- walk(grandparent, Bob, Dave, "\[\]")

### walk(grandparent, Bob, Dave, "\[\]")

Clause 7, line 28:

?word = grandparent, ?from = Bob, ?between = Carol, ?step = parent, ?rest = "\[\]", ?to = Dave

- walk(grandparent, Bob, Carol, \[parent\])
- link(Carol, parent, Dave)

### walk(grandparent, Bob, Carol, \[parent\])

Clause 6, line 23:

?word = grandparent, ?step = parent, ?rest = \[parent\], ?from = Bob, ?to = Carol

- chain(grandparent, \[parent, parent\])
- link(Bob, parent, Carol)

### question 1(Alice, great-grandparent, Dave)

Clause 9, line 41:

?from = Alice, ?word = great-grandparent, ?to = Dave

- relation(Alice, great-grandparent, Dave)

### relation(Alice, great-grandparent, Dave)

Clause 8, line 35:

?word = great-grandparent, ?from = Alice, ?to = Dave

- walk(great-grandparent, Alice, Dave, "\[\]")

### walk(great-grandparent, Alice, Dave, "\[\]")

Clause 7, line 28:

?word = great-grandparent, ?from = Alice, ?between = Carol, ?step = parent, ?rest = "\[\]", ?to = Dave

- walk(great-grandparent, Alice, Carol, \[parent\])
- link(Carol, parent, Dave)

### walk(great-grandparent, Alice, Carol, \[parent\])

Clause 7, line 28:

?word = great-grandparent, ?from = Alice, ?between = Bob, ?step = parent, ?rest = \[parent\], ?to = Carol

- walk(great-grandparent, Alice, Bob, \[parent, parent\])
- link(Bob, parent, Carol)

### walk(great-grandparent, Alice, Bob, \[parent, parent\])

Clause 6, line 23:

?word = great-grandparent, ?step = parent, ?rest = \[parent, parent\], ?from = Alice, ?to = Bob

- chain(great-grandparent, \[parent, parent, parent\])
- link(Alice, parent, Bob)

### walk(grandparent, Carol, Dave, \[parent\])

Clause 6, line 23:

?word = grandparent, ?step = parent, ?rest = \[parent\], ?from = Carol, ?to = Dave

- chain(grandparent, \[parent, parent\])
- link(Carol, parent, Dave)

### walk(great-grandparent, Bob, Carol, \[parent, parent\])

Clause 6, line 23:

?word = great-grandparent, ?step = parent, ?rest = \[parent, parent\], ?from = Bob, ?to = Carol

- chain(great-grandparent, \[parent, parent, parent\])
- link(Bob, parent, Carol)

### walk(great-grandparent, Carol, Dave, \[parent, parent\])

Clause 6, line 23:

?word = great-grandparent, ?step = parent, ?rest = \[parent, parent\], ?from = Carol, ?to = Dave

- chain(great-grandparent, \[parent, parent, parent\])
- link(Carol, parent, Dave)

### walk(great-grandparent, Bob, Dave, \[parent\])

Clause 7, line 28:

?word = great-grandparent, ?from = Bob, ?between = Carol, ?step = parent, ?rest = \[parent\], ?to = Dave

- walk(great-grandparent, Bob, Carol, \[parent, parent\])
- link(Carol, parent, Dave)

### check 1 holds(Alice, Carol)

Clause 11, line 47:

?from = Alice, ?to = Carol, ?between = Bob

- relation(Alice, grandparent, Carol)
- link(Alice, parent, Bob)
- link(Bob, parent, Carol)

### check 1 holds(Bob, Dave)

Clause 11, line 47:

?from = Bob, ?to = Dave, ?between = Carol

- relation(Bob, grandparent, Dave)
- link(Bob, parent, Carol)
- link(Carol, parent, Dave)

### check 2 holds(Alice, Dave)

Clause 15, line 52:

?from = Alice, ?to = Dave, ?child = Bob

- relation(Alice, great-grandparent, Dave)
- link(Alice, parent, Bob)
- relation(Bob, grandparent, Dave)

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(Alice, grandparent, Carol)
- question 1(Bob, grandparent, Dave)
- question 1(Alice, great-grandparent, Dave)

### relation(?A, ?B, ?C)

- relation(Alice, grandparent, Carol)
- relation(Bob, grandparent, Dave)
- relation(Alice, great-grandparent, Dave)

### walk(?A, ?B, ?C, ?D)

- walk(grandparent, Alice, Bob, \[parent\])
- walk(grandparent, Bob, Carol, \[parent\])
- walk(grandparent, Carol, Dave, \[parent\])
- walk(great-grandparent, Alice, Bob, \[parent, parent\])
- walk(great-grandparent, Bob, Carol, \[parent, parent\])
- walk(great-grandparent, Carol, Dave, \[parent, parent\])
- walk(grandparent, Alice, Carol, "\[\]")
- walk(grandparent, Bob, Dave, "\[\]")
- walk(great-grandparent, Alice, Carol, \[parent\])
- walk(great-grandparent, Bob, Dave, \[parent\])
- walk(great-grandparent, Alice, Dave, "\[\]")

### check 1 holds(?A, ?B)

- check 1 holds(Alice, Carol)
- check 1 holds(Bob, Dave)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(Alice, Dave)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Alice, grandparent, Carol)
- question 1(Bob, grandparent, Dave)
- question 1(Alice, great-grandparent, Dave)

### relation(?D, ?E, ?F)

- relation(Alice, grandparent, Carol)
- relation(Bob, grandparent, Dave)
- relation(Alice, great-grandparent, Dave)

### walk(?G, ?H, ?I, "\[\]")

- walk(grandparent, Alice, Carol, "\[\]")
- walk(grandparent, Bob, Dave, "\[\]")
- walk(great-grandparent, Alice, Dave, "\[\]")

### walk(?J, ?K, ?L, `[M, ...N]`)

- walk(grandparent, Alice, Bob, \[parent\])
- walk(grandparent, Bob, Carol, \[parent\])
- walk(grandparent, Carol, Dave, \[parent\])
- walk(great-grandparent, Alice, Bob, \[parent, parent\])
- walk(great-grandparent, Bob, Carol, \[parent, parent\])
- walk(great-grandparent, Carol, Dave, \[parent, parent\])
- walk(great-grandparent, Alice, Carol, \[parent\])
- walk(great-grandparent, Bob, Dave, \[parent\])

### check 1 holds(?O, ?P)

- check 1 holds(Alice, Carol)
- check 1 holds(Bob, Dave)

### relation(?Q, grandparent, ?R)

- relation(Alice, grandparent, Carol)
- relation(Bob, grandparent, Dave)

### check 1 fails(?S, ?T)

No answers.

### check 1 holds(Alice, Carol)

Yes.

### check 1 holds(Bob, Dave)

Yes.

### check 2 holds(?U, ?V)

- check 2 holds(Alice, Dave)

### relation(?W, great-grandparent, ?X)

- relation(Alice, great-grandparent, Dave)

### relation(Bob, grandparent, Dave)

Yes.

### check 2 fails(?Y, ?Z)

No answers.

### check 2 holds(Alice, Dave)

Yes.

### relation(Alice, grandparent, Carol)

Yes.

### relation(Alice, grandparent, Dave)

No.

### relation(Alice, great-grandparent, Dave)

Yes.
