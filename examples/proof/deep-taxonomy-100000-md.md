# Proof in Logic Markdown

## Answers

### at\_top(?thing)

- at\_top(ind)

### needed(?n, ?far)

- needed(5, 32)
- needed(7, 128)
- needed(9, 512)
- needed(10, 1024)
- needed(15, 32768)
- needed(16, 65536)

## Check results

### at\_top(?thing)

- [x] at\_top(ind)

## Steps

### question 1(ind)

Clause 11, line 71:

?thing = ind

- at\_top(ind)

### at\_top(ind)

Clause 10, line 64:

?thing = ind, ?level = 100000

- climb(17, ind, 100000)
- top(100000)

### climb(17, ind, 100000)

Clause 8, line 47:

?n = 16, ?thing = ind, ?level = 34464, ?jump = 16, ?far = 65536, ?next = 17, ?higher = 100000

- climb(16, ind, 34464)
- needed(16, 65536)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- 17 \<= 17
- 16 = 16
- ?level must be a number
- ?far must be a number
- 100000 = 34464 + 65536

### climb(16, ind, 34464)

Clause 8, line 47:

?n = 15, ?thing = ind, ?level = 1696, ?jump = 15, ?far = 32768, ?next = 16, ?higher = 34464

- climb(15, ind, 1696)
- needed(15, 32768)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 17
- 15 = 15
- ?level must be a number
- ?far must be a number
- 34464 = 1696 + 32768

### climb(15, ind, 1696)

Clause 9, line 56:

?n = 14, ?thing = ind, ?level = 1696, ?jump = 14, ?next = 15

- climb(14, ind, 1696)
- not\_needed(14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 17
- 14 = 14

### climb(14, ind, 1696)

Clause 9, line 56:

?n = 13, ?thing = ind, ?level = 1696, ?jump = 13, ?next = 14

- climb(13, ind, 1696)
- not\_needed(13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 17
- 13 = 13

### climb(13, ind, 1696)

Clause 9, line 56:

?n = 12, ?thing = ind, ?level = 1696, ?jump = 12, ?next = 13

- climb(12, ind, 1696)
- not\_needed(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 17
- 12 = 12

### climb(12, ind, 1696)

Clause 9, line 56:

?n = 11, ?thing = ind, ?level = 1696, ?jump = 11, ?next = 12

- climb(11, ind, 1696)
- not\_needed(11)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 17
- 11 = 11

### climb(11, ind, 1696)

Clause 8, line 47:

?n = 10, ?thing = ind, ?level = 672, ?jump = 10, ?far = 1024, ?next = 11, ?higher = 1696

- climb(10, ind, 672)
- needed(10, 1024)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 17
- 10 = 10
- ?level must be a number
- ?far must be a number
- 1696 = 672 + 1024

### climb(10, ind, 672)

Clause 8, line 47:

?n = 9, ?thing = ind, ?level = 160, ?jump = 9, ?far = 512, ?next = 10, ?higher = 672

- climb(9, ind, 160)
- needed(9, 512)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 17
- 9 = 9
- ?level must be a number
- ?far must be a number
- 672 = 160 + 512

### climb(9, ind, 160)

Clause 9, line 56:

?n = 8, ?thing = ind, ?level = 160, ?jump = 8, ?next = 9

- climb(8, ind, 160)
- not\_needed(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 17
- 8 = 8

### climb(8, ind, 160)

Clause 8, line 47:

?n = 7, ?thing = ind, ?level = 32, ?jump = 7, ?far = 128, ?next = 8, ?higher = 160

- climb(7, ind, 32)
- needed(7, 128)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 17
- 7 = 7
- ?level must be a number
- ?far must be a number
- 160 = 32 + 128

### climb(7, ind, 32)

Clause 9, line 56:

?n = 6, ?thing = ind, ?level = 32, ?jump = 6, ?next = 7

- climb(6, ind, 32)
- not\_needed(6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 17
- 6 = 6

### climb(6, ind, 32)

Clause 8, line 47:

?n = 5, ?thing = ind, ?level = 0, ?jump = 5, ?far = 32, ?next = 6, ?higher = 32

- climb(5, ind, 0)
- needed(5, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 17
- 5 = 5
- ?level must be a number
- ?far must be a number
- 32 = 0 + 32

### climb(5, ind, 0)

Clause 9, line 56:

?n = 4, ?thing = ind, ?level = 0, ?jump = 4, ?next = 5

- climb(4, ind, 0)
- not\_needed(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 17
- 4 = 4

### climb(4, ind, 0)

Clause 9, line 56:

?n = 3, ?thing = ind, ?level = 0, ?jump = 3, ?next = 4

- climb(3, ind, 0)
- not\_needed(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 17
- 3 = 3

### climb(3, ind, 0)

Clause 9, line 56:

?n = 2, ?thing = ind, ?level = 0, ?jump = 2, ?next = 3

- climb(2, ind, 0)
- not\_needed(2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 17
- 2 = 2

### climb(2, ind, 0)

Clause 9, line 56:

?n = 1, ?thing = ind, ?level = 0, ?jump = 1, ?next = 2

- climb(1, ind, 0)
- not\_needed(1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 17
- 1 = 1

### climb(1, ind, 0)

Clause 9, line 56:

?n = 0, ?thing = ind, ?level = 0, ?jump = 0, ?next = 1

- climb(0, ind, 0)
- not\_needed(0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 17
- 0 = 0

### climb(0, ind, 0)

Clause 7, line 43:

?thing = ind

- start(ind)

### not\_needed(0)

Clause 6, line 36:

?n = 0, ?far = 1

- jump(0, 1)
- not needed(0, 1)

### jump(0, 1)

Clause 3, line 17:

?top = 100000

- top(100000)

### not\_needed(1)

Clause 6, line 36:

?n = 1, ?far = 2

- jump(1, 2)
- not needed(1, 2)

### jump(1, 2)

Clause 4, line 21:

?n = 0, ?near = 1, ?next = 1, ?far = 2

- jump(0, 1)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 16
- ?near must be a number
- 2 = 2 \* 1

### not\_needed(2)

Clause 6, line 36:

?n = 2, ?far = 4

- jump(2, 4)
- not needed(2, 4)

### jump(2, 4)

Clause 4, line 21:

?n = 1, ?near = 2, ?next = 2, ?far = 4

- jump(1, 2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 16
- ?near must be a number
- 4 = 2 \* 2

### not\_needed(3)

Clause 6, line 36:

?n = 3, ?far = 8

- jump(3, 8)
- not needed(3, 8)

### jump(3, 8)

Clause 4, line 21:

?n = 2, ?near = 4, ?next = 3, ?far = 8

- jump(2, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 16
- ?near must be a number
- 8 = 2 \* 4

### not\_needed(4)

Clause 6, line 36:

?n = 4, ?far = 16

- jump(4, 16)
- not needed(4, 16)

### jump(4, 16)

Clause 4, line 21:

?n = 3, ?near = 8, ?next = 4, ?far = 16

- jump(3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 16
- ?near must be a number
- 16 = 2 \* 8

### needed(5, 32)

Clause 5, line 30:

?n = 5, ?far = 32, ?top = 100000

- jump(5, 32)
- top(100000)
- ?top must be a number
- ?far must be a number
- mod(100000, 2 \* 32) \>= 32

### jump(5, 32)

Clause 4, line 21:

?n = 4, ?near = 16, ?next = 5, ?far = 32

- jump(4, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 16
- ?near must be a number
- 32 = 2 \* 16

### not\_needed(6)

Clause 6, line 36:

?n = 6, ?far = 64

- jump(6, 64)
- not needed(6, 64)

### jump(6, 64)

Clause 4, line 21:

?n = 5, ?near = 32, ?next = 6, ?far = 64

- jump(5, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 16
- ?near must be a number
- 64 = 2 \* 32

### needed(7, 128)

Clause 5, line 30:

?n = 7, ?far = 128, ?top = 100000

- jump(7, 128)
- top(100000)
- ?top must be a number
- ?far must be a number
- mod(100000, 2 \* 128) \>= 128

### jump(7, 128)

Clause 4, line 21:

?n = 6, ?near = 64, ?next = 7, ?far = 128

- jump(6, 64)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 16
- ?near must be a number
- 128 = 2 \* 64

### not\_needed(8)

Clause 6, line 36:

?n = 8, ?far = 256

- jump(8, 256)
- not needed(8, 256)

### jump(8, 256)

Clause 4, line 21:

?n = 7, ?near = 128, ?next = 8, ?far = 256

- jump(7, 128)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 16
- ?near must be a number
- 256 = 2 \* 128

### needed(9, 512)

Clause 5, line 30:

?n = 9, ?far = 512, ?top = 100000

- jump(9, 512)
- top(100000)
- ?top must be a number
- ?far must be a number
- mod(100000, 2 \* 512) \>= 512

### jump(9, 512)

Clause 4, line 21:

?n = 8, ?near = 256, ?next = 9, ?far = 512

- jump(8, 256)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 16
- ?near must be a number
- 512 = 2 \* 256

### needed(10, 1024)

Clause 5, line 30:

?n = 10, ?far = 1024, ?top = 100000

- jump(10, 1024)
- top(100000)
- ?top must be a number
- ?far must be a number
- mod(100000, 2 \* 1024) \>= 1024

### jump(10, 1024)

Clause 4, line 21:

?n = 9, ?near = 512, ?next = 10, ?far = 1024

- jump(9, 512)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 16
- ?near must be a number
- 1024 = 2 \* 512

### not\_needed(11)

Clause 6, line 36:

?n = 11, ?far = 2048

- jump(11, 2048)
- not needed(11, 2048)

### jump(11, 2048)

Clause 4, line 21:

?n = 10, ?near = 1024, ?next = 11, ?far = 2048

- jump(10, 1024)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 16
- ?near must be a number
- 2048 = 2 \* 1024

### not\_needed(12)

Clause 6, line 36:

?n = 12, ?far = 4096

- jump(12, 4096)
- not needed(12, 4096)

### jump(12, 4096)

Clause 4, line 21:

?n = 11, ?near = 2048, ?next = 12, ?far = 4096

- jump(11, 2048)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 16
- ?near must be a number
- 4096 = 2 \* 2048

### not\_needed(13)

Clause 6, line 36:

?n = 13, ?far = 8192

- jump(13, 8192)
- not needed(13, 8192)

### jump(13, 8192)

Clause 4, line 21:

?n = 12, ?near = 4096, ?next = 13, ?far = 8192

- jump(12, 4096)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 16
- ?near must be a number
- 8192 = 2 \* 4096

### not\_needed(14)

Clause 6, line 36:

?n = 14, ?far = 16384

- jump(14, 16384)
- not needed(14, 16384)

### jump(14, 16384)

Clause 4, line 21:

?n = 13, ?near = 8192, ?next = 14, ?far = 16384

- jump(13, 8192)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 16
- ?near must be a number
- 16384 = 2 \* 8192

### needed(15, 32768)

Clause 5, line 30:

?n = 15, ?far = 32768, ?top = 100000

- jump(15, 32768)
- top(100000)
- ?top must be a number
- ?far must be a number
- mod(100000, 2 \* 32768) \>= 32768

### jump(15, 32768)

Clause 4, line 21:

?n = 14, ?near = 16384, ?next = 15, ?far = 32768

- jump(14, 16384)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 16
- ?near must be a number
- 32768 = 2 \* 16384

### needed(16, 65536)

Clause 5, line 30:

?n = 16, ?far = 65536, ?top = 100000

- jump(16, 65536)
- top(100000)
- ?top must be a number
- ?far must be a number
- mod(100000, 2 \* 65536) \>= 65536

### jump(16, 65536)

Clause 4, line 21:

?n = 15, ?near = 32768, ?next = 16, ?far = 65536

- jump(15, 32768)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 16
- ?near must be a number
- 65536 = 2 \* 32768

### question 2(5, 32)

Clause 13, line 72:

?n = 5, ?far = 32

- needed(5, 32)

### question 2(7, 128)

Clause 13, line 72:

?n = 7, ?far = 128

- needed(7, 128)

### question 2(9, 512)

Clause 13, line 72:

?n = 9, ?far = 512

- needed(9, 512)

### question 2(10, 1024)

Clause 13, line 72:

?n = 10, ?far = 1024

- needed(10, 1024)

### question 2(15, 32768)

Clause 13, line 72:

?n = 15, ?far = 32768

- needed(15, 32768)

### question 2(16, 65536)

Clause 13, line 72:

?n = 16, ?far = 65536

- needed(16, 65536)

### check 1 holds(ind)

Clause 15, line 78:

?thing = ind, ?top = 100000, ?far = ?A, ?n = ?B, `List0` = \[32, 128, 512, 1024, 32768, 65536\], `Total0` = 100000

- at\_top(ind)
- top(100000)
- every ?A for needed(?B, ?A), ?far must be a number: \[32, 128, 512, 1024, 32768, 65536\]
- 100000 = sum(\[32, 128, 512, 1024, 32768, 65536\])
- ?top must be a number
- 100000 = 100000

### 100000 = sum(\[32, 128, 512, 1024, 32768, 65536\])

Clause 200:

`L` = \[32, 128, 512, 1024, 32768, 65536\], `N` = 100000

- md:added(\[32, 128, 512, 1024, 32768, 65536\], 0, none, 100000)

## Derived facts

### question 1(?C)

- question 1(ind)

### at\_top(?C)

- at\_top(ind)

### climb(?C, ?D, ?E)

- climb(0, ind, 0)
- climb(1, ind, 0)
- climb(2, ind, 0)
- climb(3, ind, 0)
- climb(4, ind, 0)
- climb(5, ind, 0)
- climb(6, ind, 32)
- climb(7, ind, 32)
- climb(8, ind, 160)
- climb(9, ind, 160)
- climb(10, ind, 672)
- climb(11, ind, 1696)
- climb(12, ind, 1696)
- climb(13, ind, 1696)
- climb(14, ind, 1696)
- climb(15, ind, 1696)
- climb(16, ind, 34464)
- climb(17, ind, 100000)

### needed(?C, ?D)

- needed(5, 32)
- needed(7, 128)
- needed(9, 512)
- needed(10, 1024)
- needed(15, 32768)
- needed(16, 65536)

### not\_needed(?C)

- not\_needed(0)
- not\_needed(1)
- not\_needed(2)
- not\_needed(3)
- not\_needed(4)
- not\_needed(6)
- not\_needed(8)
- not\_needed(11)
- not\_needed(12)
- not\_needed(13)
- not\_needed(14)

### jump(?C, ?D)

- jump(0, 1)
- jump(1, 2)
- jump(2, 4)
- jump(3, 8)
- jump(4, 16)
- jump(5, 32)
- jump(6, 64)
- jump(7, 128)
- jump(8, 256)
- jump(9, 512)
- jump(10, 1024)
- jump(11, 2048)
- jump(12, 4096)
- jump(13, 8192)
- jump(14, 16384)
- jump(15, 32768)
- jump(16, 65536)

### question 2(?C, ?D)

- question 2(5, 32)
- question 2(7, 128)
- question 2(9, 512)
- question 2(10, 1024)
- question 2(15, 32768)
- question 2(16, 65536)

### check 1 holds(?C)

- check 1 holds(ind)

### check 1 fails(?C)

No answers.

## Calls

### question 1(?A)

- question 1(ind)

### at\_top(?B)

- at\_top(ind)

### climb(17, ?C, ?D)

- climb(17, ind, 100000)

### climb(?E, ?F, ?G)

- climb(0, ind, 0)
- climb(1, ind, 0)
- climb(2, ind, 0)
- climb(3, ind, 0)
- climb(4, ind, 0)
- climb(5, ind, 0)
- climb(6, ind, 32)
- climb(7, ind, 32)
- climb(8, ind, 160)
- climb(9, ind, 160)
- climb(10, ind, 672)
- climb(11, ind, 1696)
- climb(12, ind, 1696)
- climb(13, ind, 1696)
- climb(14, ind, 1696)
- climb(15, ind, 1696)
- climb(16, ind, 34464)
- climb(17, ind, 100000)

### needed(?H, ?I)

- needed(5, 32)
- needed(7, 128)
- needed(9, 512)
- needed(10, 1024)
- needed(15, 32768)
- needed(16, 65536)

### md:number(0)

Yes.

### md:is(?J, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?K)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:compare(le, 1, 17)

Yes.

### md:order(1, 17, ?L)

- md:order(1, 17, "\<")

### md:srl\_compare(1, 17, ?M)

- md:srl\_compare(1, 17, "\<")

### md:number(1)

Yes.

### md:is(?J, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?N)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 17)

Yes.

### md:order(2, 17, ?O)

- md:order(2, 17, "\<")

### md:srl\_compare(2, 17, ?P)

- md:srl\_compare(2, 17, "\<")

### md:number(2)

Yes.

### md:is(?J, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?Q)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 17)

Yes.

### md:order(3, 17, ?R)

- md:order(3, 17, "\<")

### md:srl\_compare(3, 17, ?S)

- md:srl\_compare(3, 17, "\<")

### md:number(3)

Yes.

### md:is(?J, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?T)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 17)

Yes.

### md:order(4, 17, ?U)

- md:order(4, 17, "\<")

### md:srl\_compare(4, 17, ?V)

- md:srl\_compare(4, 17, "\<")

### md:number(4)

Yes.

### md:is(?J, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?W)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 17)

Yes.

### md:order(5, 17, ?X)

- md:order(5, 17, "\<")

### md:srl\_compare(5, 17, ?Y)

- md:srl\_compare(5, 17, "\<")

### md:number(5)

Yes.

### md:is(?J, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?Z)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 17)

Yes.

### md:order(6, 17, ?A1)

- md:order(6, 17, "\<")

### md:srl\_compare(6, 17, ?B1)

- md:srl\_compare(6, 17, "\<")

### md:number(32)

Yes.

### md:is(?C1, md:native(`add(0, 32)`, \[0, 32\]))

- md:is(32, md:native(`add(0, 32)`, \[0, 32\]))

### md:eval(md:native(`add(0, 32)`, \[0, 32\]), ?D1)

- md:eval(md:native(`add(0, 32)`, \[0, 32\]), 32)

### md:all\_native(\[0, 32\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(6)

Yes.

### md:is(?J, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?E1)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:all\_native(\[6\])

Yes.

### md:compare(le, 7, 17)

Yes.

### md:order(7, 17, ?F1)

- md:order(7, 17, "\<")

### md:srl\_compare(7, 17, ?G1)

- md:srl\_compare(7, 17, "\<")

### md:number(7)

Yes.

### md:is(?J, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?H1)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 17)

Yes.

### md:order(8, 17, ?I1)

- md:order(8, 17, "\<")

### md:srl\_compare(8, 17, ?J1)

- md:srl\_compare(8, 17, "\<")

### md:number(128)

Yes.

### md:is(?C1, md:native(`add(32, 128)`, \[32, 128\]))

- md:is(160, md:native(`add(32, 128)`, \[32, 128\]))

### md:eval(md:native(`add(32, 128)`, \[32, 128\]), ?K1)

- md:eval(md:native(`add(32, 128)`, \[32, 128\]), 160)

### md:all\_native(\[32, 128\])

Yes.

### md:number(8)

Yes.

### md:is(?J, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?L1)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 17)

Yes.

### md:order(9, 17, ?M1)

- md:order(9, 17, "\<")

### md:srl\_compare(9, 17, ?N1)

- md:srl\_compare(9, 17, "\<")

### md:number(9)

Yes.

### md:is(?J, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?O1)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 17)

Yes.

### md:order(10, 17, ?P1)

- md:order(10, 17, "\<")

### md:srl\_compare(10, 17, ?Q1)

- md:srl\_compare(10, 17, "\<")

### md:number(160)

Yes.

### md:number(512)

Yes.

### md:is(?C1, md:native(`add(160, 512)`, \[160, 512\]))

- md:is(672, md:native(`add(160, 512)`, \[160, 512\]))

### md:eval(md:native(`add(160, 512)`, \[160, 512\]), ?R1)

- md:eval(md:native(`add(160, 512)`, \[160, 512\]), 672)

### md:all\_native(\[160, 512\])

Yes.

### md:number(10)

Yes.

### md:is(?J, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?S1)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:all\_native(\[10\])

Yes.

### md:compare(le, 11, 17)

Yes.

### md:order(11, 17, ?T1)

- md:order(11, 17, "\<")

### md:srl\_compare(11, 17, ?U1)

- md:srl\_compare(11, 17, "\<")

### md:number(672)

Yes.

### md:number(1024)

Yes.

### md:is(?C1, md:native(`add(672, 1024)`, \[672, 1024\]))

- md:is(1696, md:native(`add(672, 1024)`, \[672, 1024\]))

### md:eval(md:native(`add(672, 1024)`, \[672, 1024\]), ?V1)

- md:eval(md:native(`add(672, 1024)`, \[672, 1024\]), 1696)

### md:all\_native(\[672, 1024\])

Yes.

### md:number(11)

Yes.

### md:is(?J, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?W1)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 17)

Yes.

### md:order(12, 17, ?X1)

- md:order(12, 17, "\<")

### md:srl\_compare(12, 17, ?Y1)

- md:srl\_compare(12, 17, "\<")

### md:number(12)

Yes.

### md:is(?J, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?Z1)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:all\_native(\[12\])

Yes.

### md:compare(le, 13, 17)

Yes.

### md:order(13, 17, ?A2)

- md:order(13, 17, "\<")

### md:srl\_compare(13, 17, ?B2)

- md:srl\_compare(13, 17, "\<")

### md:number(13)

Yes.

### md:is(?J, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?C2)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:all\_native(\[13\])

Yes.

### md:compare(le, 14, 17)

Yes.

### md:order(14, 17, ?D2)

- md:order(14, 17, "\<")

### md:srl\_compare(14, 17, ?E2)

- md:srl\_compare(14, 17, "\<")

### md:number(14)

Yes.

### md:is(?J, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?F2)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:all\_native(\[14\])

Yes.

### md:compare(le, 15, 17)

Yes.

### md:order(15, 17, ?G2)

- md:order(15, 17, "\<")

### md:srl\_compare(15, 17, ?H2)

- md:srl\_compare(15, 17, "\<")

### md:number(15)

Yes.

### md:is(?J, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?I2)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:all\_native(\[15\])

Yes.

### md:compare(le, 16, 17)

Yes.

### md:order(16, 17, ?J2)

- md:order(16, 17, "\<")

### md:srl\_compare(16, 17, ?K2)

- md:srl\_compare(16, 17, "\<")

### md:number(1696)

Yes.

### md:number(32768)

Yes.

### md:is(?C1, md:native(`add(1696, 32768)`, \[1696, 32768\]))

- md:is(34464, md:native(`add(1696, 32768)`, \[1696, 32768\]))

### md:eval(md:native(`add(1696, 32768)`, \[1696, 32768\]), ?L2)

- md:eval(md:native(`add(1696, 32768)`, \[1696, 32768\]), 34464)

### md:all\_native(\[1696, 32768\])

Yes.

### md:number(16)

Yes.

### md:is(?J, md:native(`add(16, 1)`, \[16\]))

- md:is(17, md:native(`add(16, 1)`, \[16\]))

### md:eval(md:native(`add(16, 1)`, \[16\]), ?M2)

- md:eval(md:native(`add(16, 1)`, \[16\]), 17)

### md:all\_native(\[16\])

Yes.

### md:compare(le, 17, 17)

Yes.

### md:order(17, 17, ?N2)

- md:order(17, 17, "=")

### md:srl\_compare(17, 17, ?O2)

- md:srl\_compare(17, 17, "=")

### md:number(34464)

Yes.

### md:number(65536)

Yes.

### md:is(?C1, md:native(`add(34464, 65536)`, \[34464, 65536\]))

- md:is(100000, md:native(`add(34464, 65536)`, \[34464, 65536\]))

### md:eval(md:native(`add(34464, 65536)`, \[34464, 65536\]), ?P2)

- md:eval(md:native(`add(34464, 65536)`, \[34464, 65536\]), 100000)

### md:all\_native(\[34464, 65536\])

Yes.

### md:number(17)

Yes.

### md:is(?J, md:native(`add(17, 1)`, \[17\]))

- md:is(18, md:native(`add(17, 1)`, \[17\]))

### md:eval(md:native(`add(17, 1)`, \[17\]), ?Q2)

- md:eval(md:native(`add(17, 1)`, \[17\]), 18)

### md:all\_native(\[17\])

Yes.

### md:compare(le, 18, 17)

No.

### md:order(18, 17, ?R2)

- md:order(18, 17, "\>")

### md:srl\_compare(18, 17, ?S2)

- md:srl\_compare(18, 17, "\>")

### not\_needed(?T2)

- not\_needed(0)
- not\_needed(1)
- not\_needed(2)
- not\_needed(3)
- not\_needed(4)
- not\_needed(6)
- not\_needed(8)
- not\_needed(11)
- not\_needed(12)
- not\_needed(13)
- not\_needed(14)

### jump(?U2, ?V2)

- jump(0, 1)
- jump(1, 2)
- jump(2, 4)
- jump(3, 8)
- jump(4, 16)
- jump(5, 32)
- jump(6, 64)
- jump(7, 128)
- jump(8, 256)
- jump(9, 512)
- jump(10, 1024)
- jump(11, 2048)
- jump(12, 4096)
- jump(13, 8192)
- jump(14, 16384)
- jump(15, 32768)
- jump(16, 65536)

### md:number(100000)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 1))`, \[100000, 1\]), 1)

No.

### md:eval(md:native(`mod(100000, mul(2, 1))`, \[100000, 1\]), ?W2)

- md:eval(md:native(`mod(100000, mul(2, 1))`, \[100000, 1\]), 0)

### md:all\_native(\[100000, 1\])

Yes.

### md:order(0, 1, ?X2)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?Y2)

- md:srl\_compare(0, 1, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 2))`, \[100000, 2\]), 2)

No.

### md:eval(md:native(`mod(100000, mul(2, 2))`, \[100000, 2\]), ?Z2)

- md:eval(md:native(`mod(100000, mul(2, 2))`, \[100000, 2\]), 0)

### md:all\_native(\[100000, 2\])

Yes.

### md:order(0, 2, ?A3)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?B3)

- md:srl\_compare(0, 2, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 4))`, \[100000, 4\]), 4)

No.

### md:eval(md:native(`mod(100000, mul(2, 4))`, \[100000, 4\]), ?C3)

- md:eval(md:native(`mod(100000, mul(2, 4))`, \[100000, 4\]), 0)

### md:all\_native(\[100000, 4\])

Yes.

### md:order(0, 4, ?D3)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?E3)

- md:srl\_compare(0, 4, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 8))`, \[100000, 8\]), 8)

No.

### md:eval(md:native(`mod(100000, mul(2, 8))`, \[100000, 8\]), ?F3)

- md:eval(md:native(`mod(100000, mul(2, 8))`, \[100000, 8\]), 0)

### md:all\_native(\[100000, 8\])

Yes.

### md:order(0, 8, ?G3)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?H3)

- md:srl\_compare(0, 8, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 16))`, \[100000, 16\]), 16)

No.

### md:eval(md:native(`mod(100000, mul(2, 16))`, \[100000, 16\]), ?I3)

- md:eval(md:native(`mod(100000, mul(2, 16))`, \[100000, 16\]), 0)

### md:all\_native(\[100000, 16\])

Yes.

### md:order(0, 16, ?J3)

- md:order(0, 16, "\<")

### md:srl\_compare(0, 16, ?K3)

- md:srl\_compare(0, 16, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 32))`, \[100000, 32\]), 32)

Yes.

### md:eval(md:native(`mod(100000, mul(2, 32))`, \[100000, 32\]), ?L3)

- md:eval(md:native(`mod(100000, mul(2, 32))`, \[100000, 32\]), 32)

### md:all\_native(\[100000, 32\])

Yes.

### md:order(32, 32, ?M3)

- md:order(32, 32, "=")

### md:srl\_compare(32, 32, ?N3)

- md:srl\_compare(32, 32, "=")

### md:number(64)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 64))`, \[100000, 64\]), 64)

No.

### md:eval(md:native(`mod(100000, mul(2, 64))`, \[100000, 64\]), ?O3)

- md:eval(md:native(`mod(100000, mul(2, 64))`, \[100000, 64\]), 32)

### md:all\_native(\[100000, 64\])

Yes.

### md:order(32, 64, ?P3)

- md:order(32, 64, "\<")

### md:srl\_compare(32, 64, ?Q3)

- md:srl\_compare(32, 64, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 128))`, \[100000, 128\]), 128)

Yes.

### md:eval(md:native(`mod(100000, mul(2, 128))`, \[100000, 128\]), ?R3)

- md:eval(md:native(`mod(100000, mul(2, 128))`, \[100000, 128\]), 160)

### md:all\_native(\[100000, 128\])

Yes.

### md:order(160, 128, ?S3)

- md:order(160, 128, "\>")

### md:srl\_compare(160, 128, ?T3)

- md:srl\_compare(160, 128, "\>")

### md:number(256)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 256))`, \[100000, 256\]), 256)

No.

### md:eval(md:native(`mod(100000, mul(2, 256))`, \[100000, 256\]), ?U3)

- md:eval(md:native(`mod(100000, mul(2, 256))`, \[100000, 256\]), 160)

### md:all\_native(\[100000, 256\])

Yes.

### md:order(160, 256, ?V3)

- md:order(160, 256, "\<")

### md:srl\_compare(160, 256, ?W3)

- md:srl\_compare(160, 256, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 512))`, \[100000, 512\]), 512)

Yes.

### md:eval(md:native(`mod(100000, mul(2, 512))`, \[100000, 512\]), ?X3)

- md:eval(md:native(`mod(100000, mul(2, 512))`, \[100000, 512\]), 672)

### md:all\_native(\[100000, 512\])

Yes.

### md:order(672, 512, ?Y3)

- md:order(672, 512, "\>")

### md:srl\_compare(672, 512, ?Z3)

- md:srl\_compare(672, 512, "\>")

### md:compare(ge, md:native(`mod(100000, mul(2, 1024))`, \[100000, 1024\]), 1024)

Yes.

### md:eval(md:native(`mod(100000, mul(2, 1024))`, \[100000, 1024\]), ?A4)

- md:eval(md:native(`mod(100000, mul(2, 1024))`, \[100000, 1024\]), 1696)

### md:all\_native(\[100000, 1024\])

Yes.

### md:order(1696, 1024, ?B4)

- md:order(1696, 1024, "\>")

### md:srl\_compare(1696, 1024, ?C4)

- md:srl\_compare(1696, 1024, "\>")

### md:number(2048)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 2048))`, \[100000, 2048\]), 2048)

No.

### md:eval(md:native(`mod(100000, mul(2, 2048))`, \[100000, 2048\]), ?D4)

- md:eval(md:native(`mod(100000, mul(2, 2048))`, \[100000, 2048\]), 1696)

### md:all\_native(\[100000, 2048\])

Yes.

### md:order(1696, 2048, ?E4)

- md:order(1696, 2048, "\<")

### md:srl\_compare(1696, 2048, ?F4)

- md:srl\_compare(1696, 2048, "\<")

### md:number(4096)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 4096))`, \[100000, 4096\]), 4096)

No.

### md:eval(md:native(`mod(100000, mul(2, 4096))`, \[100000, 4096\]), ?G4)

- md:eval(md:native(`mod(100000, mul(2, 4096))`, \[100000, 4096\]), 1696)

### md:all\_native(\[100000, 4096\])

Yes.

### md:order(1696, 4096, ?H4)

- md:order(1696, 4096, "\<")

### md:srl\_compare(1696, 4096, ?I4)

- md:srl\_compare(1696, 4096, "\<")

### md:number(8192)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 8192))`, \[100000, 8192\]), 8192)

No.

### md:eval(md:native(`mod(100000, mul(2, 8192))`, \[100000, 8192\]), ?J4)

- md:eval(md:native(`mod(100000, mul(2, 8192))`, \[100000, 8192\]), 1696)

### md:all\_native(\[100000, 8192\])

Yes.

### md:order(1696, 8192, ?K4)

- md:order(1696, 8192, "\<")

### md:srl\_compare(1696, 8192, ?L4)

- md:srl\_compare(1696, 8192, "\<")

### md:number(16384)

Yes.

### md:compare(ge, md:native(`mod(100000, mul(2, 16384))`, \[100000, 16384\]), 16384)

No.

### md:eval(md:native(`mod(100000, mul(2, 16384))`, \[100000, 16384\]), ?M4)

- md:eval(md:native(`mod(100000, mul(2, 16384))`, \[100000, 16384\]), 1696)

### md:all\_native(\[100000, 16384\])

Yes.

### md:order(1696, 16384, ?N4)

- md:order(1696, 16384, "\<")

### md:srl\_compare(1696, 16384, ?O4)

- md:srl\_compare(1696, 16384, "\<")

### md:compare(ge, md:native(`mod(100000, mul(2, 32768))`, \[100000, 32768\]), 32768)

Yes.

### md:eval(md:native(`mod(100000, mul(2, 32768))`, \[100000, 32768\]), ?P4)

- md:eval(md:native(`mod(100000, mul(2, 32768))`, \[100000, 32768\]), 34464)

### md:all\_native(\[100000, 32768\])

Yes.

### md:order(34464, 32768, ?Q4)

- md:order(34464, 32768, "\>")

### md:srl\_compare(34464, 32768, ?R4)

- md:srl\_compare(34464, 32768, "\>")

### md:compare(ge, md:native(`mod(100000, mul(2, 65536))`, \[100000, 65536\]), 65536)

Yes.

### md:eval(md:native(`mod(100000, mul(2, 65536))`, \[100000, 65536\]), ?S4)

- md:eval(md:native(`mod(100000, mul(2, 65536))`, \[100000, 65536\]), 100000)

### md:all\_native(\[100000, 65536\])

Yes.

### md:order(100000, 65536, ?T4)

- md:order(100000, 65536, "\>")

### md:srl\_compare(100000, 65536, ?U4)

- md:srl\_compare(100000, 65536, "\>")

### md:compare(le, 1, 16)

Yes.

### md:order(1, 16, ?V4)

- md:order(1, 16, "\<")

### md:srl\_compare(1, 16, ?W4)

- md:srl\_compare(1, 16, "\<")

### md:is(?X4, md:native(`mul(2, 1)`, \[1\]))

- md:is(2, md:native(`mul(2, 1)`, \[1\]))

### md:eval(md:native(`mul(2, 1)`, \[1\]), ?Y4)

- md:eval(md:native(`mul(2, 1)`, \[1\]), 2)

### md:compare(le, 2, 16)

Yes.

### md:order(2, 16, ?Z4)

- md:order(2, 16, "\<")

### md:srl\_compare(2, 16, ?A5)

- md:srl\_compare(2, 16, "\<")

### md:is(?X4, md:native(`mul(2, 2)`, \[2\]))

- md:is(4, md:native(`mul(2, 2)`, \[2\]))

### md:eval(md:native(`mul(2, 2)`, \[2\]), ?B5)

- md:eval(md:native(`mul(2, 2)`, \[2\]), 4)

### md:compare(le, 3, 16)

Yes.

### md:order(3, 16, ?C5)

- md:order(3, 16, "\<")

### md:srl\_compare(3, 16, ?D5)

- md:srl\_compare(3, 16, "\<")

### md:is(?X4, md:native(`mul(2, 4)`, \[4\]))

- md:is(8, md:native(`mul(2, 4)`, \[4\]))

### md:eval(md:native(`mul(2, 4)`, \[4\]), ?E5)

- md:eval(md:native(`mul(2, 4)`, \[4\]), 8)

### md:compare(le, 4, 16)

Yes.

### md:order(4, 16, ?F5)

- md:order(4, 16, "\<")

### md:srl\_compare(4, 16, ?G5)

- md:srl\_compare(4, 16, "\<")

### md:is(?X4, md:native(`mul(2, 8)`, \[8\]))

- md:is(16, md:native(`mul(2, 8)`, \[8\]))

### md:eval(md:native(`mul(2, 8)`, \[8\]), ?H5)

- md:eval(md:native(`mul(2, 8)`, \[8\]), 16)

### md:compare(le, 5, 16)

Yes.

### md:order(5, 16, ?I5)

- md:order(5, 16, "\<")

### md:srl\_compare(5, 16, ?J5)

- md:srl\_compare(5, 16, "\<")

### md:is(?X4, md:native(`mul(2, 16)`, \[16\]))

- md:is(32, md:native(`mul(2, 16)`, \[16\]))

### md:eval(md:native(`mul(2, 16)`, \[16\]), ?K5)

- md:eval(md:native(`mul(2, 16)`, \[16\]), 32)

### md:compare(le, 6, 16)

Yes.

### md:order(6, 16, ?L5)

- md:order(6, 16, "\<")

### md:srl\_compare(6, 16, ?M5)

- md:srl\_compare(6, 16, "\<")

### md:is(?X4, md:native(`mul(2, 32)`, \[32\]))

- md:is(64, md:native(`mul(2, 32)`, \[32\]))

### md:eval(md:native(`mul(2, 32)`, \[32\]), ?N5)

- md:eval(md:native(`mul(2, 32)`, \[32\]), 64)

### md:all\_native(\[32\])

Yes.

### md:compare(le, 7, 16)

Yes.

### md:order(7, 16, ?O5)

- md:order(7, 16, "\<")

### md:srl\_compare(7, 16, ?P5)

- md:srl\_compare(7, 16, "\<")

### md:is(?X4, md:native(`mul(2, 64)`, \[64\]))

- md:is(128, md:native(`mul(2, 64)`, \[64\]))

### md:eval(md:native(`mul(2, 64)`, \[64\]), ?Q5)

- md:eval(md:native(`mul(2, 64)`, \[64\]), 128)

### md:all\_native(\[64\])

Yes.

### md:compare(le, 8, 16)

Yes.

### md:order(8, 16, ?R5)

- md:order(8, 16, "\<")

### md:srl\_compare(8, 16, ?S5)

- md:srl\_compare(8, 16, "\<")

### md:is(?X4, md:native(`mul(2, 128)`, \[128\]))

- md:is(256, md:native(`mul(2, 128)`, \[128\]))

### md:eval(md:native(`mul(2, 128)`, \[128\]), ?T5)

- md:eval(md:native(`mul(2, 128)`, \[128\]), 256)

### md:all\_native(\[128\])

Yes.

### md:compare(le, 9, 16)

Yes.

### md:order(9, 16, ?U5)

- md:order(9, 16, "\<")

### md:srl\_compare(9, 16, ?V5)

- md:srl\_compare(9, 16, "\<")

### md:is(?X4, md:native(`mul(2, 256)`, \[256\]))

- md:is(512, md:native(`mul(2, 256)`, \[256\]))

### md:eval(md:native(`mul(2, 256)`, \[256\]), ?W5)

- md:eval(md:native(`mul(2, 256)`, \[256\]), 512)

### md:all\_native(\[256\])

Yes.

### md:compare(le, 10, 16)

Yes.

### md:order(10, 16, ?X5)

- md:order(10, 16, "\<")

### md:srl\_compare(10, 16, ?Y5)

- md:srl\_compare(10, 16, "\<")

### md:is(?X4, md:native(`mul(2, 512)`, \[512\]))

- md:is(1024, md:native(`mul(2, 512)`, \[512\]))

### md:eval(md:native(`mul(2, 512)`, \[512\]), ?Z5)

- md:eval(md:native(`mul(2, 512)`, \[512\]), 1024)

### md:all\_native(\[512\])

Yes.

### md:compare(le, 11, 16)

Yes.

### md:order(11, 16, ?A6)

- md:order(11, 16, "\<")

### md:srl\_compare(11, 16, ?B6)

- md:srl\_compare(11, 16, "\<")

### md:is(?X4, md:native(`mul(2, 1024)`, \[1024\]))

- md:is(2048, md:native(`mul(2, 1024)`, \[1024\]))

### md:eval(md:native(`mul(2, 1024)`, \[1024\]), ?C6)

- md:eval(md:native(`mul(2, 1024)`, \[1024\]), 2048)

### md:all\_native(\[1024\])

Yes.

### md:compare(le, 12, 16)

Yes.

### md:order(12, 16, ?D6)

- md:order(12, 16, "\<")

### md:srl\_compare(12, 16, ?E6)

- md:srl\_compare(12, 16, "\<")

### md:is(?X4, md:native(`mul(2, 2048)`, \[2048\]))

- md:is(4096, md:native(`mul(2, 2048)`, \[2048\]))

### md:eval(md:native(`mul(2, 2048)`, \[2048\]), ?F6)

- md:eval(md:native(`mul(2, 2048)`, \[2048\]), 4096)

### md:all\_native(\[2048\])

Yes.

### md:compare(le, 13, 16)

Yes.

### md:order(13, 16, ?G6)

- md:order(13, 16, "\<")

### md:srl\_compare(13, 16, ?H6)

- md:srl\_compare(13, 16, "\<")

### md:is(?X4, md:native(`mul(2, 4096)`, \[4096\]))

- md:is(8192, md:native(`mul(2, 4096)`, \[4096\]))

### md:eval(md:native(`mul(2, 4096)`, \[4096\]), ?I6)

- md:eval(md:native(`mul(2, 4096)`, \[4096\]), 8192)

### md:all\_native(\[4096\])

Yes.

### md:compare(le, 14, 16)

Yes.

### md:order(14, 16, ?J6)

- md:order(14, 16, "\<")

### md:srl\_compare(14, 16, ?K6)

- md:srl\_compare(14, 16, "\<")

### md:is(?X4, md:native(`mul(2, 8192)`, \[8192\]))

- md:is(16384, md:native(`mul(2, 8192)`, \[8192\]))

### md:eval(md:native(`mul(2, 8192)`, \[8192\]), ?L6)

- md:eval(md:native(`mul(2, 8192)`, \[8192\]), 16384)

### md:all\_native(\[8192\])

Yes.

### md:compare(le, 15, 16)

Yes.

### md:order(15, 16, ?M6)

- md:order(15, 16, "\<")

### md:srl\_compare(15, 16, ?N6)

- md:srl\_compare(15, 16, "\<")

### md:is(?X4, md:native(`mul(2, 16384)`, \[16384\]))

- md:is(32768, md:native(`mul(2, 16384)`, \[16384\]))

### md:eval(md:native(`mul(2, 16384)`, \[16384\]), ?O6)

- md:eval(md:native(`mul(2, 16384)`, \[16384\]), 32768)

### md:all\_native(\[16384\])

Yes.

### md:compare(le, 16, 16)

Yes.

### md:order(16, 16, ?P6)

- md:order(16, 16, "=")

### md:srl\_compare(16, 16, ?Q6)

- md:srl\_compare(16, 16, "=")

### md:is(?X4, md:native(`mul(2, 32768)`, \[32768\]))

- md:is(65536, md:native(`mul(2, 32768)`, \[32768\]))

### md:eval(md:native(`mul(2, 32768)`, \[32768\]), ?R6)

- md:eval(md:native(`mul(2, 32768)`, \[32768\]), 65536)

### md:all\_native(\[32768\])

Yes.

### md:compare(le, 17, 16)

No.

### md:order(17, 16, ?S6)

- md:order(17, 16, "\>")

### md:srl\_compare(17, 16, ?T6)

- md:srl\_compare(17, 16, "\>")

### needed(0, 1)

No.

### needed(1, 2)

No.

### needed(2, 4)

No.

### needed(3, 8)

No.

### needed(4, 16)

No.

### needed(5, 32)

Yes.

### needed(6, 64)

No.

### needed(7, 128)

Yes.

### needed(8, 256)

No.

### needed(9, 512)

Yes.

### needed(10, 1024)

Yes.

### needed(11, 2048)

No.

### needed(12, 4096)

No.

### needed(13, 8192)

No.

### needed(14, 16384)

No.

### needed(15, 32768)

Yes.

### needed(16, 65536)

Yes.

### question 2(?U6, ?V6)

- question 2(5, 32)
- question 2(7, 128)
- question 2(9, 512)
- question 2(10, 1024)
- question 2(15, 32768)
- question 2(16, 65536)

### check 1 holds(?W6)

- check 1 holds(ind)

### md:sum(\[32, 128, 512, 1024, 32768, 65536\], ?X6)

- md:sum(\[32, 128, 512, 1024, 32768, 65536\], 100000)

### md:compare(eq, 100000, 100000)

Yes.

### md:order(100000, 100000, ?Y6)

- md:order(100000, 100000, "=")

### md:srl\_compare(100000, 100000, ?Z6)

- md:srl\_compare(100000, 100000, "=")

### md:added(\[32, 128, 512, 1024, 32768, 65536\], 0, none, ?A7)

- md:added(\[32, 128, 512, 1024, 32768, 65536\], 0, none, 100000)

### md:run(sum, \[32, 128, 512, 1024, 32768, 65536\], ?B7, ?C7)

No answers.

### md:exactly(0, 32, ?D7)

- md:exactly(0, 32, 32)

### md:added(\[128, 512, 1024, 32768, 65536\], 32, none, ?E7)

- md:added(\[128, 512, 1024, 32768, 65536\], 32, none, 100000)

### md:run(sum, \[128, 512, 1024, 32768, 65536\], ?F7, ?G7)

No answers.

### md:exactly(32, 128, ?H7)

- md:exactly(32, 128, 160)

### md:added(\[512, 1024, 32768, 65536\], 160, none, ?I7)

- md:added(\[512, 1024, 32768, 65536\], 160, none, 100000)

### md:run(sum, \[512, 1024, 32768, 65536\], ?J7, ?K7)

No answers.

### md:exactly(160, 512, ?L7)

- md:exactly(160, 512, 672)

### md:added(\[1024, 32768, 65536\], 672, none, ?M7)

- md:added(\[1024, 32768, 65536\], 672, none, 100000)

### md:run(sum, \[1024, 32768, 65536\], ?N7, ?O7)

No answers.

### md:exactly(672, 1024, ?P7)

- md:exactly(672, 1024, 1696)

### md:added(\[32768, 65536\], 1696, none, ?Q7)

- md:added(\[32768, 65536\], 1696, none, 100000)

### md:run(sum, \[32768, 65536\], ?R7, ?S7)

No answers.

### md:exactly(1696, 32768, ?T7)

- md:exactly(1696, 32768, 34464)

### md:added(\[65536\], 34464, none, ?U7)

- md:added(\[65536\], 34464, none, 100000)

### md:run(sum, \[65536\], ?V7, ?W7)

No answers.

### md:exactly(34464, 65536, ?X7)

- md:exactly(34464, 65536, 100000)

### md:added("\[\]", 100000, none, ?Y7)

- md:added("\[\]", 100000, none, 100000)

### check 1 fails(?Z7)

No answers.

### check 1 holds(ind)

Yes.

### at\_top(ind)

Yes.

### climb(6, ind, 32)

Yes.

### md:added(\[32, 128, 512, 1024, 32768, 65536\], 0, none, 100000)

Yes.

### md:added(\[128, 512, 1024, 32768, 65536\], 32, none, 100000)

Yes.

### md:added(\[512, 1024, 32768, 65536\], 160, none, 100000)

Yes.

### md:added(\[1024, 32768, 65536\], 672, none, 100000)

Yes.

### md:added(\[32768, 65536\], 1696, none, 100000)

Yes.

### md:added(\[65536\], 34464, none, 100000)

Yes.

### md:added("\[\]", 100000, none, 100000)

Yes.
