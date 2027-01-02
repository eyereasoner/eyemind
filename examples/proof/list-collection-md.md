# Proof in Logic Markdown

## Answers

### pick(?order, ?list)

- pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- pick(beta, \[\[washers, 12\]\])
- pick(empty, "\[\]")

### pallets(?order, ?list)

- pallets(alpha, "\[\]")
- pallets(beta, \[\[washers, 12\]\])
- pallets(empty, "\[\]")

## Check results

### pick(?order, ?list)

- [x] pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- [x] pick(beta, \[\[washers, 12\]\])
- [x] pick(empty, "\[\]")

### pallets(?order, ?list)

- [x] pallets(alpha, "\[\]")
- [x] pallets(beta, \[\[washers, 12\]\])
- [x] pallets(empty, "\[\]")

## Steps

### question 1(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

Clause 12, line 44:

?order = alpha, ?list = \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\]

- pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

### pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

Clause 9, line 26:

?order = alpha, ?product = ?A, ?quantity = ?B, ?line = ?C, `List0` = \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\], ?list = \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\]

- order(alpha)
- every \[?A, ?B\] for line(alpha, ?C, ?A, ?B): \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\]
- \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\] = list(\[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

### question 1(beta, \[\[washers, 12\]\])

Clause 12, line 44:

?order = beta, ?list = \[\[washers, 12\]\]

- pick(beta, \[\[washers, 12\]\])

### pick(beta, \[\[washers, 12\]\])

Clause 9, line 26:

?order = beta, ?product = ?A, ?quantity = ?B, ?line = ?C, `List0` = \[\[washers, 12\]\], ?list = \[\[washers, 12\]\]

- order(beta)
- every \[?A, ?B\] for line(beta, ?C, ?A, ?B): \[\[washers, 12\]\]
- \[\[washers, 12\]\] = list(\[\[washers, 12\]\])

### question 1(empty, "\[\]")

Clause 12, line 44:

?order = empty, ?list = "\[\]"

- pick(empty, "\[\]")

### pick(empty, "\[\]")

Clause 9, line 26:

?order = empty, ?product = ?A, ?quantity = ?B, ?line = ?C, `List0` = "\[\]", ?list = "\[\]"

- order(empty)
- every \[?A, ?B\] for line(empty, ?C, ?A, ?B): \[\]
- "\[\]" = list(\[\])

### question 2(alpha, "\[\]")

Clause 14, line 45:

?order = alpha, ?list = "\[\]"

- pallets(alpha, "\[\]")

### pallets(alpha, "\[\]")

Clause 11, line 37:

?order = alpha, ?product = ?D, ?quantity = ?E, ?line = ?F, `List0` = "\[\]", ?list = "\[\]"

- order(alpha)
- every \[?D, ?E\] for large(alpha, ?F, ?D, ?E): \[\]
- "\[\]" = list(\[\])

### question 2(beta, \[\[washers, 12\]\])

Clause 14, line 45:

?order = beta, ?list = \[\[washers, 12\]\]

- pallets(beta, \[\[washers, 12\]\])

### pallets(beta, \[\[washers, 12\]\])

Clause 11, line 37:

?order = beta, ?product = ?D, ?quantity = ?E, ?line = ?F, `List0` = \[\[washers, 12\]\], ?list = \[\[washers, 12\]\]

- order(beta)
- every \[?D, ?E\] for large(beta, ?F, ?D, ?E): \[\[washers, 12\]\]
- \[\[washers, 12\]\] = list(\[\[washers, 12\]\])

### question 2(empty, "\[\]")

Clause 14, line 45:

?order = empty, ?list = "\[\]"

- pallets(empty, "\[\]")

### pallets(empty, "\[\]")

Clause 11, line 37:

?order = empty, ?product = ?D, ?quantity = ?E, ?line = ?F, `List0` = "\[\]", ?list = "\[\]"

- order(empty)
- every \[?D, ?E\] for large(empty, ?F, ?D, ?E): \[\]
- "\[\]" = list(\[\])

### large(beta, 1, washers, 12)

Clause 10, line 31:

?order = beta, ?line = 1, ?product = washers, ?quantity = 12, ?limit = 10

- line(beta, 1, washers, 12)
- bulk(10)
- ?quantity must be a number or a date
- ?limit must be a number or a date
- 12 \>= 10

### check 1 holds(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

Clause 16, line 51:

?order = alpha, ?list = \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\], ?line = ?G, ?product = ?H, ?quantity = ?I, `List0` = \[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\], `Length0` = 3

- pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- order(alpha)
- every \[?G, ?H, ?I\] for line(alpha, ?G, ?H, ?I): \[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\]
- 3 = count(\[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\])
- 3 = length(\[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

### check 1 holds(beta, \[\[washers, 12\]\])

Clause 16, line 51:

?order = beta, ?list = \[\[washers, 12\]\], ?line = ?G, ?product = ?H, ?quantity = ?I, `List0` = \[\[1, washers, 12\]\], `Length0` = 1

- pick(beta, \[\[washers, 12\]\])
- order(beta)
- every \[?G, ?H, ?I\] for line(beta, ?G, ?H, ?I): \[\[1, washers, 12\]\]
- 1 = count(\[\[1, washers, 12\]\])
- 1 = length(\[\[washers, 12\]\])

### check 1 holds(empty, "\[\]")

Clause 16, line 51:

?order = empty, ?list = "\[\]", ?line = ?G, ?product = ?H, ?quantity = ?I, `List0` = "\[\]", `Length0` = 0

- pick(empty, "\[\]")
- order(empty)
- every \[?G, ?H, ?I\] for line(empty, ?G, ?H, ?I): \[\]
- 0 = count(\[\])
- 0 = length("\[\]")

### check 2 holds(alpha, "\[\]")

Clause 20, line 56:

?order = alpha, ?list = "\[\]", ?line = ?J, ?product = ?K, ?quantity = ?L, `List0` = \[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\], `Total0` = 3, `Length0` = 0

- pallets(alpha, "\[\]")
- order(alpha)
- every \[?J, ?K, ?L\] for line(alpha, ?J, ?K, ?L): \[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\]
- 3 = count(\[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\])
- 0 = length("\[\]")
- 0 \<= 3

### check 2 holds(beta, \[\[washers, 12\]\])

Clause 20, line 56:

?order = beta, ?list = \[\[washers, 12\]\], ?line = ?J, ?product = ?K, ?quantity = ?L, `List0` = \[\[1, washers, 12\]\], `Total0` = 1, `Length0` = 1

- pallets(beta, \[\[washers, 12\]\])
- order(beta)
- every \[?J, ?K, ?L\] for line(beta, ?J, ?K, ?L): \[\[1, washers, 12\]\]
- 1 = count(\[\[1, washers, 12\]\])
- 1 = length(\[\[washers, 12\]\])
- 1 \<= 1

### check 2 holds(empty, "\[\]")

Clause 20, line 56:

?order = empty, ?list = "\[\]", ?line = ?J, ?product = ?K, ?quantity = ?L, `List0` = "\[\]", `Total0` = 0, `Length0` = 0

- pallets(empty, "\[\]")
- order(empty)
- every \[?J, ?K, ?L\] for line(empty, ?J, ?K, ?L): \[\]
- 0 = count(\[\])
- 0 = length("\[\]")
- 0 \<= 0

## Derived facts

### question 1(?M, ?N)

- question 1(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- question 1(beta, \[\[washers, 12\]\])
- question 1(empty, "\[\]")

### pick(?M, ?N)

- pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- pick(beta, \[\[washers, 12\]\])
- pick(empty, "\[\]")

### question 2(?M, ?N)

- question 2(alpha, "\[\]")
- question 2(beta, \[\[washers, 12\]\])
- question 2(empty, "\[\]")

### pallets(?M, ?N)

- pallets(alpha, "\[\]")
- pallets(beta, \[\[washers, 12\]\])
- pallets(empty, "\[\]")

### large(?M, ?N, ?O, ?P)

- large(beta, 1, washers, 12)

### check 1 holds(?M, ?N)

- check 1 holds(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- check 1 holds(beta, \[\[washers, 12\]\])
- check 1 holds(empty, "\[\]")

### check 1 fails(?M, ?N)

No answers.

### check 2 holds(?M, ?N)

- check 2 holds(alpha, "\[\]")
- check 2 holds(beta, \[\[washers, 12\]\])
- check 2 holds(empty, "\[\]")

### check 2 fails(?M, ?N)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- question 1(beta, \[\[washers, 12\]\])
- question 1(empty, "\[\]")

### pick(?C, ?D)

- pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- pick(beta, \[\[washers, 12\]\])
- pick(empty, "\[\]")

### md:list(\[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\], ?E)

- md:list(\[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\], \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

### md:list(\[\[washers, 12\]\], ?E)

- md:list(\[\[washers, 12\]\], \[\[washers, 12\]\])

### md:list("\[\]", ?E)

- md:list("\[\]", "\[\]")

### question 2(?F, ?G)

- question 2(alpha, "\[\]")
- question 2(beta, \[\[washers, 12\]\])
- question 2(empty, "\[\]")

### pallets(?H, ?I)

- pallets(alpha, "\[\]")
- pallets(beta, \[\[washers, 12\]\])
- pallets(empty, "\[\]")

### large(alpha, ?J, ?K, ?L)

No answers.

### large(beta, ?J, ?K, ?L)

- large(beta, 1, washers, 12)

### large(empty, ?J, ?K, ?L)

No answers.

### check 1 holds(?M, ?N)

- check 1 holds(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])
- check 1 holds(beta, \[\[washers, 12\]\])
- check 1 holds(empty, "\[\]")

### md:count(\[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\], ?O)

- md:count(\[\[1, bolts, 4\], \[2, nuts, 4\], \[3, bolts, 4\]\], 3)

### md:length(\[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\], 3)

Yes.

### md:list(\[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

Yes.

### md:count(\[\[1, washers, 12\]\], ?O)

- md:count(\[\[1, washers, 12\]\], 1)

### md:length(\[\[washers, 12\]\], 1)

Yes.

### md:list(\[\[washers, 12\]\])

Yes.

### md:count("\[\]", ?O)

- md:count("\[\]", 0)

### md:length("\[\]", 0)

Yes.

### md:list("\[\]")

Yes.

### check 1 fails(?P, ?Q)

No answers.

### check 1 holds(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

Yes.

### check 1 holds(beta, \[\[washers, 12\]\])

Yes.

### check 1 holds(empty, "\[\]")

Yes.

### check 2 holds(?R, ?S)

- check 2 holds(alpha, "\[\]")
- check 2 holds(beta, \[\[washers, 12\]\])
- check 2 holds(empty, "\[\]")

### md:length("\[\]", ?T)

- md:length("\[\]", 0)

### md:length(\[\[washers, 12\]\], ?T)

- md:length(\[\[washers, 12\]\], 1)

### check 2 fails(?U, ?V)

No answers.

### check 2 holds(alpha, "\[\]")

Yes.

### check 2 holds(beta, \[\[washers, 12\]\])

Yes.

### check 2 holds(empty, "\[\]")

Yes.

### pick(alpha, \[\[bolts, 4\], \[bolts, 4\], \[nuts, 4\]\])

Yes.

### pick(empty, "\[\]")

Yes.

### pallets(alpha, "\[\]")

Yes.

### pallets(beta, \[\[washers, 12\]\])

Yes.
