# Proof in Logic Markdown

## Answers

### display(?sign, ?text, ?language, ?direction)

- display(welcome, مرحبا, ar, rtl)
- display(welcome, Welcome, en, ltr)

### align(?text, ?side)

- align(مرحبا, right)
- align(Welcome, left)

### mixed(?sign)

- mixed(welcome)

## Check results

### align(?text, ?side)

- [x] align(مرحبا, right)
- [x] align(Welcome, left)

### mixed(?sign)

- [x] mixed(welcome)

## Steps

### question 1(welcome, مرحبا, ar, rtl)

Clause 8, line 38:

?sign = welcome, ?text = مرحبا, ?language = ar, ?direction = rtl

- display(welcome, مرحبا, ar, rtl)

### display(welcome, مرحبا, ar, rtl)

Clause 5, line 20:

?sign = welcome, ?text = مرحبا, ?language = ar, ?direction = rtl

- label(welcome, مرحبا, ar, rtl)

### question 1(welcome, Welcome, en, ltr)

Clause 8, line 38:

?sign = welcome, ?text = Welcome, ?language = en, ?direction = ltr

- display(welcome, Welcome, en, ltr)

### display(welcome, Welcome, en, ltr)

Clause 5, line 20:

?sign = welcome, ?text = Welcome, ?language = en, ?direction = ltr

- label(welcome, Welcome, en, ltr)

### question 2(مرحبا, right)

Clause 10, line 39:

?text = مرحبا, ?side = right

- align(مرحبا, right)

### align(مرحبا, right)

Clause 6, line 24:

?sign = welcome, ?text = مرحبا, ?language = ar, ?direction = rtl, ?side = right

- display(welcome, مرحبا, ar, rtl)
- starts(rtl, right)

### question 2(Welcome, left)

Clause 10, line 39:

?text = Welcome, ?side = left

- align(Welcome, left)

### align(Welcome, left)

Clause 6, line 24:

?sign = welcome, ?text = Welcome, ?language = en, ?direction = ltr, ?side = left

- display(welcome, Welcome, en, ltr)
- starts(ltr, left)

### question 3(welcome)

Clause 12, line 40:

?sign = welcome

- mixed(welcome)

### mixed(welcome)

Clause 7, line 31:

?sign = welcome, ?text = مرحبا, ?language = ar, ?other = Welcome, ?second = en

- display(welcome, مرحبا, ar, rtl)
- display(welcome, Welcome, en, ltr)

### check 1 holds(مرحبا, right)

Clause 14, line 46:

?text = مرحبا, ?side = right, ?sign = welcome, ?language = ar, ?direction = rtl, ?any = ?A, `List0` = \[right\], `Total0` = 1

- align(مرحبا, right)
- label(welcome, مرحبا, ar, rtl)
- every ?A for align(مرحبا, ?A): \[right\]
- 1 = count(\[right\])
- 1 = 1

### check 1 holds(Welcome, left)

Clause 14, line 46:

?text = Welcome, ?side = left, ?sign = welcome, ?language = en, ?direction = ltr, ?any = ?A, `List0` = \[left\], `Total0` = 1

- align(Welcome, left)
- label(welcome, Welcome, en, ltr)
- every ?A for align(Welcome, ?A): \[left\]
- 1 = count(\[left\])
- 1 = 1

### check 2 holds(welcome)

Clause 18, line 51:

?sign = welcome, ?text = ?B, ?language = ?C, ?direction = ?D, `List0` = \[\[Welcome, en, ltr\], \[مرحبا, ar, rtl\]\], `Total0` = 2

- mixed(welcome)
- every \[?B, ?C, ?D\] for label(welcome, ?B, ?C, ?D): \[\[Welcome, en, ltr\], \[مرحبا, ar, rtl\]\]
- 2 = count(\[\[Welcome, en, ltr\], \[مرحبا, ar, rtl\]\])
- 2 \> 1

## Derived facts

### question 1(?E, ?F, ?G, ?H)

- question 1(welcome, مرحبا, ar, rtl)
- question 1(welcome, Welcome, en, ltr)

### display(?E, ?F, ?G, ?H)

- display(welcome, مرحبا, ar, rtl)
- display(welcome, Welcome, en, ltr)

### question 2(?E, ?F)

- question 2(مرحبا, right)
- question 2(Welcome, left)

### align(?E, ?F)

- align(مرحبا, right)
- align(Welcome, left)

### question 3(?E)

- question 3(welcome)

### mixed(?E)

- mixed(welcome)

### check 1 holds(?E, ?F)

- check 1 holds(مرحبا, right)
- check 1 holds(Welcome, left)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E)

- check 2 holds(welcome)

### check 2 fails(?E)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(welcome, مرحبا, ar, rtl)
- question 1(welcome, Welcome, en, ltr)

### display(?E, ?F, ?G, ?H)

- display(welcome, مرحبا, ar, rtl)
- display(welcome, Welcome, en, ltr)

### question 2(?I, ?J)

- question 2(مرحبا, right)
- question 2(Welcome, left)

### align(?K, ?L)

- align(مرحبا, right)
- align(Welcome, left)

### question 3(?M)

- question 3(welcome)

### mixed(?N)

- mixed(welcome)

### display(?O, ?P, ?Q, rtl)

- display(welcome, مرحبا, ar, rtl)

### display(welcome, ?R, ?S, ltr)

- display(welcome, Welcome, en, ltr)

### check 1 holds(?T, ?U)

- check 1 holds(مرحبا, right)
- check 1 holds(Welcome, left)

### align(مرحبا, ?V)

- align(مرحبا, right)

### md:count(\[right\], ?W)

- md:count(\[right\], 1)

### align(Welcome, ?V)

- align(Welcome, left)

### md:count(\[left\], ?W)

- md:count(\[left\], 1)

### check 1 fails(?X, ?Y)

No answers.

### check 1 holds(مرحبا, right)

Yes.

### check 1 holds(Welcome, left)

Yes.

### check 2 holds(?Z)

- check 2 holds(welcome)

### md:count(\[\[Welcome, en, ltr\], \[مرحبا, ar, rtl\]\], ?A1)

- md:count(\[\[Welcome, en, ltr\], \[مرحبا, ar, rtl\]\], 2)

### check 2 fails(?B1)

No answers.

### check 2 holds(welcome)

Yes.

### align(مرحبا, right)

Yes.

### align(Welcome, left)

Yes.

### mixed(welcome)

Yes.
