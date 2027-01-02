# Proof in Logic Markdown

## Answers

### dogs(?person, ?number)

- dogs(Alice, 5)
- dogs(Bob, 2)
- dogs(Carol, 0)

### license(?person)

- license(Alice)

## Check results

### license(?person)

- [x] license(Alice)

### dogs(?person, ?number)

- [x] dogs(Alice, 5)
- [x] dogs(Bob, 2)
- [x] dogs(Carol, 0)

## Steps

### question 1(Alice, 5)

Clause 14, line 39:

?person = Alice, ?number = 5

- dogs(Alice, 5)

### dogs(Alice, 5)

Clause 12, line 26:

?person = Alice, ?dog = ?A, `List0` = \[Bella, Luna, Max, Milo, Rex\], ?number = 5

- owner(Alice)
- every ?A for owns(Alice, ?A): \[Bella, Luna, Max, Milo, Rex\]
- 5 = count(\[Bella, Luna, Max, Milo, Rex\])

### question 1(Bob, 2)

Clause 14, line 39:

?person = Bob, ?number = 2

- dogs(Bob, 2)

### dogs(Bob, 2)

Clause 12, line 26:

?person = Bob, ?dog = ?A, `List0` = \[Daisy, Rocky\], ?number = 2

- owner(Bob)
- every ?A for owns(Bob, ?A): \[Daisy, Rocky\]
- 2 = count(\[Daisy, Rocky\])

### question 1(Carol, 0)

Clause 14, line 39:

?person = Carol, ?number = 0

- dogs(Carol, 0)

### dogs(Carol, 0)

Clause 12, line 26:

?person = Carol, ?dog = ?A, `List0` = "\[\]", ?number = 0

- owner(Carol)
- every ?A for owns(Carol, ?A): \[\]
- 0 = count(\[\])

### question 2(Alice)

Clause 16, line 40:

?person = Alice

- license(Alice)

### license(Alice)

Clause 13, line 31:

?person = Alice, ?number = 5, ?most = 4

- dogs(Alice, 5)
- free(4)
- ?number must be a number or a date
- ?most must be a number or a date
- 5 \> 4

### check 1 holds(Alice)

Clause 18, line 44:

?person = Alice, ?dog = ?B, `List0` = \[Bella, Luna, Max, Milo, Rex\], `Total0` = 5

- license(Alice)
- owner(Alice)
- every ?B for owns(Alice, ?B): \[Bella, Luna, Max, Milo, Rex\]
- 5 = count(\[Bella, Luna, Max, Milo, Rex\])
- 5 \>= 5

### check 2 holds(Alice, 5)

Clause 22, line 49:

?person = Alice, ?number = 5, ?any = ?C, ?dog = ?D, `List0` = \[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\], `Total0` = 7

- dogs(Alice, 5)
- owner(Alice)
- every \[?C, ?D\] for owns(?C, ?D): \[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\]
- 7 = count(\[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\])
- ?number must be a number
- 5 \<= 7

### check 2 holds(Bob, 2)

Clause 22, line 49:

?person = Bob, ?number = 2, ?any = ?C, ?dog = ?D, `List0` = \[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\], `Total0` = 7

- dogs(Bob, 2)
- owner(Bob)
- every \[?C, ?D\] for owns(?C, ?D): \[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\]
- 7 = count(\[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\])
- ?number must be a number
- 2 \<= 7

### check 2 holds(Carol, 0)

Clause 22, line 49:

?person = Carol, ?number = 0, ?any = ?C, ?dog = ?D, `List0` = \[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\], `Total0` = 7

- dogs(Carol, 0)
- owner(Carol)
- every \[?C, ?D\] for owns(?C, ?D): \[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\]
- 7 = count(\[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\])
- ?number must be a number
- 0 \<= 7

## Derived facts

### question 1(?E, ?F)

- question 1(Alice, 5)
- question 1(Bob, 2)
- question 1(Carol, 0)

### dogs(?E, ?F)

- dogs(Alice, 5)
- dogs(Bob, 2)
- dogs(Carol, 0)

### question 2(?E)

- question 2(Alice)

### license(?E)

- license(Alice)

### check 1 holds(?E)

- check 1 holds(Alice)

### check 1 fails(?E)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds(Alice, 5)
- check 2 holds(Bob, 2)
- check 2 holds(Carol, 0)

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Alice, 5)
- question 1(Bob, 2)
- question 1(Carol, 0)

### dogs(?C, ?D)

- dogs(Alice, 5)
- dogs(Bob, 2)
- dogs(Carol, 0)

### md:count(\[Bella, Luna, Max, Milo, Rex\], ?E)

- md:count(\[Bella, Luna, Max, Milo, Rex\], 5)

### md:count(\[Daisy, Rocky\], ?E)

- md:count(\[Daisy, Rocky\], 2)

### md:count("\[\]", ?E)

- md:count("\[\]", 0)

### question 2(?F)

- question 2(Alice)

### license(?G)

- license(Alice)

### check 1 holds(?H)

- check 1 holds(Alice)

### check 1 fails(?I)

No answers.

### check 1 holds(Alice)

Yes.

### check 2 holds(?J, ?K)

- check 2 holds(Alice, 5)
- check 2 holds(Bob, 2)
- check 2 holds(Carol, 0)

### md:count(\[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\], ?L)

- md:count(\[\[Alice, Bella\], \[Alice, Luna\], \[Alice, Max\], \[Alice, Milo\], \[Alice, Rex\], \[Bob, Daisy\], \[Bob, Rocky\]\], 7)

### check 2 fails(?M, ?N)

No answers.

### check 2 holds(Alice, 5)

Yes.

### check 2 holds(Bob, 2)

Yes.

### check 2 holds(Carol, 0)

Yes.

### dogs(Alice, 5)

Yes.

### dogs(Bob, 2)

Yes.

### dogs(Carol, 0)

Yes.

### license(Bob)

No.
