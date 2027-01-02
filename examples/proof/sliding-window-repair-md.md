# Proof in Logic Markdown

## Answers

### entered(?now, ?number)

- entered(5, 5)
- entered(6, 6)

### dropped(?now, ?number)

- dropped(5, 2)
- dropped(6, 3)

### conflict(?now)

- conflict(4)
- conflict(5)

### verdict(?now, ?verdict)

- verdict(4, not known yet)
- verdict(5, closed)
- verdict(6, closed)

## Check results

### sees(?now, ?number)

- [x] sees(4, 2)
- [x] sees(4, 3)
- [x] sees(4, 4)
- [x] sees(5, 3)
- [x] sees(5, 4)
- [x] sees(5, 5)
- [x] sees(6, 4)
- [x] sees(6, 5)
- [x] sees(6, 6)

### verdict(?now, ?verdict)

- [x] verdict(4, not known yet)
- [x] verdict(5, closed)
- [x] verdict(6, closed)

### entered(?now, ?number)

- [x] entered(5, 5)
- [x] entered(6, 6)

## Steps

### question 1(5, 5)

Clause 19, line 79:

?now = 5, ?number = 5

- entered(5, 5)

### entered(5, 5)

Clause 11, line 34:

?now = 5, ?number = 5, ?before = 4

- sees(5, 5)
- moment(4)
- ?before must be a number
- ?now must be a number
- 4 = 5 - 1
- not sees(4, 5)

### sees(5, 5)

Clause 10, line 26:

?now = 5, ?number = 5, ?state = closed, ?weight = 3, ?size = 3

- moment(5)
- message(5, closed, 3)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 5 \<= 5
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 5 \> 5 - 3

### question 1(6, 6)

Clause 19, line 79:

?now = 6, ?number = 6

- entered(6, 6)

### entered(6, 6)

Clause 11, line 34:

?now = 6, ?number = 6, ?before = 5

- sees(6, 6)
- moment(5)
- ?before must be a number
- ?now must be a number
- 5 = 6 - 1
- not sees(5, 6)

### sees(6, 6)

Clause 10, line 26:

?now = 6, ?number = 6, ?state = closed, ?weight = 1, ?size = 3

- moment(6)
- message(6, closed, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 6 \<= 6
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 6 \> 6 - 3

### sees(4, 2)

Clause 10, line 26:

?now = 4, ?number = 2, ?state = closed, ?weight = 1, ?size = 3

- moment(4)
- message(2, closed, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 2 \<= 4
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 2 \> 4 - 3

### sees(4, 3)

Clause 10, line 26:

?now = 4, ?number = 3, ?state = open, ?weight = 1, ?size = 3

- moment(4)
- message(3, open, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 3 \<= 4
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 3 \> 4 - 3

### sees(4, 4)

Clause 10, line 26:

?now = 4, ?number = 4, ?state = closed, ?weight = 1, ?size = 3

- moment(4)
- message(4, closed, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 4 \<= 4
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 4 \> 4 - 3

### sees(5, 3)

Clause 10, line 26:

?now = 5, ?number = 3, ?state = open, ?weight = 1, ?size = 3

- moment(5)
- message(3, open, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 3 \<= 5
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 3 \> 5 - 3

### sees(5, 4)

Clause 10, line 26:

?now = 5, ?number = 4, ?state = closed, ?weight = 1, ?size = 3

- moment(5)
- message(4, closed, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 4 \<= 5
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 4 \> 5 - 3

### sees(6, 4)

Clause 10, line 26:

?now = 6, ?number = 4, ?state = closed, ?weight = 1, ?size = 3

- moment(6)
- message(4, closed, 1)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 4 \<= 6
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 4 \> 6 - 3

### sees(6, 5)

Clause 10, line 26:

?now = 6, ?number = 5, ?state = closed, ?weight = 3, ?size = 3

- moment(6)
- message(5, closed, 3)
- size(3)
- ?number must be a number or a date
- ?now must be a number or a date
- 5 \<= 6
- ?number must be a number
- ?now must be a number
- ?size must be a number
- 5 \> 6 - 3

### question 2(5, 2)

Clause 21, line 80:

?now = 5, ?number = 2

- dropped(5, 2)

### dropped(5, 2)

Clause 12, line 41:

?now = 5, ?before = 4, ?number = 2

- moment(5)
- sees(4, 2)
- ?before must be a number
- ?now must be a number
- 4 = 5 - 1
- not sees(5, 2)

### question 2(6, 3)

Clause 21, line 80:

?now = 6, ?number = 3

- dropped(6, 3)

### dropped(6, 3)

Clause 12, line 41:

?now = 6, ?before = 5, ?number = 3

- moment(6)
- sees(5, 3)
- ?before must be a number
- ?now must be a number
- 5 = 6 - 1
- not sees(6, 3)

### question 3(4)

Clause 23, line 81:

?now = 4

- conflict(4)

### conflict(4)

Clause 14, line 53:

?now = 4, ?one = 1, ?other = 1

- reading(4, open, 1)
- reading(4, closed, 1)

### reading(4, open, 1)

Clause 13, line 48:

?now = 4, ?number = 3, ?state = open, ?weight = 1

- sees(4, 3)
- message(3, open, 1)

### reading(4, closed, 1)

Clause 13, line 48:

?now = 4, ?number = 2, ?state = closed, ?weight = 1

- sees(4, 2)
- message(2, closed, 1)

### question 3(5)

Clause 23, line 81:

?now = 5

- conflict(5)

### conflict(5)

Clause 14, line 53:

?now = 5, ?one = 1, ?other = 1

- reading(5, open, 1)
- reading(5, closed, 1)

### reading(5, open, 1)

Clause 13, line 48:

?now = 5, ?number = 3, ?state = open, ?weight = 1

- sees(5, 3)
- message(3, open, 1)

### reading(5, closed, 1)

Clause 13, line 48:

?now = 5, ?number = 4, ?state = closed, ?weight = 1

- sees(5, 4)
- message(4, closed, 1)

### reading(5, closed, 3)

Clause 13, line 48:

?now = 5, ?number = 5, ?state = closed, ?weight = 3

- sees(5, 5)
- message(5, closed, 3)

### reading(6, closed, 1)

Clause 13, line 48:

?now = 6, ?number = 4, ?state = closed, ?weight = 1

- sees(6, 4)
- message(4, closed, 1)

### reading(6, closed, 3)

Clause 13, line 48:

?now = 6, ?number = 5, ?state = closed, ?weight = 3

- sees(6, 5)
- message(5, closed, 3)

### question 4(4, not known yet)

Clause 25, line 82:

?now = 4, ?verdict = not known yet

- verdict(4, not known yet)

### verdict(4, not known yet)

Clause 18, line 73:

?now = 4

- tie(4)

### tie(4)

Clause 16, line 63:

?now = 4

- strongest(4, open)
- strongest(4, closed)

### strongest(4, open)

Clause 15, line 58:

?now = 4, ?state = open, ?weight = 1, ?any = ?A, ?some = ?B, `List0` = \[1, 1\], `Total0` = 1

- reading(4, open, 1)
- every ?A for reading(4, ?B, ?A), ?any must be a number or a date: \[1, 1\]
- 1 = max(\[1, 1\])
- ?weight must be a number
- 1 = 1

### 1 = max(\[1, 1\])

Clause 229:

`A` = 1, `As` = \[1\], `V` = 1

- md:furthest(max, \[1\], 1, 1)

### strongest(4, closed)

Clause 15, line 58:

?now = 4, ?state = closed, ?weight = 1, ?any = ?A, ?some = ?B, `List0` = \[1, 1\], `Total0` = 1

- reading(4, closed, 1)
- every ?A for reading(4, ?B, ?A), ?any must be a number or a date: \[1, 1\]
- 1 = max(\[1, 1\])
- ?weight must be a number
- 1 = 1

### question 4(5, closed)

Clause 25, line 82:

?now = 5, ?verdict = closed

- verdict(5, closed)

### verdict(5, closed)

Clause 17, line 68:

?now = 5, ?state = closed

- strongest(5, closed)
- not tie(5)

### strongest(5, closed)

Clause 15, line 58:

?now = 5, ?state = closed, ?weight = 3, ?any = ?A, ?some = ?B, `List0` = \[1, 1, 3\], `Total0` = 3

- reading(5, closed, 3)
- every ?A for reading(5, ?B, ?A), ?any must be a number or a date: \[1, 1, 3\]
- 3 = max(\[1, 1, 3\])
- ?weight must be a number
- 3 = 3

### 3 = max(\[1, 1, 3\])

Clause 229:

`A` = 1, `As` = \[1, 3\], `V` = 3

- md:furthest(max, \[1, 3\], 1, 3)

### question 4(6, closed)

Clause 25, line 82:

?now = 6, ?verdict = closed

- verdict(6, closed)

### verdict(6, closed)

Clause 17, line 68:

?now = 6, ?state = closed

- strongest(6, closed)
- not tie(6)

### strongest(6, closed)

Clause 15, line 58:

?now = 6, ?state = closed, ?weight = 3, ?any = ?A, ?some = ?B, `List0` = \[1, 3\], `Total0` = 3

- reading(6, closed, 3)
- every ?A for reading(6, ?B, ?A), ?any must be a number or a date: \[1, 3\]
- 3 = max(\[1, 3\])
- ?weight must be a number
- 3 = 3

### 3 = max(\[1, 3\])

Clause 229:

`A` = 1, `As` = \[3\], `V` = 3

- md:furthest(max, \[3\], 1, 3)

### check 1 holds(4, 2)

Clause 27, line 86:

?now = 4, ?number = 2, ?any = ?C, `List0` = \[2, 3, 4\], `Total0` = 3

- sees(4, 2)
- every ?C for sees(4, ?C): \[2, 3, 4\]
- 3 = count(\[2, 3, 4\])
- 3 = 3

### check 1 holds(4, 3)

Clause 27, line 86:

?now = 4, ?number = 3, ?any = ?C, `List0` = \[2, 3, 4\], `Total0` = 3

- sees(4, 3)
- every ?C for sees(4, ?C): \[2, 3, 4\]
- 3 = count(\[2, 3, 4\])
- 3 = 3

### check 1 holds(4, 4)

Clause 27, line 86:

?now = 4, ?number = 4, ?any = ?C, `List0` = \[2, 3, 4\], `Total0` = 3

- sees(4, 4)
- every ?C for sees(4, ?C): \[2, 3, 4\]
- 3 = count(\[2, 3, 4\])
- 3 = 3

### check 1 holds(5, 3)

Clause 27, line 86:

?now = 5, ?number = 3, ?any = ?C, `List0` = \[3, 4, 5\], `Total0` = 3

- sees(5, 3)
- every ?C for sees(5, ?C): \[3, 4, 5\]
- 3 = count(\[3, 4, 5\])
- 3 = 3

### check 1 holds(5, 4)

Clause 27, line 86:

?now = 5, ?number = 4, ?any = ?C, `List0` = \[3, 4, 5\], `Total0` = 3

- sees(5, 4)
- every ?C for sees(5, ?C): \[3, 4, 5\]
- 3 = count(\[3, 4, 5\])
- 3 = 3

### check 1 holds(5, 5)

Clause 27, line 86:

?now = 5, ?number = 5, ?any = ?C, `List0` = \[3, 4, 5\], `Total0` = 3

- sees(5, 5)
- every ?C for sees(5, ?C): \[3, 4, 5\]
- 3 = count(\[3, 4, 5\])
- 3 = 3

### check 1 holds(6, 4)

Clause 27, line 86:

?now = 6, ?number = 4, ?any = ?C, `List0` = \[4, 5, 6\], `Total0` = 3

- sees(6, 4)
- every ?C for sees(6, ?C): \[4, 5, 6\]
- 3 = count(\[4, 5, 6\])
- 3 = 3

### check 1 holds(6, 5)

Clause 27, line 86:

?now = 6, ?number = 5, ?any = ?C, `List0` = \[4, 5, 6\], `Total0` = 3

- sees(6, 5)
- every ?C for sees(6, ?C): \[4, 5, 6\]
- 3 = count(\[4, 5, 6\])
- 3 = 3

### check 1 holds(6, 6)

Clause 27, line 86:

?now = 6, ?number = 6, ?any = ?C, `List0` = \[4, 5, 6\], `Total0` = 3

- sees(6, 6)
- every ?C for sees(6, ?C): \[4, 5, 6\]
- 3 = count(\[4, 5, 6\])
- 3 = 3

### check 2 holds(4, not known yet)

Clause 31, line 90:

?now = 4, ?verdict = not known yet, ?any = ?D, `List0` = \[not known yet\], `Total0` = 1

- verdict(4, not known yet)
- every ?D for verdict(4, ?D): \[not known yet\]
- 1 = count(\[not known yet\])
- 1 = 1

### check 2 holds(5, closed)

Clause 31, line 90:

?now = 5, ?verdict = closed, ?any = ?D, `List0` = \[closed\], `Total0` = 1

- verdict(5, closed)
- every ?D for verdict(5, ?D): \[closed\]
- 1 = count(\[closed\])
- 1 = 1

### check 2 holds(6, closed)

Clause 31, line 90:

?now = 6, ?verdict = closed, ?any = ?D, `List0` = \[closed\], `Total0` = 1

- verdict(6, closed)
- every ?D for verdict(6, ?D): \[closed\]
- 1 = count(\[closed\])
- 1 = 1

### check 3 holds(5, 5)

Clause 35, line 96:

?now = 5, ?number = 5, ?any = ?E, `List0` = \[5\], `Total0` = 1, ?some = ?F, `List1` = \[2\]

- entered(5, 5)
- every ?E for entered(5, ?E): \[5\]
- 1 = count(\[5\])
- every ?F for dropped(5, ?F): \[2\]
- 1 = count(\[2\])

### check 3 holds(6, 6)

Clause 35, line 96:

?now = 6, ?number = 6, ?any = ?E, `List0` = \[6\], `Total0` = 1, ?some = ?F, `List1` = \[3\]

- entered(6, 6)
- every ?E for entered(6, ?E): \[6\]
- 1 = count(\[6\])
- every ?F for dropped(6, ?F): \[3\]
- 1 = count(\[3\])

## Derived facts

### question 1(?G, ?H)

- question 1(5, 5)
- question 1(6, 6)

### entered(?G, ?H)

- entered(5, 5)
- entered(6, 6)

### sees(?G, ?H)

- sees(4, 2)
- sees(4, 3)
- sees(4, 4)
- sees(5, 3)
- sees(5, 4)
- sees(5, 5)
- sees(6, 4)
- sees(6, 5)
- sees(6, 6)

### question 2(?G, ?H)

- question 2(5, 2)
- question 2(6, 3)

### dropped(?G, ?H)

- dropped(5, 2)
- dropped(6, 3)

### question 3(?G)

- question 3(4)
- question 3(5)

### conflict(?G)

- conflict(4)
- conflict(5)

### reading(?G, ?H, ?I)

- reading(4, closed, 1)
- reading(4, open, 1)
- reading(5, open, 1)
- reading(5, closed, 1)
- reading(5, closed, 3)
- reading(6, closed, 1)
- reading(6, closed, 3)

### question 4(?G, ?H)

- question 4(4, not known yet)
- question 4(5, closed)
- question 4(6, closed)

### verdict(?G, ?H)

- verdict(4, not known yet)
- verdict(5, closed)
- verdict(6, closed)

### strongest(?G, ?H)

- strongest(4, closed)
- strongest(4, open)
- strongest(5, closed)
- strongest(6, closed)

### tie(?G)

- tie(4)

### check 1 holds(?G, ?H)

- check 1 holds(4, 2)
- check 1 holds(4, 3)
- check 1 holds(4, 4)
- check 1 holds(5, 3)
- check 1 holds(5, 4)
- check 1 holds(5, 5)
- check 1 holds(6, 4)
- check 1 holds(6, 5)
- check 1 holds(6, 6)

### check 1 fails(?G, ?H)

No answers.

### check 2 holds(?G, ?H)

- check 2 holds(4, not known yet)
- check 2 holds(5, closed)
- check 2 holds(6, closed)

### check 2 fails(?G, ?H)

No answers.

### check 3 holds(?G, ?H)

- check 3 holds(5, 5)
- check 3 holds(6, 6)

### check 3 fails(?G, ?H)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(5, 5)
- question 1(6, 6)

### entered(?C, ?D)

- entered(5, 5)
- entered(6, 6)

### sees(?E, ?F)

- sees(4, 2)
- sees(4, 3)
- sees(4, 4)
- sees(5, 3)
- sees(5, 4)
- sees(5, 5)
- sees(6, 4)
- sees(6, 5)
- sees(6, 6)

### md:number(4)

Yes.

### md:compare(eq, 4, md:native(`sub(4, 1)`, \[4\]))

No.

### md:eval(md:native(`sub(4, 1)`, \[4\]), ?G)

- md:eval(md:native(`sub(4, 1)`, \[4\]), 3)

### md:all\_native(\[4\])

Yes.

### md:order(4, 3, ?H)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?I)

- md:srl\_compare(4, 3, "\>")

### md:number(5)

Yes.

### md:compare(eq, 5, md:native(`sub(4, 1)`, \[4\]))

No.

### md:order(5, 3, ?J)

- md:order(5, 3, "\>")

### md:srl\_compare(5, 3, ?K)

- md:srl\_compare(5, 3, "\>")

### md:number(6)

Yes.

### md:compare(eq, 6, md:native(`sub(4, 1)`, \[4\]))

No.

### md:order(6, 3, ?L)

- md:order(6, 3, "\>")

### md:srl\_compare(6, 3, ?M)

- md:srl\_compare(6, 3, "\>")

### md:compare(eq, 4, md:native(`sub(5, 1)`, \[5\]))

Yes.

### md:eval(md:native(`sub(5, 1)`, \[5\]), ?N)

- md:eval(md:native(`sub(5, 1)`, \[5\]), 4)

### md:all\_native(\[5\])

Yes.

### md:order(4, 4, ?O)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?P)

- md:srl\_compare(4, 4, "=")

### sees(4, 3)

Yes.

### md:compare(eq, 5, md:native(`sub(5, 1)`, \[5\]))

No.

### md:order(5, 4, ?Q)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?R)

- md:srl\_compare(5, 4, "\>")

### md:compare(eq, 6, md:native(`sub(5, 1)`, \[5\]))

No.

### md:order(6, 4, ?S)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?T)

- md:srl\_compare(6, 4, "\>")

### sees(4, 4)

Yes.

### sees(4, 5)

No.

### md:compare(eq, 4, md:native(`sub(6, 1)`, \[6\]))

No.

### md:eval(md:native(`sub(6, 1)`, \[6\]), ?U)

- md:eval(md:native(`sub(6, 1)`, \[6\]), 5)

### md:all\_native(\[6\])

Yes.

### md:order(4, 5, ?V)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?W)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 5, md:native(`sub(6, 1)`, \[6\]))

Yes.

### md:order(5, 5, ?X)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?Y)

- md:srl\_compare(5, 5, "=")

### sees(5, 4)

Yes.

### md:compare(eq, 6, md:native(`sub(6, 1)`, \[6\]))

No.

### md:order(6, 5, ?Z)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?A1)

- md:srl\_compare(6, 5, "\>")

### sees(5, 5)

Yes.

### sees(5, 6)

No.

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:ordered(4)

Yes.

### md:compare(le, 2, 4)

Yes.

### md:order(2, 4, ?B1)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?C1)

- md:srl\_compare(2, 4, "\<")

### md:number(3)

Yes.

### md:compare(gt, 2, md:native(`sub(4, 3)`, \[4, 3\]))

Yes.

### md:eval(md:native(`sub(4, 3)`, \[4, 3\]), ?D1)

- md:eval(md:native(`sub(4, 3)`, \[4, 3\]), 1)

### md:all\_native(\[4, 3\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:order(2, 1, ?E1)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?F1)

- md:srl\_compare(2, 1, "\>")

### md:ordered(3)

Yes.

### md:compare(le, 3, 4)

Yes.

### md:order(3, 4, ?G1)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?H1)

- md:srl\_compare(3, 4, "\<")

### md:compare(gt, 3, md:native(`sub(4, 3)`, \[4, 3\]))

Yes.

### md:order(3, 1, ?I1)

- md:order(3, 1, "\>")

### md:srl\_compare(3, 1, ?J1)

- md:srl\_compare(3, 1, "\>")

### md:compare(le, 4, 4)

Yes.

### md:compare(gt, 4, md:native(`sub(4, 3)`, \[4, 3\]))

Yes.

### md:order(4, 1, ?K1)

- md:order(4, 1, "\>")

### md:srl\_compare(4, 1, ?L1)

- md:srl\_compare(4, 1, "\>")

### md:ordered(5)

Yes.

### md:compare(le, 5, 4)

No.

### md:ordered(6)

Yes.

### md:compare(le, 6, 4)

No.

### md:compare(le, 2, 5)

Yes.

### md:order(2, 5, ?M1)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?N1)

- md:srl\_compare(2, 5, "\<")

### md:compare(gt, 2, md:native(`sub(5, 3)`, \[5, 3\]))

No.

### md:eval(md:native(`sub(5, 3)`, \[5, 3\]), ?O1)

- md:eval(md:native(`sub(5, 3)`, \[5, 3\]), 2)

### md:all\_native(\[5, 3\])

Yes.

### md:order(2, 2, ?P1)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?Q1)

- md:srl\_compare(2, 2, "=")

### md:compare(le, 3, 5)

Yes.

### md:order(3, 5, ?R1)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?S1)

- md:srl\_compare(3, 5, "\<")

### md:compare(gt, 3, md:native(`sub(5, 3)`, \[5, 3\]))

Yes.

### md:order(3, 2, ?T1)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?U1)

- md:srl\_compare(3, 2, "\>")

### md:compare(le, 4, 5)

Yes.

### md:compare(gt, 4, md:native(`sub(5, 3)`, \[5, 3\]))

Yes.

### md:order(4, 2, ?V1)

- md:order(4, 2, "\>")

### md:srl\_compare(4, 2, ?W1)

- md:srl\_compare(4, 2, "\>")

### md:compare(le, 5, 5)

Yes.

### md:compare(gt, 5, md:native(`sub(5, 3)`, \[5, 3\]))

Yes.

### md:order(5, 2, ?X1)

- md:order(5, 2, "\>")

### md:srl\_compare(5, 2, ?Y1)

- md:srl\_compare(5, 2, "\>")

### md:compare(le, 6, 5)

No.

### md:compare(le, 2, 6)

Yes.

### md:order(2, 6, ?Z1)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?A2)

- md:srl\_compare(2, 6, "\<")

### md:compare(gt, 2, md:native(`sub(6, 3)`, \[6, 3\]))

No.

### md:eval(md:native(`sub(6, 3)`, \[6, 3\]), ?B2)

- md:eval(md:native(`sub(6, 3)`, \[6, 3\]), 3)

### md:all\_native(\[6, 3\])

Yes.

### md:order(2, 3, ?C2)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?D2)

- md:srl\_compare(2, 3, "\<")

### md:compare(le, 3, 6)

Yes.

### md:order(3, 6, ?E2)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?F2)

- md:srl\_compare(3, 6, "\<")

### md:compare(gt, 3, md:native(`sub(6, 3)`, \[6, 3\]))

No.

### md:order(3, 3, ?G2)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?H2)

- md:srl\_compare(3, 3, "=")

### md:compare(le, 4, 6)

Yes.

### md:order(4, 6, ?I2)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?J2)

- md:srl\_compare(4, 6, "\<")

### md:compare(gt, 4, md:native(`sub(6, 3)`, \[6, 3\]))

Yes.

### md:compare(le, 5, 6)

Yes.

### md:order(5, 6, ?K2)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?L2)

- md:srl\_compare(5, 6, "\<")

### md:compare(gt, 5, md:native(`sub(6, 3)`, \[6, 3\]))

Yes.

### md:compare(le, 6, 6)

Yes.

### md:order(6, 6, ?M2)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?N2)

- md:srl\_compare(6, 6, "=")

### md:compare(gt, 6, md:native(`sub(6, 3)`, \[6, 3\]))

Yes.

### question 2(?O2, ?P2)

- question 2(5, 2)
- question 2(6, 3)

### dropped(?Q2, ?R2)

- dropped(5, 2)
- dropped(6, 3)

### sees(5, 2)

No.

### sees(5, 3)

Yes.

### sees(6, 3)

No.

### sees(6, 4)

Yes.

### sees(6, 5)

Yes.

### question 3(?S2)

- question 3(4)
- question 3(5)

### conflict(?T2)

- conflict(4)
- conflict(5)

### reading(?U2, open, ?V2)

- reading(4, open, 1)
- reading(5, open, 1)

### reading(4, closed, ?W2)

- reading(4, closed, 1)

### reading(5, closed, ?W2)

- reading(5, closed, 1)
- reading(5, closed, 3)

### question 4(?X2, ?Y2)

- question 4(4, not known yet)
- question 4(5, closed)
- question 4(6, closed)

### verdict(?Z2, ?A3)

- verdict(4, not known yet)
- verdict(5, closed)
- verdict(6, closed)

### strongest(?B3, ?C3)

- strongest(4, closed)
- strongest(4, open)
- strongest(5, closed)
- strongest(6, closed)

### tie(4)

Yes.

### tie(5)

No.

### tie(6)

No.

### tie(?D3)

- tie(4)

### reading(?E3, ?F3, ?G3)

- reading(4, closed, 1)
- reading(4, open, 1)
- reading(5, open, 1)
- reading(5, closed, 1)
- reading(5, closed, 3)
- reading(6, closed, 1)
- reading(6, closed, 3)

### reading(4, ?H3, ?I3)

- reading(4, closed, 1)
- reading(4, open, 1)

### md:ordered(1)

Yes.

### md:number(1)

Yes.

### md:max(\[1, 1\], ?J3)

- md:max(\[1, 1\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?K3)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?L3)

- md:srl\_compare(1, 1, "=")

### reading(5, ?H3, ?I3)

- reading(5, open, 1)
- reading(5, closed, 1)
- reading(5, closed, 3)

### md:max(\[1, 1, 3\], ?J3)

- md:max(\[1, 1, 3\], 3)

### md:compare(eq, 1, 3)

No.

### md:order(1, 3, ?M3)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?N3)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 3, 3)

Yes.

### reading(6, ?H3, ?I3)

- reading(6, closed, 1)
- reading(6, closed, 3)

### md:max(\[1, 3\], ?J3)

- md:max(\[1, 3\], 3)

### md:furthest(max, \[3\], 1, ?O3)

- md:furthest(max, \[3\], 1, 3)

### md:run(max, \[3\], ?P3, ?Q3)

No answers.

### md:further(max, 3, 1, ?R3)

- md:further(max, 3, 1, 3)

### md:apply(max, \[3, 1\], ?S3)

- md:apply(max, \[3, 1\], 3)

### md:calculate(max, \[3, 1\], ?T3)

- md:calculate(max, \[3, 1\], 3)

### md:furthest(max, "\[\]", 3, ?U3)

- md:furthest(max, "\[\]", 3, 3)

### md:furthest(max, \[1, 3\], 1, ?V3)

- md:furthest(max, \[1, 3\], 1, 3)

### md:run(max, \[1, 3\], ?W3, ?X3)

No answers.

### md:further(max, 1, 1, ?Y3)

- md:further(max, 1, 1, 1)

### md:apply(max, \[1, 1\], ?Z3)

- md:apply(max, \[1, 1\], 1)

### md:calculate(max, \[1, 1\], ?A4)

- md:calculate(max, \[1, 1\], 1)

### md:furthest(max, \[1\], 1, ?B4)

- md:furthest(max, \[1\], 1, 1)

### md:run(max, \[1\], ?C4, ?D4)

No answers.

### md:furthest(max, "\[\]", 1, ?E4)

- md:furthest(max, "\[\]", 1, 1)

### strongest(?F4, open)

- strongest(4, open)

### strongest(4, closed)

Yes.

### check 1 holds(?G4, ?H4)

- check 1 holds(4, 2)
- check 1 holds(4, 3)
- check 1 holds(4, 4)
- check 1 holds(5, 3)
- check 1 holds(5, 4)
- check 1 holds(5, 5)
- check 1 holds(6, 4)
- check 1 holds(6, 5)
- check 1 holds(6, 6)

### sees(4, ?I4)

- sees(4, 2)
- sees(4, 3)
- sees(4, 4)

### md:count(\[2, 3, 4\], ?J4)

- md:count(\[2, 3, 4\], 3)

### sees(5, ?I4)

- sees(5, 3)
- sees(5, 4)
- sees(5, 5)

### md:count(\[3, 4, 5\], ?J4)

- md:count(\[3, 4, 5\], 3)

### sees(6, ?I4)

- sees(6, 4)
- sees(6, 5)
- sees(6, 6)

### md:count(\[4, 5, 6\], ?J4)

- md:count(\[4, 5, 6\], 3)

### check 1 fails(?K4, ?L4)

No answers.

### check 1 holds(4, 2)

Yes.

### check 1 holds(4, 3)

Yes.

### check 1 holds(4, 4)

Yes.

### check 1 holds(5, 3)

Yes.

### check 1 holds(5, 4)

Yes.

### check 1 holds(5, 5)

Yes.

### check 1 holds(6, 4)

Yes.

### check 1 holds(6, 5)

Yes.

### check 1 holds(6, 6)

Yes.

### check 2 holds(?M4, ?N4)

- check 2 holds(4, not known yet)
- check 2 holds(5, closed)
- check 2 holds(6, closed)

### verdict(4, ?O4)

- verdict(4, not known yet)

### md:count(\[not known yet\], ?P4)

- md:count(\[not known yet\], 1)

### verdict(5, ?O4)

- verdict(5, closed)

### md:count(\[closed\], ?P4)

- md:count(\[closed\], 1)

### verdict(6, ?O4)

- verdict(6, closed)

### check 2 fails(?Q4, ?R4)

No answers.

### check 2 holds(4, not known yet)

Yes.

### check 2 holds(5, closed)

Yes.

### check 2 holds(6, closed)

Yes.

### check 3 holds(?S4, ?T4)

- check 3 holds(5, 5)
- check 3 holds(6, 6)

### entered(5, ?U4)

- entered(5, 5)

### md:count(\[5\], ?V4)

- md:count(\[5\], 1)

### dropped(5, ?W4)

- dropped(5, 2)

### md:count(\[2\], 1)

Yes.

### entered(6, ?U4)

- entered(6, 6)

### md:count(\[6\], ?V4)

- md:count(\[6\], 1)

### dropped(6, ?W4)

- dropped(6, 3)

### md:count(\[3\], 1)

Yes.

### check 3 fails(?X4, ?Y4)

No answers.

### check 3 holds(5, 5)

Yes.

### check 3 holds(6, 6)

Yes.

### verdict(4, not known yet)

Yes.

### verdict(5, closed)

Yes.

### verdict(6, closed)

Yes.

### conflict(5)

Yes.

### conflict(6)

No.

### entered(5, 5)

Yes.

### dropped(5, 2)

Yes.

### entered(6, 6)

Yes.

### dropped(6, 3)

Yes.

### md:furthest(max, \[3\], 1, 3)

Yes.

### md:furthest(max, "\[\]", 3, 3)

Yes.

### md:furthest(max, \[1, 3\], 1, 3)

Yes.

### md:furthest(max, \[1\], 1, 1)

Yes.

### md:furthest(max, "\[\]", 1, 1)

Yes.
