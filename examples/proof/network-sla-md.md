# Proof in Logic Markdown

## Answers

### latency(?path, ?milliseconds)

- latency(edge path, 47)

### complies(?path)

- complies(edge path)

## Check results

### complies(?path)

- [x] complies(edge path)

## Steps

### question 1(edge path, 47)

Clause 11, line 39:

?path = edge path, ?milliseconds = 47

- latency(edge path, 47)

### latency(edge path, 47)

Clause 9, line 24:

?path = edge path, ?jitter = 8, ?delay = ?A, ?link = ?B, `List0` = \[9, 12, 18\], `Total0` = 39, ?total = 47

- jitter(edge path, 8)
- every ?A for link(edge path, ?B), delay(?B, ?A), ?delay must be a number: \[9, 12, 18\]
- 39 = sum(\[9, 12, 18\])
- ?jitter must be a number
- 47 = 39 + 8

### 39 = sum(\[9, 12, 18\])

Clause 194:

`L` = \[9, 12, 18\], `N` = 39

- md:added(\[9, 12, 18\], 0, none, 39)

### question 2(edge path)

Clause 13, line 40:

?path = edge path

- complies(edge path)

### complies(edge path)

Clause 10, line 31:

?path = edge path, ?total = 47, ?most = 50

- latency(edge path, 47)
- limit(edge path, 50)
- ?total must be a number or a date
- ?most must be a number or a date
- 47 \< 50

### check 1 holds(edge path)

Clause 15, line 46:

?path = edge path, ?most = 50, ?jitter = 8, ?delay = ?C, ?link = ?D, `List0` = \[9, 12, 18\], `Total0` = 39

- complies(edge path)
- limit(edge path, 50)
- jitter(edge path, 8)
- every ?C for link(edge path, ?D), delay(?D, ?C), ?delay must be a number: \[9, 12, 18\]
- 39 = sum(\[9, 12, 18\])
- ?most must be a number
- ?jitter must be a number
- 50 - 8 - 39 \> 0

## Derived facts

### question 1(?E, ?F)

- question 1(edge path, 47)

### latency(?E, ?F)

- latency(edge path, 47)

### question 2(?E)

- question 2(edge path)

### complies(?E)

- complies(edge path)

### check 1 holds(?E)

- check 1 holds(edge path)

### check 1 fails(?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(edge path, 47)

### latency(?C, ?D)

- latency(edge path, 47)

### md:number(12)

Yes.

### md:number(18)

Yes.

### md:number(9)

Yes.

### md:sum(\[9, 12, 18\], ?E)

- md:sum(\[9, 12, 18\], 39)

### md:number(8)

Yes.

### md:is(?F, md:native(`add(39, 8)`, \[39, 8\]))

- md:is(47, md:native(`add(39, 8)`, \[39, 8\]))

### md:eval(md:native(`add(39, 8)`, \[39, 8\]), ?G)

- md:eval(md:native(`add(39, 8)`, \[39, 8\]), 47)

### md:all\_native(\[39, 8\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:added(\[9, 12, 18\], 0, none, ?H)

- md:added(\[9, 12, 18\], 0, none, 39)

### md:run(sum, \[9, 12, 18\], ?I, ?J)

No answers.

### md:exactly(0, 9, ?K)

- md:exactly(0, 9, 9)

### md:added(\[12, 18\], 9, none, ?L)

- md:added(\[12, 18\], 9, none, 39)

### md:run(sum, \[12, 18\], ?M, ?N)

No answers.

### md:exactly(9, 12, ?O)

- md:exactly(9, 12, 21)

### md:added(\[18\], 21, none, ?P)

- md:added(\[18\], 21, none, 39)

### md:run(sum, \[18\], ?Q, ?R)

No answers.

### md:exactly(21, 18, ?S)

- md:exactly(21, 18, 39)

### md:added("\[\]", 39, none, ?T)

- md:added("\[\]", 39, none, 39)

### question 2(?U)

- question 2(edge path)

### complies(?V)

- complies(edge path)

### md:ordered(47)

Yes.

### md:number(47)

Yes.

### md:ordered(50)

Yes.

### md:number(50)

Yes.

### md:compare(lt, 47, 50)

Yes.

### md:order(47, 50, ?W)

- md:order(47, 50, "\<")

### md:srl\_compare(47, 50, ?X)

- md:srl\_compare(47, 50, "\<")

### check 1 holds(?Y)

- check 1 holds(edge path)

### md:compare(gt, md:native(`sub(sub(50, 8), 39)`, \[50, 8, 39\]), 0)

Yes.

### md:eval(md:native(`sub(sub(50, 8), 39)`, \[50, 8, 39\]), ?Z)

- md:eval(md:native(`sub(sub(50, 8), 39)`, \[50, 8, 39\]), 3)

### md:all\_native(\[50, 8, 39\])

Yes.

### md:all\_native(\[39\])

Yes.

### md:order(3, 0, ?A1)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?B1)

- md:srl\_compare(3, 0, "\>")

### check 1 fails(?C1)

No answers.

### check 1 holds(edge path)

Yes.

### latency(edge path, 47)

Yes.

### complies(edge path)

Yes.

### md:added(\[9, 12, 18\], 0, none, 39)

Yes.

### md:added(\[12, 18\], 9, none, 39)

Yes.

### md:added(\[18\], 21, none, 39)

Yes.

### md:added("\[\]", 39, none, 39)

Yes.
