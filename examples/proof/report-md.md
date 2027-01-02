# Proof in Logic Markdown

## Answers

### line(?number, ?text)

- line(0, \[fruit, number, each, together\])
- line(1, \[pear, 4, 0.75, 3\])
- line(2, \[apple, 6, 0.5, 3\])
- line(3, \[total, "", "", 6\])

## Check results

### line(?number, ?text)

- [x] line(0, \[fruit, number, each, together\])
- [x] line(1, \[pear, 4, 0.75, 3\])
- [x] line(2, \[apple, 6, 0.5, 3\])
- [x] line(3, \[total, "", "", 6\])

## Steps

### question 1(0, \[fruit, number, each, together\])

Clause 7, line 40:

?number = 0, ?text = \[fruit, number, each, together\]

- line(0, \[fruit, number, each, together\])

### line(0, \[fruit, number, each, together\])

Clause 4, line 22:

?position = 1, ?fruit = pear, ?price = 0.75, ?quantity = 4

- item(1, pear, 0.75, 4)

### question 1(1, \[pear, 4, 0.75, 3\])

Clause 7, line 40:

?number = 1, ?text = \[pear, 4, 0.75, 3\]

- line(1, \[pear, 4, 0.75, 3\])

### line(1, \[pear, 4, 0.75, 3\])

Clause 5, line 26:

?position = 1, ?fruit = pear, ?price = 0.75, ?quantity = 4, ?cost = 3

- item(1, pear, 0.75, 4)
- cost(1, pear, 3)

### cost(1, pear, 3)

Clause 3, line 17:

?position = 1, ?fruit = pear, ?price = 0.75, ?quantity = 4, ?cost = 3

- item(1, pear, 0.75, 4)
- ?price must be a number
- ?quantity must be a number
- 3 = 0.75 \* 4

### question 1(2, \[apple, 6, 0.5, 3\])

Clause 7, line 40:

?number = 2, ?text = \[apple, 6, 0.5, 3\]

- line(2, \[apple, 6, 0.5, 3\])

### line(2, \[apple, 6, 0.5, 3\])

Clause 5, line 26:

?position = 2, ?fruit = apple, ?price = 0.5, ?quantity = 6, ?cost = 3

- item(2, apple, 0.5, 6)
- cost(2, apple, 3)

### cost(2, apple, 3)

Clause 3, line 17:

?position = 2, ?fruit = apple, ?price = 0.5, ?quantity = 6, ?cost = 3

- item(2, apple, 0.5, 6)
- ?price must be a number
- ?quantity must be a number
- 3 = 0.5 \* 6

### question 1(3, \[total, "", "", 6\])

Clause 7, line 40:

?number = 3, ?text = \[total, "", "", 6\]

- line(3, \[total, "", "", 6\])

### line(3, \[total, "", "", 6\])

Clause 6, line 33:

?position = ?A, ?fruit = ?B, ?price = ?C, ?quantity = ?D, `List0` = \[\[1, pear, 0.75, 4\], \[2, apple, 0.5, 6\]\], `Total0` = 2, ?last = 3, ?cost = ?E, ?position_1 = ?F, ?fruit_1 = ?G, `List1` = \[3, 3\], ?total = 6

- every \[?A, ?B, ?C, ?D\] for item(?A, ?B, ?C, ?D): \[\[1, pear, 0.75, 4\], \[2, apple, 0.5, 6\]\]
- 2 = count(\[\[1, pear, 0.75, 4\], \[2, apple, 0.5, 6\]\])
- 3 = 2 + 1
- every ?E for cost(?F, ?G, ?E), ?cost must be a number: \[3, 3\]
- 6 = sum(\[3, 3\])

### 6 = sum(\[3, 3\])

Clause 190:

`L` = \[3, 3\], `N` = 6

- md:added(\[3, 3\], 0, none, 6)

### check 1 holds(0, \[fruit, number, each, together\])

Clause 9, line 46:

?number = 0, ?text = \[fruit, number, each, together\], ?any = ?H, `List0` = \[\[fruit, number, each, together\]\], `Total0` = 1, ?n = ?I, ?any_1 = ?J, `List1` = \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\], `Total1` = 4, `Length0` = 4

- line(0, \[fruit, number, each, together\])
- every ?H for line(0, ?H): \[\[fruit, number, each, together\]\]
- 1 = count(\[\[fruit, number, each, together\]\])
- 1 = 1
- every \[?I, ?J\] for line(?I, ?J): \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\]
- 4 = count(\[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\])
- ?number must be a number
- 0 \< 4
- 4 = length(\[fruit, number, each, together\])
- 4 = 4

### check 1 holds(1, \[pear, 4, 0.75, 3\])

Clause 9, line 46:

?number = 1, ?text = \[pear, 4, 0.75, 3\], ?any = ?H, `List0` = \[\[pear, 4, 0.75, 3\]\], `Total0` = 1, ?n = ?I, ?any_1 = ?J, `List1` = \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\], `Total1` = 4, `Length0` = 4

- line(1, \[pear, 4, 0.75, 3\])
- every ?H for line(1, ?H): \[\[pear, 4, 0.75, 3\]\]
- 1 = count(\[\[pear, 4, 0.75, 3\]\])
- 1 = 1
- every \[?I, ?J\] for line(?I, ?J): \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\]
- 4 = count(\[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\])
- ?number must be a number
- 1 \< 4
- 4 = length(\[pear, 4, 0.75, 3\])
- 4 = 4

### check 1 holds(2, \[apple, 6, 0.5, 3\])

Clause 9, line 46:

?number = 2, ?text = \[apple, 6, 0.5, 3\], ?any = ?H, `List0` = \[\[apple, 6, 0.5, 3\]\], `Total0` = 1, ?n = ?I, ?any_1 = ?J, `List1` = \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\], `Total1` = 4, `Length0` = 4

- line(2, \[apple, 6, 0.5, 3\])
- every ?H for line(2, ?H): \[\[apple, 6, 0.5, 3\]\]
- 1 = count(\[\[apple, 6, 0.5, 3\]\])
- 1 = 1
- every \[?I, ?J\] for line(?I, ?J): \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\]
- 4 = count(\[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\])
- ?number must be a number
- 2 \< 4
- 4 = length(\[apple, 6, 0.5, 3\])
- 4 = 4

### check 1 holds(3, \[total, "", "", 6\])

Clause 9, line 46:

?number = 3, ?text = \[total, "", "", 6\], ?any = ?H, `List0` = \[\[total, "", "", 6\]\], `Total0` = 1, ?n = ?I, ?any_1 = ?J, `List1` = \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\], `Total1` = 4, `Length0` = 4

- line(3, \[total, "", "", 6\])
- every ?H for line(3, ?H): \[\[total, "", "", 6\]\]
- 1 = count(\[\[total, "", "", 6\]\])
- 1 = 1
- every \[?I, ?J\] for line(?I, ?J): \[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\]
- 4 = count(\[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\])
- ?number must be a number
- 3 \< 4
- 4 = length(\[total, "", "", 6\])
- 4 = 4

## Derived facts

### question 1(?K, ?L)

- question 1(0, \[fruit, number, each, together\])
- question 1(1, \[pear, 4, 0.75, 3\])
- question 1(2, \[apple, 6, 0.5, 3\])
- question 1(3, \[total, "", "", 6\])

### line(?K, ?L)

- line(0, \[fruit, number, each, together\])
- line(1, \[pear, 4, 0.75, 3\])
- line(2, \[apple, 6, 0.5, 3\])
- line(3, \[total, "", "", 6\])

### cost(?K, ?L, ?M)

- cost(1, pear, 3)
- cost(2, apple, 3)

### check 1 holds(?K, ?L)

- check 1 holds(0, \[fruit, number, each, together\])
- check 1 holds(1, \[pear, 4, 0.75, 3\])
- check 1 holds(2, \[apple, 6, 0.5, 3\])
- check 1 holds(3, \[total, "", "", 6\])

### check 1 fails(?K, ?L)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(0, \[fruit, number, each, together\])
- question 1(1, \[pear, 4, 0.75, 3\])
- question 1(2, \[apple, 6, 0.5, 3\])
- question 1(3, \[total, "", "", 6\])

### line(?C, ?D)

- line(0, \[fruit, number, each, together\])
- line(1, \[pear, 4, 0.75, 3\])
- line(2, \[apple, 6, 0.5, 3\])
- line(3, \[total, "", "", 6\])

### cost(1, pear, ?E)

- cost(1, pear, 3)

### cost(2, apple, ?E)

- cost(2, apple, 3)

### md:count(\[\[1, pear, 0.75, 4\], \[2, apple, 0.5, 6\]\], ?F)

- md:count(\[\[1, pear, 0.75, 4\], \[2, apple, 0.5, 6\]\], 2)

### md:is(?G, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?H)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### cost(?I, ?J, ?K)

- cost(1, pear, 3)
- cost(2, apple, 3)

### md:number(3)

Yes.

### md:sum(\[3, 3\], ?L)

- md:sum(\[3, 3\], 6)

### md:added(\[3, 3\], 0, none, ?M)

- md:added(\[3, 3\], 0, none, 6)

### md:run(sum, \[3, 3\], ?N, ?O)

No answers.

### md:exactly(0, 3, ?P)

- md:exactly(0, 3, 3)

### md:added(\[3\], 3, none, ?Q)

- md:added(\[3\], 3, none, 6)

### md:run(sum, \[3\], ?R, ?S)

No answers.

### md:exactly(3, 3, ?T)

- md:exactly(3, 3, 6)

### md:added("\[\]", 6, none, ?U)

- md:added("\[\]", 6, none, 6)

### md:number(0.75)

Yes.

### md:number(4)

Yes.

### md:is(?V, md:native(`mul(decimal(75, 2), 4)`, \[0.75, 4\]))

- md:is(3, md:native(`mul(decimal(75, 2), 4)`, \[0.75, 4\]))

### md:eval(md:native(`mul(decimal(75, 2), 4)`, \[0.75, 4\]), ?W)

- md:eval(md:native(`mul(decimal(75, 2), 4)`, \[0.75, 4\]), 3)

### md:all\_native(\[0.75, 4\])

No.

### md:eval(`mul(decimal(75, 2), 4)`, ?X)

- md:eval(`mul(decimal(75, 2), 4)`, 3)

### md:eval\_args(\[0.75, 4\], ?Y)

- md:eval\_args(\[0.75, 4\], \[0.75, 4\])

### md:apply(mul, \[0.75, 4\], ?Z)

- md:apply(mul, \[0.75, 4\], 3)

### md:calculate(mul, \[0.75, 4\], ?A1)

- md:calculate(mul, \[0.75, 4\], 3)

### md:shortest(300, 2, ?B1)

- md:shortest(300, 2, 3)

### md:shortest(30, 1, ?C1)

- md:shortest(30, 1, 3)

### md:shortest(3, 0, ?D1)

- md:shortest(3, 0, 3)

### md:number(0.5)

Yes.

### md:number(6)

Yes.

### md:is(?V, md:native(`mul(decimal(5, 1), 6)`, \[0.5, 6\]))

- md:is(3, md:native(`mul(decimal(5, 1), 6)`, \[0.5, 6\]))

### md:eval(md:native(`mul(decimal(5, 1), 6)`, \[0.5, 6\]), ?E1)

- md:eval(md:native(`mul(decimal(5, 1), 6)`, \[0.5, 6\]), 3)

### md:all\_native(\[0.5, 6\])

No.

### md:eval(`mul(decimal(5, 1), 6)`, ?F1)

- md:eval(`mul(decimal(5, 1), 6)`, 3)

### md:eval\_args(\[0.5, 6\], ?G1)

- md:eval\_args(\[0.5, 6\], \[0.5, 6\])

### md:apply(mul, \[0.5, 6\], ?H1)

- md:apply(mul, \[0.5, 6\], 3)

### md:calculate(mul, \[0.5, 6\], ?I1)

- md:calculate(mul, \[0.5, 6\], 3)

### check 1 holds(?J1, ?K1)

- check 1 holds(0, \[fruit, number, each, together\])
- check 1 holds(1, \[pear, 4, 0.75, 3\])
- check 1 holds(2, \[apple, 6, 0.5, 3\])
- check 1 holds(3, \[total, "", "", 6\])

### line(0, ?L1)

- line(0, \[fruit, number, each, together\])

### md:count(\[\[fruit, number, each, together\]\], ?M1)

- md:count(\[\[fruit, number, each, together\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?N1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?O1)

- md:srl\_compare(1, 1, "=")

### md:count(\[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\], ?P1)

- md:count(\[\[0, \[fruit, number, each, together\]\], \[1, \[pear, 4, 0.75, 3\]\], \[2, \[apple, 6, 0.5, 3\]\], \[3, \[total, "", "", 6\]\]\], 4)

### md:number(0)

Yes.

### md:compare(lt, 0, 4)

Yes.

### md:order(0, 4, ?Q1)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?R1)

- md:srl\_compare(0, 4, "\<")

### md:length(\[fruit, number, each, together\], ?S1)

- md:length(\[fruit, number, each, together\], 4)

### md:list(\[fruit, number, each, together\])

Yes.

### md:compare(eq, 4, 4)

Yes.

### md:order(4, 4, ?T1)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?U1)

- md:srl\_compare(4, 4, "=")

### line(1, ?L1)

- line(1, \[pear, 4, 0.75, 3\])

### md:count(\[\[pear, 4, 0.75, 3\]\], ?M1)

- md:count(\[\[pear, 4, 0.75, 3\]\], 1)

### md:number(1)

Yes.

### md:compare(lt, 1, 4)

Yes.

### md:order(1, 4, ?V1)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?W1)

- md:srl\_compare(1, 4, "\<")

### md:length(\[pear, 4, 0.75, 3\], ?S1)

- md:length(\[pear, 4, 0.75, 3\], 4)

### md:list(\[pear, 4, 0.75, 3\])

Yes.

### line(2, ?L1)

- line(2, \[apple, 6, 0.5, 3\])

### md:count(\[\[apple, 6, 0.5, 3\]\], ?M1)

- md:count(\[\[apple, 6, 0.5, 3\]\], 1)

### md:number(2)

Yes.

### md:compare(lt, 2, 4)

Yes.

### md:order(2, 4, ?X1)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?Y1)

- md:srl\_compare(2, 4, "\<")

### md:length(\[apple, 6, 0.5, 3\], ?S1)

- md:length(\[apple, 6, 0.5, 3\], 4)

### md:list(\[apple, 6, 0.5, 3\])

Yes.

### line(3, ?L1)

- line(3, \[total, "", "", 6\])

### md:count(\[\[total, "", "", 6\]\], ?M1)

- md:count(\[\[total, "", "", 6\]\], 1)

### md:compare(lt, 3, 4)

Yes.

### md:order(3, 4, ?Z1)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?A2)

- md:srl\_compare(3, 4, "\<")

### md:length(\[total, "", "", 6\], ?S1)

- md:length(\[total, "", "", 6\], 4)

### md:list(\[total, "", "", 6\])

Yes.

### check 1 fails(?B2, ?C2)

No answers.

### check 1 holds(0, \[fruit, number, each, together\])

Yes.

### check 1 holds(1, \[pear, 4, 0.75, 3\])

Yes.

### check 1 holds(2, \[apple, 6, 0.5, 3\])

Yes.

### check 1 holds(3, \[total, "", "", 6\])

Yes.

### line(1, \[pear, 4, 0.75, 3\])

Yes.

### line(2, \[apple, 6, 0.5, 3\])

Yes.

### line(3, \[total, "", "", 6\])

Yes.

### md:added(\[3, 3\], 0, none, 6)

Yes.

### md:added(\[3\], 3, none, 6)

Yes.

### md:added("\[\]", 6, none, 6)

Yes.
