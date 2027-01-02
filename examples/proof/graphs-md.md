# Proof in Logic Markdown

## Answers

### child(?child, ?parent)

- child(Bob, Alice)
- child(Carol, Alice)

### allowed(?child)

- allowed(Carol)

### children(?parent, ?list)

- children(Alice, \[Bob, Carol\])

## Check results

### allowed(?child)

- [x] allowed(Carol)

### children(?parent, ?list)

- [x] children(Alice, \[Bob, Carol\])

## Steps

### question 1(Bob, Alice)

Clause 8, line 37:

?child = Bob, ?parent = Alice

- child(Bob, Alice)

### child(Bob, Alice)

Clause 4, line 17:

?parent = Alice, ?child = Bob

- parent(Alice, Bob)

### question 1(Carol, Alice)

Clause 8, line 37:

?child = Carol, ?parent = Alice

- child(Carol, Alice)

### child(Carol, Alice)

Clause 4, line 17:

?parent = Alice, ?child = Carol

- parent(Alice, Carol)

### question 2(Carol)

Clause 10, line 38:

?child = Carol

- allowed(Carol)

### allowed(Carol)

Clause 5, line 21:

?child = Carol

- child(Carol, Alice)
- not blocked(Carol)

### question 3(Alice, \[Bob, Carol\])

Clause 12, line 39:

?parent = Alice, ?list = \[Bob, Carol\]

- children(Alice, \[Bob, Carol\])

### children(Alice, \[Bob, Carol\])

Clause 7, line 30:

?parent = Alice, ?child = ?A, `List0` = \[Bob, Carol\], ?list = \[Bob, Carol\]

- someone(Alice)
- every ?A for child(?A, Alice): \[Bob, Carol\]
- \[Bob, Carol\] = list(\[Bob, Carol\])

### someone(Alice)

Clause 6, line 26:

?parent = Alice, ?child = Bob

- parent(Alice, Bob)

### check 1 holds(Carol)

Clause 14, line 43:

?child = Carol, ?parent = Alice

- allowed(Carol)
- parent(Alice, Carol)
- not blocked(Carol)

### check 2 holds(Alice, \[Bob, Carol\])

Clause 18, line 50:

?parent = Alice, ?list = \[Bob, Carol\], ?child = ?B, `List0` = \[Bob, Carol\], `Length0` = 2

- children(Alice, \[Bob, Carol\])
- every ?B for parent(Alice, ?B): \[Bob, Carol\]
- 2 = count(\[Bob, Carol\])
- 2 = length(\[Bob, Carol\])

## Derived facts

### question 1(?C, ?D)

- question 1(Bob, Alice)
- question 1(Carol, Alice)

### child(?C, ?D)

- child(Bob, Alice)
- child(Carol, Alice)

### question 2(?C)

- question 2(Carol)

### allowed(?C)

- allowed(Carol)

### question 3(?C, ?D)

- question 3(Alice, \[Bob, Carol\])

### children(?C, ?D)

- children(Alice, \[Bob, Carol\])

### someone(?C)

- someone(Alice)

### check 1 holds(?C)

- check 1 holds(Carol)

### check 1 fails(?C)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(Alice, \[Bob, Carol\])

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Bob, Alice)
- question 1(Carol, Alice)

### child(?C, ?D)

- child(Bob, Alice)
- child(Carol, Alice)

### question 2(?E)

- question 2(Carol)

### allowed(?F)

- allowed(Carol)

### child(?G, Alice)

- child(Bob, Alice)
- child(Carol, Alice)

### question 3(?H, ?I)

- question 3(Alice, \[Bob, Carol\])

### children(?J, ?K)

- children(Alice, \[Bob, Carol\])

### someone(?L)

- someone(Alice)

### md:list(\[Bob, Carol\], ?M)

- md:list(\[Bob, Carol\], \[Bob, Carol\])

### check 1 holds(?N)

- check 1 holds(Carol)

### check 1 fails(?O)

No answers.

### check 1 holds(Carol)

Yes.

### check 2 holds(?P, ?Q)

- check 2 holds(Alice, \[Bob, Carol\])

### md:count(\[Bob, Carol\], ?R)

- md:count(\[Bob, Carol\], 2)

### md:length(\[Bob, Carol\], 2)

Yes.

### md:list(\[Bob, Carol\])

Yes.

### check 2 fails(?S, ?T)

No answers.

### check 2 holds(Alice, \[Bob, Carol\])

Yes.

### allowed(Carol)

Yes.

### allowed(Bob)

No.

### children(Alice, \[Bob, Carol\])

Yes.
