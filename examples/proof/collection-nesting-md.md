# Proof in Logic Markdown

## Answers

### first(?item)

- first(1)

### second(?item, ?color)

- second([something], red)

### inner(?item)

- inner(2)

### carriage(?item)

- carriage(1)
- carriage([something])
- carriage(\[2\])

## Check results

### carriage(?item)

- [x] carriage(1)
- [x] carriage([something])
- [x] carriage(\[2\])

### second(?item, ?color)

- [x] second([something], red)

### inner(?item)

- [x] inner(2)

## Steps

### question 1(1)

Clause 9, line 49:

?item = 1

- first(1)

### first(1)

Clause 3, line 18:

?item = 1, ?rest = \[[something], \[2\]\]

- train(\[1, [something], \[2\]\])

### question 2([something], red)

Clause 11, line 50:

?item = [something], ?color = red

- second([something], red)

### second([something], red)

Clause 4, line 22:

?one = 1, ?item = [something], ?rest = \[\[2\]\], ?color = red

- train(\[1, [something], \[2\]\])
- color([something], red)

### question 3(2)

Clause 13, line 51:

?item = 2

- inner(2)

### inner(2)

Clause 5, line 29:

?one = 1, ?two = [something], ?item = 2, ?more = "\[\]", ?rest = "\[\]"

- train(\[1, [something], \[2\]\])

### question 4(1)

Clause 15, line 52:

?item = 1

- carriage(1)

### carriage(1)

Clause 8, line 43:

?item = 1, ?rest = \[[something], \[2\]\]

- walk(\[1, [something], \[2\]\])

### walk(\[1, [something], \[2\]\])

Clause 6, line 35:

?rest = \[1, [something], \[2\]\]

- train(\[1, [something], \[2\]\])

### question 4([something])

Clause 15, line 52:

?item = [something]

- carriage([something])

### carriage([something])

Clause 8, line 43:

?item = [something], ?rest = \[\[2\]\]

- walk(\[[something], \[2\]\])

### walk(\[[something], \[2\]\])

Clause 7, line 39:

?item = 1, ?rest = \[[something], \[2\]\]

- walk(\[1, [something], \[2\]\])

### question 4(\[2\])

Clause 15, line 52:

?item = \[2\]

- carriage(\[2\])

### carriage(\[2\])

Clause 8, line 43:

?item = \[2\], ?rest = "\[\]"

- walk(\[\[2\]\])

### walk(\[\[2\]\])

Clause 7, line 39:

?item = [something], ?rest = \[\[2\]\]

- walk(\[[something], \[2\]\])

### walk("\[\]")

Clause 7, line 39:

?item = \[2\], ?rest = "\[\]"

- walk(\[\[2\]\])

### check 1 holds(1)

Clause 17, line 58:

?item = 1, ?train = \[1, [something], \[2\]\], ?any = ?A, `List0` = \[1, [something], \[2\]\], `Total0` = 3

- carriage(1)
- train(\[1, [something], \[2\]\])
- 1 in \[1, [something], \[2\]\]
- every ?A for carriage(?A): \[1, [something], \[2\]\]
- 3 = count(\[1, [something], \[2\]\])
- 3 = length(\[1, [something], \[2\]\])

### check 1 holds([something])

Clause 17, line 58:

?item = [something], ?train = \[1, [something], \[2\]\], ?any = ?A, `List0` = \[1, [something], \[2\]\], `Total0` = 3

- carriage([something])
- train(\[1, [something], \[2\]\])
- [something] in \[1, [something], \[2\]\]
- every ?A for carriage(?A): \[1, [something], \[2\]\]
- 3 = count(\[1, [something], \[2\]\])
- 3 = length(\[1, [something], \[2\]\])

### check 1 holds(\[2\])

Clause 17, line 58:

?item = \[2\], ?train = \[1, [something], \[2\]\], ?any = ?A, `List0` = \[1, [something], \[2\]\], `Total0` = 3

- carriage(\[2\])
- train(\[1, [something], \[2\]\])
- \[2\] in \[1, [something], \[2\]\]
- every ?A for carriage(?A): \[1, [something], \[2\]\]
- 3 = count(\[1, [something], \[2\]\])
- 3 = length(\[1, [something], \[2\]\])

### check 2 holds([something], red)

Clause 21, line 64:

?item = [something], ?color = red, `List0` = "\[\]", `Total0` = 0

- second([something], red)
- carriage([something])
- color([something], red)
- every "\[\]" for first([something]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(2)

Clause 25, line 70:

?item = 2, `List0` = "\[\]", `Total0` = 0

- inner(2)
- carriage(\[2\])
- every "\[\]" for carriage(2): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B)

- question 1(1)

### first(?B)

- first(1)

### question 2(?B, ?C)

- question 2([something], red)

### second(?B, ?C)

- second([something], red)

### question 3(?B)

- question 3(2)

### inner(?B)

- inner(2)

### question 4(?B)

- question 4(1)
- question 4([something])
- question 4(\[2\])

### carriage(?B)

- carriage(1)
- carriage([something])
- carriage(\[2\])

### walk(?B)

- walk(\[1, [something], \[2\]\])
- walk(\[[something], \[2\]\])
- walk(\[\[2\]\])
- walk("\[\]")

### check 1 holds(?B)

- check 1 holds(1)
- check 1 holds([something])
- check 1 holds(\[2\])

### check 1 fails(?B)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds([something], red)

### check 2 fails(?B, ?C)

No answers.

### check 3 holds(?B)

- check 3 holds(2)

### check 3 fails(?B)

No answers.

## Calls

### question 1(?A)

- question 1(1)

### first(?B)

- first(1)

### question 2(?C, ?D)

- question 2([something], red)

### second(?E, ?F)

- second([something], red)

### question 3(?G)

- question 3(2)

### inner(?H)

- inner(2)

### question 4(?I)

- question 4(1)
- question 4([something])
- question 4(\[2\])

### carriage(?J)

- carriage(1)
- carriage([something])
- carriage(\[2\])

### walk(`[K, ...L]`)

- walk(\[1, [something], \[2\]\])
- walk(\[[something], \[2\]\])
- walk(\[\[2\]\])

### check 1 holds(?M)

- check 1 holds(1)
- check 1 holds([something])
- check 1 holds(\[2\])

### md:in(1, \[1, [something], \[2\]\])

Yes.

### md:list(\[1, [something], \[2\]\])

Yes.

### md:member(1, \[1, [something], \[2\]\])

Yes.

### md:member(1, \[[something], \[2\]\])

No.

### md:member(1, \[\[2\]\])

No.

### md:member(1, "\[\]")

No.

### md:count(\[1, [something], \[2\]\], ?N)

- md:count(\[1, [something], \[2\]\], 3)

### md:length(\[1, [something], \[2\]\], 3)

Yes.

### md:in([something], \[1, [something], \[2\]\])

Yes.

### md:member([something], \[1, [something], \[2\]\])

Yes.

### md:member([something], \[[something], \[2\]\])

Yes.

### md:member([something], \[\[2\]\])

No.

### md:member([something], "\[\]")

No.

### md:in(\[2\], \[1, [something], \[2\]\])

Yes.

### md:member(\[2\], \[1, [something], \[2\]\])

Yes.

### md:member(\[2\], \[[something], \[2\]\])

Yes.

### md:member(\[2\], \[\[2\]\])

Yes.

### md:member(\[2\], "\[\]")

No.

### check 1 fails(?O)

No answers.

### check 1 holds(1)

Yes.

### check 1 holds([something])

Yes.

### check 1 holds(\[2\])

Yes.

### check 2 holds(?P, ?Q)

- check 2 holds([something], red)

### carriage([something])

Yes.

### first([something])

No.

### md:count("\[\]", ?R)

- md:count("\[\]", 0)

### check 2 fails(?S, ?T)

No answers.

### check 2 holds([something], red)

Yes.

### check 3 holds(?U)

- check 3 holds(2)

### carriage(\[2\])

Yes.

### carriage(2)

No.

### check 3 fails(?V)

No answers.

### check 3 holds(2)

Yes.

### first(1)

Yes.

### second([something], red)

Yes.

### inner(2)

Yes.

[something]: #something
