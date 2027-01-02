# Proof in Logic Markdown

## Answers

### fit(?name, ?slope, ?start, ?r2)

- fit(demo, 0.8, 1.5, 0.64)
- fit(declining, -2, 3, 1)

### rejected(?name, ?reason)

- rejected(single, too few points)
- rejected(vertical, all above each other)
- rejected(constant, all at the same height)

## Check results

### fit(?name, ?slope, ?start, ?r2)

- [x] fit(demo, 0.8, 1.5, 0.64)
- [x] fit(declining, -2, 3, 1)

### rejected(?name, ?reason)

- [x] rejected(single, too few points)
- [x] rejected(vertical, all above each other)
- [x] rejected(constant, all at the same height)

## Steps

### question 1(demo, 0.8, 1.5, 0.64)

Clause 25, line 109:

?name = demo, ?slope = 0.8, ?start = 1.5, ?r2 = 0.64

- fit(demo, 0.8, 1.5, 0.64)

### fit(demo, 0.8, 1.5, 0.64)

Clause 17, line 59:

?name = demo, ?wide = 5, ?high = 5, ?both = 4, ?n = 4, ?x = 2.5, ?y = 3.5, ?slope = 0.8, ?start = 1.5, ?r2 = 0.64

- spread(demo, 5, 5, 4)
- middle(demo, 4, 2.5, 3.5)
- ?wide must be a number or a date
- 5 \> 0
- ?high must be a number or a date
- 5 \> 0
- ?both must be a number
- ?wide must be a number
- 0.8 = 4 / 5
- ?y must be a number
- ?x must be a number
- 1.5 = 3.5 - 0.8 \* 2.5
- ?high must be a number
- 0.64 = 4 \* 4 / (5 \* 5)

### spread(demo, 5, 5, 4)

Clause 16, line 50:

?name = demo, `Value0` = ?A, ?a = ?B, ?b = ?C, ?dx = ?D, ?dy = ?E, `List0` = \[0.25, 0.25, 2.25, 2.25\], ?wide = 5, `Value1` = ?F, ?a_1 = ?G, ?b_1 = ?H, ?dx_1 = ?I, ?dy_1 = ?J, `List1` = \[0.25, 0.25, 2.25, 2.25\], ?high = 5, `Value2` = ?K, ?a_2 = ?L, ?b_2 = ?M, ?dx_2 = ?N, ?dy_2 = ?O, `List2` = \[0.25, 0.75, 0.75, 2.25\], ?both = 4

- set(demo)
- every ?A for away(demo, ?B, ?C, ?D, ?E), ?dx must be a number, ?A = ?D \* ?D: \[0.25, 0.25, 2.25, 2.25\]
- 5 = sum(\[0.25, 0.25, 2.25, 2.25\])
- every ?F for away(demo, ?G, ?H, ?I, ?J), ?dy must be a number, ?F = ?J \* ?J: \[0.25, 0.25, 2.25, 2.25\]
- 5 = sum(\[0.25, 0.25, 2.25, 2.25\])
- every ?K for away(demo, ?L, ?M, ?N, ?O), ?dx must be a number, ?dy must be a number, ?K = ?N \* ?O: \[0.25, 0.75, 0.75, 2.25\]
- 4 = sum(\[0.25, 0.75, 0.75, 2.25\])

### set(demo)

Clause 13, line 28:

?name = demo, ?x = 1, ?y = 2

- point(demo, 1, 2)

### 5 = sum(\[0.25, 0.25, 2.25, 2.25\])

Clause 218:

`L` = \[0.25, 0.25, 2.25, 2.25\], `N` = 5

- md:added(\[0.25, 0.25, 2.25, 2.25\], 0, none, 5)

### 4 = sum(\[0.25, 0.75, 0.75, 2.25\])

Clause 218:

`L` = \[0.25, 0.75, 0.75, 2.25\], `N` = 4

- md:added(\[0.25, 0.75, 0.75, 2.25\], 0, none, 4)

### middle(demo, 4, 2.5, 3.5)

Clause 14, line 34:

?name = demo, ?a = ?P, ?b = ?Q, `List0` = \[\[1, 2\], \[2, 3\], \[3, 5\], \[4, 4\]\], ?n = 4, ?a_1 = ?R, ?b_1 = ?S, `List1` = \[1, 2, 3, 4\], `Total1` = 10, ?x = 2.5, ?b_2 = ?T, ?a_2 = ?U, `List2` = \[2, 3, 4, 5\], `Total2` = 14, ?y = 3.5

- set(demo)
- every \[?P, ?Q\] for point(demo, ?P, ?Q): \[\[1, 2\], \[2, 3\], \[3, 5\], \[4, 4\]\]
- 4 = count(\[\[1, 2\], \[2, 3\], \[3, 5\], \[4, 4\]\])
- every ?R for point(demo, ?R, ?S), ?a must be a number: \[1, 2, 3, 4\]
- 10 = sum(\[1, 2, 3, 4\])
- 2.5 = 10 / 4
- every ?T for point(demo, ?U, ?T), ?b must be a number: \[2, 3, 4, 5\]
- 14 = sum(\[2, 3, 4, 5\])
- 3.5 = 14 / 4

### 10 = sum(\[1, 2, 3, 4\])

Clause 218:

`L` = \[1, 2, 3, 4\], `N` = 10

- md:added(\[1, 2, 3, 4\], 0, none, 10)

### 14 = sum(\[2, 3, 4, 5\])

Clause 218:

`L` = \[2, 3, 4, 5\], `N` = 14

- md:added(\[2, 3, 4, 5\], 0, none, 14)

### question 1(declining, -2, 3, 1)

Clause 25, line 109:

?name = declining, ?slope = -2, ?start = 3, ?r2 = 1

- fit(declining, -2, 3, 1)

### fit(declining, -2, 3, 1)

Clause 17, line 59:

?name = declining, ?wide = 2, ?high = 8, ?both = -4, ?n = 3, ?x = 1, ?y = 1, ?slope = -2, ?start = 3, ?r2 = 1

- spread(declining, 2, 8, -4)
- middle(declining, 3, 1, 1)
- ?wide must be a number or a date
- 2 \> 0
- ?high must be a number or a date
- 8 \> 0
- ?both must be a number
- ?wide must be a number
- -2 = -4 / 2
- ?y must be a number
- ?x must be a number
- 3 = 1 - -2 \* 1
- ?high must be a number
- 1 = -4 \* -4 / (2 \* 8)

### spread(declining, 2, 8, -4)

Clause 16, line 50:

?name = declining, `Value0` = ?A, ?a = ?B, ?b = ?C, ?dx = ?D, ?dy = ?E, `List0` = \[0, 1, 1\], ?wide = 2, `Value1` = ?F, ?a_1 = ?G, ?b_1 = ?H, ?dx_1 = ?I, ?dy_1 = ?J, `List1` = \[0, 4, 4\], ?high = 8, `Value2` = ?K, ?a_2 = ?L, ?b_2 = ?M, ?dx_2 = ?N, ?dy_2 = ?O, `List2` = \[-2, -2, 0\], ?both = -4

- set(declining)
- every ?A for away(declining, ?B, ?C, ?D, ?E), ?dx must be a number, ?A = ?D \* ?D: \[0, 1, 1\]
- 2 = sum(\[0, 1, 1\])
- every ?F for away(declining, ?G, ?H, ?I, ?J), ?dy must be a number, ?F = ?J \* ?J: \[0, 4, 4\]
- 8 = sum(\[0, 4, 4\])
- every ?K for away(declining, ?L, ?M, ?N, ?O), ?dx must be a number, ?dy must be a number, ?K = ?N \* ?O: \[-2, -2, 0\]
- -4 = sum(\[-2, -2, 0\])

### set(declining)

Clause 13, line 28:

?name = declining, ?x = 0, ?y = 3

- point(declining, 0, 3)

### 2 = sum(\[0, 1, 1\])

Clause 218:

`L` = \[0, 1, 1\], `N` = 2

- md:added(\[0, 1, 1\], 0, none, 2)

### 8 = sum(\[0, 4, 4\])

Clause 218:

`L` = \[0, 4, 4\], `N` = 8

- md:added(\[0, 4, 4\], 0, none, 8)

### -4 = sum(\[-2, -2, 0\])

Clause 218:

`L` = \[-2, -2, 0\], `N` = -4

- md:added(\[-2, -2, 0\], 0, none, -4)

### middle(declining, 3, 1, 1)

Clause 14, line 34:

?name = declining, ?a = ?P, ?b = ?Q, `List0` = \[\[0, 3\], \[1, 1\], \[2, -1\]\], ?n = 3, ?a_1 = ?R, ?b_1 = ?S, `List1` = \[0, 1, 2\], `Total1` = 3, ?x = 1, ?b_2 = ?T, ?a_2 = ?U, `List2` = \[-1, 1, 3\], `Total2` = 3, ?y = 1

- set(declining)
- every \[?P, ?Q\] for point(declining, ?P, ?Q): \[\[0, 3\], \[1, 1\], \[2, -1\]\]
- 3 = count(\[\[0, 3\], \[1, 1\], \[2, -1\]\])
- every ?R for point(declining, ?R, ?S), ?a must be a number: \[0, 1, 2\]
- 3 = sum(\[0, 1, 2\])
- 1 = 3 / 3
- every ?T for point(declining, ?U, ?T), ?b must be a number: \[-1, 1, 3\]
- 3 = sum(\[-1, 1, 3\])
- 1 = 3 / 3

### 3 = sum(\[0, 1, 2\])

Clause 218:

`L` = \[0, 1, 2\], `N` = 3

- md:added(\[0, 1, 2\], 0, none, 3)

### 3 = sum(\[-1, 1, 3\])

Clause 218:

`L` = \[-1, 1, 3\], `N` = 3

- md:added(\[-1, 1, 3\], 0, none, 3)

### spread(vertical, 0, 0.5, 0)

Clause 16, line 50:

?name = vertical, `Value0` = ?A, ?a = ?B, ?b = ?C, ?dx = ?D, ?dy = ?E, `List0` = \[0, 0\], ?wide = 0, `Value1` = ?F, ?a_1 = ?G, ?b_1 = ?H, ?dx_1 = ?I, ?dy_1 = ?J, `List1` = \[0.25, 0.25\], ?high = 0.5, `Value2` = ?K, ?a_2 = ?L, ?b_2 = ?M, ?dx_2 = ?N, ?dy_2 = ?O, `List2` = \[0, 0\], ?both = 0

- set(vertical)
- every ?A for away(vertical, ?B, ?C, ?D, ?E), ?dx must be a number, ?A = ?D \* ?D: \[0, 0\]
- 0 = sum(\[0, 0\])
- every ?F for away(vertical, ?G, ?H, ?I, ?J), ?dy must be a number, ?F = ?J \* ?J: \[0.25, 0.25\]
- 0.5 = sum(\[0.25, 0.25\])
- every ?K for away(vertical, ?L, ?M, ?N, ?O), ?dx must be a number, ?dy must be a number, ?K = ?N \* ?O: \[0, 0\]
- 0 = sum(\[0, 0\])

### set(vertical)

Clause 13, line 28:

?name = vertical, ?x = 1, ?y = 2

- point(vertical, 1, 2)

### 0 = sum(\[0, 0\])

Clause 218:

`L` = \[0, 0\], `N` = 0

- md:added(\[0, 0\], 0, none, 0)

### 0.5 = sum(\[0.25, 0.25\])

Clause 218:

`L` = \[0.25, 0.25\], `N` = 0.5

- md:added(\[0.25, 0.25\], 0, none, 0.5)

### spread(constant, 0.5, 0, 0)

Clause 16, line 50:

?name = constant, `Value0` = ?A, ?a = ?B, ?b = ?C, ?dx = ?D, ?dy = ?E, `List0` = \[0.25, 0.25\], ?wide = 0.5, `Value1` = ?F, ?a_1 = ?G, ?b_1 = ?H, ?dx_1 = ?I, ?dy_1 = ?J, `List1` = \[0, 0\], ?high = 0, `Value2` = ?K, ?a_2 = ?L, ?b_2 = ?M, ?dx_2 = ?N, ?dy_2 = ?O, `List2` = \[0, 0\], ?both = 0

- set(constant)
- every ?A for away(constant, ?B, ?C, ?D, ?E), ?dx must be a number, ?A = ?D \* ?D: \[0.25, 0.25\]
- 0.5 = sum(\[0.25, 0.25\])
- every ?F for away(constant, ?G, ?H, ?I, ?J), ?dy must be a number, ?F = ?J \* ?J: \[0, 0\]
- 0 = sum(\[0, 0\])
- every ?K for away(constant, ?L, ?M, ?N, ?O), ?dx must be a number, ?dy must be a number, ?K = ?N \* ?O: \[0, 0\]
- 0 = sum(\[0, 0\])

### set(constant)

Clause 13, line 28:

?name = constant, ?x = 0, ?y = 2

- point(constant, 0, 2)

### spread(single, 0, 0, 0)

Clause 16, line 50:

?name = single, `Value0` = ?A, ?a = ?B, ?b = ?C, ?dx = ?D, ?dy = ?E, `List0` = \[0\], ?wide = 0, `Value1` = ?F, ?a_1 = ?G, ?b_1 = ?H, ?dx_1 = ?I, ?dy_1 = ?J, `List1` = \[0\], ?high = 0, `Value2` = ?K, ?a_2 = ?L, ?b_2 = ?M, ?dx_2 = ?N, ?dy_2 = ?O, `List2` = \[0\], ?both = 0

- set(single)
- every ?A for away(single, ?B, ?C, ?D, ?E), ?dx must be a number, ?A = ?D \* ?D: \[0\]
- 0 = sum(\[0\])
- every ?F for away(single, ?G, ?H, ?I, ?J), ?dy must be a number, ?F = ?J \* ?J: \[0\]
- 0 = sum(\[0\])
- every ?K for away(single, ?L, ?M, ?N, ?O), ?dx must be a number, ?dy must be a number, ?K = ?N \* ?O: \[0\]
- 0 = sum(\[0\])

### set(single)

Clause 13, line 28:

?name = single, ?x = 1, ?y = 2

- point(single, 1, 2)

### 0 = sum(\[0\])

Clause 218:

`L` = \[0\], `N` = 0

- md:added(\[0\], 0, none, 0)

### middle(vertical, 2, 1, 2.5)

Clause 14, line 34:

?name = vertical, ?a = ?P, ?b = ?Q, `List0` = \[\[1, 2\], \[1, 3\]\], ?n = 2, ?a_1 = ?R, ?b_1 = ?S, `List1` = \[1, 1\], `Total1` = 2, ?x = 1, ?b_2 = ?T, ?a_2 = ?U, `List2` = \[2, 3\], `Total2` = 5, ?y = 2.5

- set(vertical)
- every \[?P, ?Q\] for point(vertical, ?P, ?Q): \[\[1, 2\], \[1, 3\]\]
- 2 = count(\[\[1, 2\], \[1, 3\]\])
- every ?R for point(vertical, ?R, ?S), ?a must be a number: \[1, 1\]
- 2 = sum(\[1, 1\])
- 1 = 2 / 2
- every ?T for point(vertical, ?U, ?T), ?b must be a number: \[2, 3\]
- 5 = sum(\[2, 3\])
- 2.5 = 5 / 2

### 2 = sum(\[1, 1\])

Clause 218:

`L` = \[1, 1\], `N` = 2

- md:added(\[1, 1\], 0, none, 2)

### 5 = sum(\[2, 3\])

Clause 218:

`L` = \[2, 3\], `N` = 5

- md:added(\[2, 3\], 0, none, 5)

### middle(constant, 2, 0.5, 2)

Clause 14, line 34:

?name = constant, ?a = ?P, ?b = ?Q, `List0` = \[\[0, 2\], \[1, 2\]\], ?n = 2, ?a_1 = ?R, ?b_1 = ?S, `List1` = \[0, 1\], `Total1` = 1, ?x = 0.5, ?b_2 = ?T, ?a_2 = ?U, `List2` = \[2, 2\], `Total2` = 4, ?y = 2

- set(constant)
- every \[?P, ?Q\] for point(constant, ?P, ?Q): \[\[0, 2\], \[1, 2\]\]
- 2 = count(\[\[0, 2\], \[1, 2\]\])
- every ?R for point(constant, ?R, ?S), ?a must be a number: \[0, 1\]
- 1 = sum(\[0, 1\])
- 0.5 = 1 / 2
- every ?T for point(constant, ?U, ?T), ?b must be a number: \[2, 2\]
- 4 = sum(\[2, 2\])
- 2 = 4 / 2

### 1 = sum(\[0, 1\])

Clause 218:

`L` = \[0, 1\], `N` = 1

- md:added(\[0, 1\], 0, none, 1)

### 4 = sum(\[2, 2\])

Clause 218:

`L` = \[2, 2\], `N` = 4

- md:added(\[2, 2\], 0, none, 4)

### middle(single, 1, 1, 2)

Clause 14, line 34:

?name = single, ?a = ?P, ?b = ?Q, `List0` = \[\[1, 2\]\], ?n = 1, ?a_1 = ?R, ?b_1 = ?S, `List1` = \[1\], `Total1` = 1, ?x = 1, ?b_2 = ?T, ?a_2 = ?U, `List2` = \[2\], `Total2` = 2, ?y = 2

- set(single)
- every \[?P, ?Q\] for point(single, ?P, ?Q): \[\[1, 2\]\]
- 1 = count(\[\[1, 2\]\])
- every ?R for point(single, ?R, ?S), ?a must be a number: \[1\]
- 1 = sum(\[1\])
- 1 = 1 / 1
- every ?T for point(single, ?U, ?T), ?b must be a number: \[2\]
- 2 = sum(\[2\])
- 2 = 2 / 1

### 1 = sum(\[1\])

Clause 218:

`L` = \[1\], `N` = 1

- md:added(\[1\], 0, none, 1)

### 2 = sum(\[2\])

Clause 218:

`L` = \[2\], `N` = 2

- md:added(\[2\], 0, none, 2)

### away(demo, 1, 2, -1.5, -1.5)

Clause 15, line 43:

?name = demo, ?a = 1, ?b = 2, ?n = 4, ?x = 2.5, ?y = 3.5, ?dx = -1.5, ?dy = -1.5

- point(demo, 1, 2)
- middle(demo, 4, 2.5, 3.5)
- ?a must be a number
- ?x must be a number
- -1.5 = 1 - 2.5
- ?b must be a number
- ?y must be a number
- -1.5 = 2 - 3.5

### away(demo, 2, 3, -0.5, -0.5)

Clause 15, line 43:

?name = demo, ?a = 2, ?b = 3, ?n = 4, ?x = 2.5, ?y = 3.5, ?dx = -0.5, ?dy = -0.5

- point(demo, 2, 3)
- middle(demo, 4, 2.5, 3.5)
- ?a must be a number
- ?x must be a number
- -0.5 = 2 - 2.5
- ?b must be a number
- ?y must be a number
- -0.5 = 3 - 3.5

### away(demo, 3, 5, 0.5, 1.5)

Clause 15, line 43:

?name = demo, ?a = 3, ?b = 5, ?n = 4, ?x = 2.5, ?y = 3.5, ?dx = 0.5, ?dy = 1.5

- point(demo, 3, 5)
- middle(demo, 4, 2.5, 3.5)
- ?a must be a number
- ?x must be a number
- 0.5 = 3 - 2.5
- ?b must be a number
- ?y must be a number
- 1.5 = 5 - 3.5

### away(demo, 4, 4, 1.5, 0.5)

Clause 15, line 43:

?name = demo, ?a = 4, ?b = 4, ?n = 4, ?x = 2.5, ?y = 3.5, ?dx = 1.5, ?dy = 0.5

- point(demo, 4, 4)
- middle(demo, 4, 2.5, 3.5)
- ?a must be a number
- ?x must be a number
- 1.5 = 4 - 2.5
- ?b must be a number
- ?y must be a number
- 0.5 = 4 - 3.5

### away(declining, 0, 3, -1, 2)

Clause 15, line 43:

?name = declining, ?a = 0, ?b = 3, ?n = 3, ?x = 1, ?y = 1, ?dx = -1, ?dy = 2

- point(declining, 0, 3)
- middle(declining, 3, 1, 1)
- ?a must be a number
- ?x must be a number
- -1 = 0 - 1
- ?b must be a number
- ?y must be a number
- 2 = 3 - 1

### away(declining, 1, 1, 0, 0)

Clause 15, line 43:

?name = declining, ?a = 1, ?b = 1, ?n = 3, ?x = 1, ?y = 1, ?dx = 0, ?dy = 0

- point(declining, 1, 1)
- middle(declining, 3, 1, 1)
- ?a must be a number
- ?x must be a number
- 0 = 1 - 1
- ?b must be a number
- ?y must be a number
- 0 = 1 - 1

### away(declining, 2, -1, 1, -2)

Clause 15, line 43:

?name = declining, ?a = 2, ?b = -1, ?n = 3, ?x = 1, ?y = 1, ?dx = 1, ?dy = -2

- point(declining, 2, -1)
- middle(declining, 3, 1, 1)
- ?a must be a number
- ?x must be a number
- 1 = 2 - 1
- ?b must be a number
- ?y must be a number
- -2 = -1 - 1

### away(vertical, 1, 2, 0, -0.5)

Clause 15, line 43:

?name = vertical, ?a = 1, ?b = 2, ?n = 2, ?x = 1, ?y = 2.5, ?dx = 0, ?dy = -0.5

- point(vertical, 1, 2)
- middle(vertical, 2, 1, 2.5)
- ?a must be a number
- ?x must be a number
- 0 = 1 - 1
- ?b must be a number
- ?y must be a number
- -0.5 = 2 - 2.5

### away(vertical, 1, 3, 0, 0.5)

Clause 15, line 43:

?name = vertical, ?a = 1, ?b = 3, ?n = 2, ?x = 1, ?y = 2.5, ?dx = 0, ?dy = 0.5

- point(vertical, 1, 3)
- middle(vertical, 2, 1, 2.5)
- ?a must be a number
- ?x must be a number
- 0 = 1 - 1
- ?b must be a number
- ?y must be a number
- 0.5 = 3 - 2.5

### away(constant, 0, 2, -0.5, 0)

Clause 15, line 43:

?name = constant, ?a = 0, ?b = 2, ?n = 2, ?x = 0.5, ?y = 2, ?dx = -0.5, ?dy = 0

- point(constant, 0, 2)
- middle(constant, 2, 0.5, 2)
- ?a must be a number
- ?x must be a number
- -0.5 = 0 - 0.5
- ?b must be a number
- ?y must be a number
- 0 = 2 - 2

### away(constant, 1, 2, 0.5, 0)

Clause 15, line 43:

?name = constant, ?a = 1, ?b = 2, ?n = 2, ?x = 0.5, ?y = 2, ?dx = 0.5, ?dy = 0

- point(constant, 1, 2)
- middle(constant, 2, 0.5, 2)
- ?a must be a number
- ?x must be a number
- 0.5 = 1 - 0.5
- ?b must be a number
- ?y must be a number
- 0 = 2 - 2

### away(single, 1, 2, 0, 0)

Clause 15, line 43:

?name = single, ?a = 1, ?b = 2, ?n = 1, ?x = 1, ?y = 2, ?dx = 0, ?dy = 0

- point(single, 1, 2)
- middle(single, 1, 1, 2)
- ?a must be a number
- ?x must be a number
- 0 = 1 - 1
- ?b must be a number
- ?y must be a number
- 0 = 2 - 2

### question 2(single, too few points)

Clause 27, line 110:

?name = single, ?reason = too few points

- rejected(single, too few points)

### rejected(single, too few points)

Clause 18, line 71:

?name = single, ?x = 1, ?y = 2

- middle(single, 1, 1, 2)

### question 2(vertical, all above each other)

Clause 27, line 110:

?name = vertical, ?reason = all above each other

- rejected(vertical, all above each other)

### rejected(vertical, all above each other)

Clause 19, line 75:

?name = vertical, ?high = 0.5, ?both = 0, ?n = 2, ?x = 1, ?y = 2.5

- spread(vertical, 0, 0.5, 0)
- middle(vertical, 2, 1, 2.5)
- ?n must be a number or a date
- 2 \> 1

### question 2(constant, all at the same height)

Clause 27, line 110:

?name = constant, ?reason = all at the same height

- rejected(constant, all at the same height)

### rejected(constant, all at the same height)

Clause 20, line 81:

?name = constant, ?wide = 0.5, ?both = 0, ?n = 2, ?x = 0.5, ?y = 2

- spread(constant, 0.5, 0, 0)
- middle(constant, 2, 0.5, 2)
- ?n must be a number or a date
- 2 \> 1

### check 1 holds(demo, 0.8, 1.5, 0.64)

Clause 29, line 116:

?name = demo, ?slope = 0.8, ?start = 1.5, ?r2 = 0.64, ?least = 1.8, ?up = 1.85, ?down = 1.85

- fit(demo, 0.8, 1.5, 0.64)
- error(demo, 0, 1.8)
- error(demo, 0.1, 1.85)
- error(demo, -0.1, 1.85)
- ?least must be a number or a date
- ?up must be a number or a date
- 1.8 \< 1.85
- ?least must be a number or a date
- ?down must be a number or a date
- 1.8 \< 1.85

### error(demo, 0, 1.8)

Clause 21, line 89:

?name = demo, ?slope = 0.8, ?start = 1.5, ?r2 = 0.64, ?turn = 0, `Value0` = ?V, ?a = ?W, ?b = ?X, ?dx = ?Y, ?dy = ?Z, `List0` = \[0.01, 0.09, 0.49, 1.21\], ?error = 1.8

- fit(demo, 0.8, 1.5, 0.64)
- turn(0)
- every ?V for away(demo, ?W, ?X, ?Y, ?Z), ?dy must be a number, ?slope must be a number, ?turn must be a number, ?dx must be a number, ?V = (?Z - (0.8 + 0) \* ?Y) ^ 2: \[0.01, 0.09, 0.49, 1.21\]
- 1.8 = sum(\[0.01, 0.09, 0.49, 1.21\])

### turn(0)

Clause 22, line 95:

- set(demo)

### 1.8 = sum(\[0.01, 0.09, 0.49, 1.21\])

Clause 218:

`L` = \[0.01, 0.09, 0.49, 1.21\], `N` = 1.8

- md:added(\[0.01, 0.09, 0.49, 1.21\], 0, none, 1.8)

### error(demo, 0.1, 1.85)

Clause 21, line 89:

?name = demo, ?slope = 0.8, ?start = 1.5, ?r2 = 0.64, ?turn = 0.1, `Value0` = ?V, ?a = ?W, ?b = ?X, ?dx = ?Y, ?dy = ?Z, `List0` = \[0.0025, 0.0225, 0.7225, 1.1025\], ?error = 1.85

- fit(demo, 0.8, 1.5, 0.64)
- turn(0.1)
- every ?V for away(demo, ?W, ?X, ?Y, ?Z), ?dy must be a number, ?slope must be a number, ?turn must be a number, ?dx must be a number, ?V = (?Z - (0.8 + 0.1) \* ?Y) ^ 2: \[0.0025, 0.0225, 0.7225, 1.1025\]
- 1.85 = sum(\[0.0025, 0.0225, 0.7225, 1.1025\])

### turn(0.1)

Clause 23, line 99:

- set(demo)

### 1.85 = sum(\[0.0025, 0.0225, 0.7225, 1.1025\])

Clause 218:

`L` = \[0.0025, 0.0225, 0.7225, 1.1025\], `N` = 1.85

- md:added(\[0.0025, 0.0225, 0.7225, 1.1025\], 0, none, 1.85)

### error(demo, -0.1, 1.85)

Clause 21, line 89:

?name = demo, ?slope = 0.8, ?start = 1.5, ?r2 = 0.64, ?turn = -0.1, `Value0` = ?V, ?a = ?W, ?b = ?X, ?dx = ?Y, ?dy = ?Z, `List0` = \[0.0225, 0.2025, 0.3025, 1.3225\], ?error = 1.85

- fit(demo, 0.8, 1.5, 0.64)
- turn(-0.1)
- every ?V for away(demo, ?W, ?X, ?Y, ?Z), ?dy must be a number, ?slope must be a number, ?turn must be a number, ?dx must be a number, ?V = (?Z - (0.8 + -0.1) \* ?Y) ^ 2: \[0.0225, 0.2025, 0.3025, 1.3225\]
- 1.85 = sum(\[0.0225, 0.2025, 0.3025, 1.3225\])

### turn(-0.1)

Clause 24, line 103:

- set(demo)

### 1.85 = sum(\[0.0225, 0.2025, 0.3025, 1.3225\])

Clause 218:

`L` = \[0.0225, 0.2025, 0.3025, 1.3225\], `N` = 1.85

- md:added(\[0.0225, 0.2025, 0.3025, 1.3225\], 0, none, 1.85)

### check 1 holds(declining, -2, 3, 1)

Clause 29, line 116:

?name = declining, ?slope = -2, ?start = 3, ?r2 = 1, ?least = 0, ?up = 0.02, ?down = 0.02

- fit(declining, -2, 3, 1)
- error(declining, 0, 0)
- error(declining, 0.1, 0.02)
- error(declining, -0.1, 0.02)
- ?least must be a number or a date
- ?up must be a number or a date
- 0 \< 0.02
- ?least must be a number or a date
- ?down must be a number or a date
- 0 \< 0.02

### error(declining, 0, 0)

Clause 21, line 89:

?name = declining, ?slope = -2, ?start = 3, ?r2 = 1, ?turn = 0, `Value0` = ?V, ?a = ?W, ?b = ?X, ?dx = ?Y, ?dy = ?Z, `List0` = \[0, 0, 0\], ?error = 0

- fit(declining, -2, 3, 1)
- turn(0)
- every ?V for away(declining, ?W, ?X, ?Y, ?Z), ?dy must be a number, ?slope must be a number, ?turn must be a number, ?dx must be a number, ?V = (?Z - (-2 + 0) \* ?Y) ^ 2: \[0, 0, 0\]
- 0 = sum(\[0, 0, 0\])

### 0 = sum(\[0, 0, 0\])

Clause 218:

`L` = \[0, 0, 0\], `N` = 0

- md:added(\[0, 0, 0\], 0, none, 0)

### error(declining, 0.1, 0.02)

Clause 21, line 89:

?name = declining, ?slope = -2, ?start = 3, ?r2 = 1, ?turn = 0.1, `Value0` = ?V, ?a = ?W, ?b = ?X, ?dx = ?Y, ?dy = ?Z, `List0` = \[0, 0.01, 0.01\], ?error = 0.02

- fit(declining, -2, 3, 1)
- turn(0.1)
- every ?V for away(declining, ?W, ?X, ?Y, ?Z), ?dy must be a number, ?slope must be a number, ?turn must be a number, ?dx must be a number, ?V = (?Z - (-2 + 0.1) \* ?Y) ^ 2: \[0, 0.01, 0.01\]
- 0.02 = sum(\[0, 0.01, 0.01\])

### 0.02 = sum(\[0, 0.01, 0.01\])

Clause 218:

`L` = \[0, 0.01, 0.01\], `N` = 0.02

- md:added(\[0, 0.01, 0.01\], 0, none, 0.02)

### error(declining, -0.1, 0.02)

Clause 21, line 89:

?name = declining, ?slope = -2, ?start = 3, ?r2 = 1, ?turn = -0.1, `Value0` = ?V, ?a = ?W, ?b = ?X, ?dx = ?Y, ?dy = ?Z, `List0` = \[0, 0.01, 0.01\], ?error = 0.02

- fit(declining, -2, 3, 1)
- turn(-0.1)
- every ?V for away(declining, ?W, ?X, ?Y, ?Z), ?dy must be a number, ?slope must be a number, ?turn must be a number, ?dx must be a number, ?V = (?Z - (-2 + -0.1) \* ?Y) ^ 2: \[0, 0.01, 0.01\]
- 0.02 = sum(\[0, 0.01, 0.01\])

### check 2 holds(single, too few points)

Clause 33, line 124:

?name = single, ?reason = too few points, ?slope = ?A1, ?start = ?B1, ?r2 = ?C1, `List0` = "\[\]", `Total0` = 0

- rejected(single, too few points)
- every \[?A1, ?B1, ?C1\] for fit(single, ?A1, ?B1, ?C1): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(vertical, all above each other)

Clause 33, line 124:

?name = vertical, ?reason = all above each other, ?slope = ?A1, ?start = ?B1, ?r2 = ?C1, `List0` = "\[\]", `Total0` = 0

- rejected(vertical, all above each other)
- every \[?A1, ?B1, ?C1\] for fit(vertical, ?A1, ?B1, ?C1): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(constant, all at the same height)

Clause 33, line 124:

?name = constant, ?reason = all at the same height, ?slope = ?A1, ?start = ?B1, ?r2 = ?C1, `List0` = "\[\]", `Total0` = 0

- rejected(constant, all at the same height)
- every \[?A1, ?B1, ?C1\] for fit(constant, ?A1, ?B1, ?C1): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?D1, ?E1, ?F1, ?G1)

- question 1(demo, 0.8, 1.5, 0.64)
- question 1(declining, -2, 3, 1)

### fit(?D1, ?E1, ?F1, ?G1)

- fit(demo, 0.8, 1.5, 0.64)
- fit(declining, -2, 3, 1)

### spread(?D1, ?E1, ?F1, ?G1)

- spread(demo, 5, 5, 4)
- spread(declining, 2, 8, -4)
- spread(vertical, 0, 0.5, 0)
- spread(constant, 0.5, 0, 0)
- spread(single, 0, 0, 0)

### middle(?D1, ?E1, ?F1, ?G1)

- middle(demo, 4, 2.5, 3.5)
- middle(declining, 3, 1, 1)
- middle(vertical, 2, 1, 2.5)
- middle(constant, 2, 0.5, 2)
- middle(single, 1, 1, 2)

### set(?D1)

- set(demo)
- set(declining)
- set(vertical)
- set(constant)
- set(single)

### away(?D1, ?E1, ?F1, ?G1, ?H1)

- away(demo, 1, 2, -1.5, -1.5)
- away(demo, 2, 3, -0.5, -0.5)
- away(demo, 3, 5, 0.5, 1.5)
- away(demo, 4, 4, 1.5, 0.5)
- away(declining, 0, 3, -1, 2)
- away(declining, 1, 1, 0, 0)
- away(declining, 2, -1, 1, -2)
- away(vertical, 1, 2, 0, -0.5)
- away(vertical, 1, 3, 0, 0.5)
- away(constant, 0, 2, -0.5, 0)
- away(constant, 1, 2, 0.5, 0)
- away(single, 1, 2, 0, 0)

### question 2(?D1, ?E1)

- question 2(single, too few points)
- question 2(vertical, all above each other)
- question 2(constant, all at the same height)

### rejected(?D1, ?E1)

- rejected(single, too few points)
- rejected(vertical, all above each other)
- rejected(constant, all at the same height)

### check 1 holds(?D1, ?E1, ?F1, ?G1)

- check 1 holds(demo, 0.8, 1.5, 0.64)
- check 1 holds(declining, -2, 3, 1)

### error(?D1, ?E1, ?F1)

- error(demo, 0, 1.8)
- error(demo, 0.1, 1.85)
- error(demo, -0.1, 1.85)
- error(declining, 0, 0)
- error(declining, 0.1, 0.02)
- error(declining, -0.1, 0.02)

### turn(?D1)

- turn(0)
- turn(0.1)
- turn(-0.1)

### check 1 fails(?D1, ?E1, ?F1, ?G1)

No answers.

### check 2 holds(?D1, ?E1)

- check 2 holds(single, too few points)
- check 2 holds(vertical, all above each other)
- check 2 holds(constant, all at the same height)

### check 2 fails(?D1, ?E1)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(demo, 0.8, 1.5, 0.64)
- question 1(declining, -2, 3, 1)

### fit(?E, ?F, ?G, ?H)

- fit(demo, 0.8, 1.5, 0.64)
- fit(declining, -2, 3, 1)

### spread(?I, ?J, ?K, ?L)

- spread(demo, 5, 5, 4)
- spread(declining, 2, 8, -4)
- spread(vertical, 0, 0.5, 0)
- spread(constant, 0.5, 0, 0)
- spread(single, 0, 0, 0)

### middle(demo, ?M, ?N, ?O)

- middle(demo, 4, 2.5, 3.5)

### md:ordered(5)

Yes.

### md:number(5)

Yes.

### md:compare(gt, 5, 0)

Yes.

### md:order(5, 0, ?P)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?Q)

- md:srl\_compare(5, 0, "\>")

### md:number(4)

Yes.

### md:is(?R, `div(4, 5)`)

- md:is(0.8, `div(4, 5)`)

### md:eval(`div(4, 5)`, ?S)

- md:eval(`div(4, 5)`, 0.8)

### md:eval\_args(\[4, 5\], ?T)

- md:eval\_args(\[4, 5\], \[4, 5\])

### md:apply(div, \[4, 5\], ?U)

- md:apply(div, \[4, 5\], 0.8)

### md:calculate(div, \[4, 5\], ?V)

- md:calculate(div, \[4, 5\], 0.8)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(5, 0)`, `decimal(W, X)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(5, 0)`, 0.8)

### md:srl\_decimal\_places(5, 4, ?Y)

- md:srl\_decimal\_places(5, 4, 1)

### md:srl\_decimal\_factors(5, 2, 0, ?Z, ?A1)

- md:srl\_decimal\_factors(5, 2, 0, 5, 0)

### md:srl\_decimal\_factors\_(5, 2, 0, ?B1, ?C1)

- md:srl\_decimal\_factors\_(5, 2, 0, 5, 0)

### md:srl\_decimal\_factors(5, 5, 0, ?D1, ?E1)

- md:srl\_decimal\_factors(5, 5, 0, 1, 1)

### md:srl\_decimal\_factors\_(5, 5, 0, ?F1, ?G1)

- md:srl\_decimal\_factors\_(5, 5, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 5, 1, ?H1, ?I1)

- md:srl\_decimal\_factors\_(1, 5, 1, 1, 1)

### md:srl\_decimal\_precision(1, 4, 5, 0, 1, ?J1)

- md:srl\_decimal\_precision(1, 4, 5, 0, 1, 1)

### md:srl\_decimal\_round(8, 0, 5, ?K1)

- md:srl\_decimal\_round(8, 0, 5, 8)

### md:srl\_decimal\_round\_(-5, 8, ?L1)

- md:srl\_decimal\_round\_(-5, 8, 8)

### md:srl\_decimal\_quotient\_sign(4, 5, 8, ?M1)

- md:srl\_decimal\_quotient\_sign(4, 5, 8, 8)

### md:srl\_float\_operand(`decimal(4, 0)`)

No.

### md:shortest(8, 1, ?N1)

- md:shortest(8, 1, 0.8)

### md:number(3.5)

Yes.

### md:number(2.5)

Yes.

### md:is(?O1, md:native(`sub(decimal(35, 1), mul(decimal(8, 1), decimal(25, 1)))`, \[3.5, 0.8, 2.5\]))

- md:is(1.5, md:native(`sub(decimal(35, 1), mul(decimal(8, 1), decimal(25, 1)))`, \[3.5, 0.8, 2.5\]))

### md:eval(md:native(`sub(decimal(35, 1), mul(decimal(8, 1), decimal(25, 1)))`, \[3.5, 0.8, 2.5\]), ?P1)

- md:eval(md:native(`sub(decimal(35, 1), mul(decimal(8, 1), decimal(25, 1)))`, \[3.5, 0.8, 2.5\]), 1.5)

### md:all\_native(\[3.5, 0.8, 2.5\])

No.

### md:eval(`sub(decimal(35, 1), mul(decimal(8, 1), decimal(25, 1)))`, ?Q1)

- md:eval(`sub(decimal(35, 1), mul(decimal(8, 1), decimal(25, 1)))`, 1.5)

### md:eval\_args(\[3.5, `mul(decimal(8, 1), decimal(25, 1))`\], ?R1)

- md:eval\_args(\[3.5, `mul(decimal(8, 1), decimal(25, 1))`\], \[3.5, 2\])

### md:eval(`mul(decimal(8, 1), decimal(25, 1))`, ?S1)

- md:eval(`mul(decimal(8, 1), decimal(25, 1))`, 2)

### md:eval\_args(\[0.8, 2.5\], ?T1)

- md:eval\_args(\[0.8, 2.5\], \[0.8, 2.5\])

### md:apply(mul, \[0.8, 2.5\], ?U1)

- md:apply(mul, \[0.8, 2.5\], 2)

### md:calculate(mul, \[0.8, 2.5\], ?V1)

- md:calculate(mul, \[0.8, 2.5\], 2)

### md:shortest(200, 2, ?W1)

- md:shortest(200, 2, 2)

### md:shortest(20, 1, ?X1)

- md:shortest(20, 1, 2)

### md:shortest(2, 0, ?Y1)

- md:shortest(2, 0, 2)

### md:apply(sub, \[3.5, 2\], ?Z1)

- md:apply(sub, \[3.5, 2\], 1.5)

### md:calculate(sub, \[3.5, 2\], ?A2)

- md:calculate(sub, \[3.5, 2\], 1.5)

### md:shortest(15, 1, ?B2)

- md:shortest(15, 1, 1.5)

### md:is(?C2, `div(struct('md:native', mul(4, 4), [4]), struct('md:native', mul(5, 5), [5, 5]))`)

- md:is(0.64, `div(struct('md:native', mul(4, 4), [4]), struct('md:native', mul(5, 5), [5, 5]))`)

### md:eval(`div(struct('md:native', mul(4, 4), [4]), struct('md:native', mul(5, 5), [5, 5]))`, ?D2)

- md:eval(`div(struct('md:native', mul(4, 4), [4]), struct('md:native', mul(5, 5), [5, 5]))`, 0.64)

### md:eval\_args(\[md:native(`mul(4, 4)`, \[4\]), md:native(`mul(5, 5)`, \[5, 5\])\], ?E2)

- md:eval\_args(\[md:native(`mul(4, 4)`, \[4\]), md:native(`mul(5, 5)`, \[5, 5\])\], \[16, 25\])

### md:eval(md:native(`mul(4, 4)`, \[4\]), ?F2)

- md:eval(md:native(`mul(4, 4)`, \[4\]), 16)

### md:all\_native(\[4\])

Yes.

### md:eval(md:native(`mul(5, 5)`, \[5, 5\]), ?G2)

- md:eval(md:native(`mul(5, 5)`, \[5, 5\]), 25)

### md:all\_native(\[5, 5\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:apply(div, \[16, 25\], ?H2)

- md:apply(div, \[16, 25\], 0.64)

### md:calculate(div, \[16, 25\], ?I2)

- md:calculate(div, \[16, 25\], 0.64)

### md:srl\_calculate(div, `decimal(16, 0)`, `decimal(25, 0)`, `decimal(J2, K2)`)

- md:srl\_calculate(div, `decimal(16, 0)`, `decimal(25, 0)`, 0.64)

### md:srl\_decimal\_places(25, 16, ?L2)

- md:srl\_decimal\_places(25, 16, 2)

### md:srl\_decimal\_factors(25, 2, 0, ?M2, ?N2)

- md:srl\_decimal\_factors(25, 2, 0, 25, 0)

### md:srl\_decimal\_factors\_(25, 2, 0, ?O2, ?P2)

- md:srl\_decimal\_factors\_(25, 2, 0, 25, 0)

### md:srl\_decimal\_factors(25, 5, 0, ?Q2, ?R2)

- md:srl\_decimal\_factors(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(25, 5, 0, ?S2, ?T2)

- md:srl\_decimal\_factors\_(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(5, 5, 1, ?U2, ?V2)

- md:srl\_decimal\_factors\_(5, 5, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 5, 2, ?W2, ?X2)

- md:srl\_decimal\_factors\_(1, 5, 2, 1, 2)

### md:srl\_decimal\_precision(1, 16, 25, 0, 2, ?Y2)

- md:srl\_decimal\_precision(1, 16, 25, 0, 2, 2)

### md:srl\_decimal\_round(64, 0, 25, ?Z2)

- md:srl\_decimal\_round(64, 0, 25, 64)

### md:srl\_decimal\_round\_(-25, 64, ?A3)

- md:srl\_decimal\_round\_(-25, 64, 64)

### md:srl\_decimal\_quotient\_sign(16, 25, 64, ?B3)

- md:srl\_decimal\_quotient\_sign(16, 25, 64, 64)

### md:srl\_float\_operand(`decimal(16, 0)`)

No.

### md:shortest(64, 2, ?C3)

- md:shortest(64, 2, 0.64)

### middle(declining, ?M, ?N, ?O)

- middle(declining, 3, 1, 1)

### md:ordered(2)

Yes.

### md:number(2)

Yes.

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?D3)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?E3)

- md:srl\_compare(2, 0, "\>")

### md:ordered(8)

Yes.

### md:number(8)

Yes.

### md:compare(gt, 8, 0)

Yes.

### md:order(8, 0, ?F3)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?G3)

- md:srl\_compare(8, 0, "\>")

### md:number(-4)

Yes.

### md:is(?R, `div(-4, 2)`)

- md:is(-2, `div(-4, 2)`)

### md:eval(`div(-4, 2)`, ?H3)

- md:eval(`div(-4, 2)`, -2)

### md:eval\_args(\[-4, 2\], ?I3)

- md:eval\_args(\[-4, 2\], \[-4, 2\])

### md:apply(div, \[-4, 2\], ?J3)

- md:apply(div, \[-4, 2\], -2)

### md:calculate(div, \[-4, 2\], ?K3)

- md:calculate(div, \[-4, 2\], -2)

### md:srl\_calculate(div, `decimal(-4, 0)`, `decimal(2, 0)`, `decimal(L3, M3)`)

- md:srl\_calculate(div, `decimal(-4, 0)`, `decimal(2, 0)`, `decimal(-2, 0)`)

### md:srl\_decimal\_places(1, 2, ?N3)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?O3, ?P3)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?Q3, ?R3)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?S3, ?T3)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?U3, ?V3)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?W3)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?X3)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?Y3)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(-4, 2, 2, ?Z3)

- md:srl\_decimal\_quotient\_sign(-4, 2, 2, -2)

### md:srl\_float\_operand(`decimal(-4, 0)`)

No.

### md:shortest(-2, 0, ?A4)

- md:shortest(-2, 0, -2)

### md:number(1)

Yes.

### md:is(?O1, md:native(`sub(1, mul(-2, 1))`, \[1, -2, 1\]))

- md:is(3, md:native(`sub(1, mul(-2, 1))`, \[1, -2, 1\]))

### md:eval(md:native(`sub(1, mul(-2, 1))`, \[1, -2, 1\]), ?B4)

- md:eval(md:native(`sub(1, mul(-2, 1))`, \[1, -2, 1\]), 3)

### md:all\_native(\[1, -2, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:is(?C2, `div(struct('md:native', mul(-4, -4), [-4]), struct('md:native', mul(2, 8), [2, 8]))`)

- md:is(1, `div(struct('md:native', mul(-4, -4), [-4]), struct('md:native', mul(2, 8), [2, 8]))`)

### md:eval(`div(struct('md:native', mul(-4, -4), [-4]), struct('md:native', mul(2, 8), [2, 8]))`, ?C4)

- md:eval(`div(struct('md:native', mul(-4, -4), [-4]), struct('md:native', mul(2, 8), [2, 8]))`, 1)

### md:eval\_args(\[md:native(`mul(-4, -4)`, \[-4\]), md:native(`mul(2, 8)`, \[2, 8\])\], ?D4)

- md:eval\_args(\[md:native(`mul(-4, -4)`, \[-4\]), md:native(`mul(2, 8)`, \[2, 8\])\], \[16, 16\])

### md:eval(md:native(`mul(-4, -4)`, \[-4\]), ?E4)

- md:eval(md:native(`mul(-4, -4)`, \[-4\]), 16)

### md:all\_native(\[-4\])

Yes.

### md:eval(md:native(`mul(2, 8)`, \[2, 8\]), ?F4)

- md:eval(md:native(`mul(2, 8)`, \[2, 8\]), 16)

### md:all\_native(\[2, 8\])

Yes.

### md:apply(div, \[16, 16\], ?G4)

- md:apply(div, \[16, 16\], 1)

### md:calculate(div, \[16, 16\], ?H4)

- md:calculate(div, \[16, 16\], 1)

### md:srl\_calculate(div, `decimal(16, 0)`, `decimal(16, 0)`, `decimal(I4, J4)`)

- md:srl\_calculate(div, `decimal(16, 0)`, `decimal(16, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?K4)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?L4)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?M4)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?N4)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(16, 16, 1, ?O4)

- md:srl\_decimal\_quotient\_sign(16, 16, 1, 1)

### md:shortest(1, 0, ?P4)

- md:shortest(1, 0, 1)

### middle(vertical, ?M, ?N, ?O)

- middle(vertical, 2, 1, 2.5)

### md:ordered(0)

Yes.

### md:number(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?Q4)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?R4)

- md:srl\_compare(0, 0, "=")

### middle(constant, ?M, ?N, ?O)

- middle(constant, 2, 0.5, 2)

### md:ordered(0.5)

Yes.

### md:number(0.5)

Yes.

### md:compare(gt, 0.5, 0)

Yes.

### md:order(0.5, 0, ?S4)

- md:order(0.5, 0, "\>")

### middle(single, ?M, ?N, ?O)

- middle(single, 1, 1, 2)

### set(?T4)

- set(demo)
- set(declining)
- set(vertical)
- set(constant)
- set(single)

### away(demo, ?U4, ?V4, ?W4, ?X4)

- away(demo, 1, 2, -1.5, -1.5)
- away(demo, 2, 3, -0.5, -0.5)
- away(demo, 3, 5, 0.5, 1.5)
- away(demo, 4, 4, 1.5, 0.5)

### md:number(-1.5)

Yes.

### md:is(?Y4, md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5\]))

- md:is(2.25, md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5\]))

### md:eval(md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5\]), ?Z4)

- md:eval(md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5\]), 2.25)

### md:all\_native(\[-1.5\])

No.

### md:eval(`mul(decimal(-15, 1), decimal(-15, 1))`, ?A5)

- md:eval(`mul(decimal(-15, 1), decimal(-15, 1))`, 2.25)

### md:eval\_args(\[-1.5, -1.5\], ?B5)

- md:eval\_args(\[-1.5, -1.5\], \[-1.5, -1.5\])

### md:apply(mul, \[-1.5, -1.5\], ?C5)

- md:apply(mul, \[-1.5, -1.5\], 2.25)

### md:calculate(mul, \[-1.5, -1.5\], ?D5)

- md:calculate(mul, \[-1.5, -1.5\], 2.25)

### md:shortest(225, 2, ?E5)

- md:shortest(225, 2, 2.25)

### md:number(-0.5)

Yes.

### md:is(?Y4, md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5\]))

- md:is(0.25, md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5\]))

### md:eval(md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5\]), ?F5)

- md:eval(md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5\]), 0.25)

### md:all\_native(\[-0.5\])

No.

### md:eval(`mul(decimal(-5, 1), decimal(-5, 1))`, ?G5)

- md:eval(`mul(decimal(-5, 1), decimal(-5, 1))`, 0.25)

### md:eval\_args(\[-0.5, -0.5\], ?H5)

- md:eval\_args(\[-0.5, -0.5\], \[-0.5, -0.5\])

### md:apply(mul, \[-0.5, -0.5\], ?I5)

- md:apply(mul, \[-0.5, -0.5\], 0.25)

### md:calculate(mul, \[-0.5, -0.5\], ?J5)

- md:calculate(mul, \[-0.5, -0.5\], 0.25)

### md:shortest(25, 2, ?K5)

- md:shortest(25, 2, 0.25)

### md:is(?Y4, md:native(`mul(decimal(5, 1), decimal(5, 1))`, \[0.5\]))

- md:is(0.25, md:native(`mul(decimal(5, 1), decimal(5, 1))`, \[0.5\]))

### md:eval(md:native(`mul(decimal(5, 1), decimal(5, 1))`, \[0.5\]), ?L5)

- md:eval(md:native(`mul(decimal(5, 1), decimal(5, 1))`, \[0.5\]), 0.25)

### md:all\_native(\[0.5\])

No.

### md:eval(`mul(decimal(5, 1), decimal(5, 1))`, ?M5)

- md:eval(`mul(decimal(5, 1), decimal(5, 1))`, 0.25)

### md:eval\_args(\[0.5, 0.5\], ?N5)

- md:eval\_args(\[0.5, 0.5\], \[0.5, 0.5\])

### md:apply(mul, \[0.5, 0.5\], ?O5)

- md:apply(mul, \[0.5, 0.5\], 0.25)

### md:calculate(mul, \[0.5, 0.5\], ?P5)

- md:calculate(mul, \[0.5, 0.5\], 0.25)

### md:number(1.5)

Yes.

### md:is(?Y4, md:native(`mul(decimal(15, 1), decimal(15, 1))`, \[1.5\]))

- md:is(2.25, md:native(`mul(decimal(15, 1), decimal(15, 1))`, \[1.5\]))

### md:eval(md:native(`mul(decimal(15, 1), decimal(15, 1))`, \[1.5\]), ?Q5)

- md:eval(md:native(`mul(decimal(15, 1), decimal(15, 1))`, \[1.5\]), 2.25)

### md:all\_native(\[1.5\])

No.

### md:eval(`mul(decimal(15, 1), decimal(15, 1))`, ?R5)

- md:eval(`mul(decimal(15, 1), decimal(15, 1))`, 2.25)

### md:eval\_args(\[1.5, 1.5\], ?S5)

- md:eval\_args(\[1.5, 1.5\], \[1.5, 1.5\])

### md:apply(mul, \[1.5, 1.5\], ?T5)

- md:apply(mul, \[1.5, 1.5\], 2.25)

### md:calculate(mul, \[1.5, 1.5\], ?U5)

- md:calculate(mul, \[1.5, 1.5\], 2.25)

### md:sum(\[0.25, 0.25, 2.25, 2.25\], ?V5)

- md:sum(\[0.25, 0.25, 2.25, 2.25\], 5)

### md:is(?W5, md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5, -1.5\]))

- md:is(2.25, md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5, -1.5\]))

### md:eval(md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5, -1.5\]), ?X5)

- md:eval(md:native(`mul(decimal(-15, 1), decimal(-15, 1))`, \[-1.5, -1.5\]), 2.25)

### md:all\_native(\[-1.5, -1.5\])

No.

### md:is(?W5, md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5, -0.5\]))

- md:is(0.25, md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5, -0.5\]))

### md:eval(md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5, -0.5\]), ?Y5)

- md:eval(md:native(`mul(decimal(-5, 1), decimal(-5, 1))`, \[-0.5, -0.5\]), 0.25)

### md:all\_native(\[-0.5, -0.5\])

No.

### md:is(?W5, md:native(`mul(decimal(5, 1), decimal(15, 1))`, \[0.5, 1.5\]))

- md:is(0.75, md:native(`mul(decimal(5, 1), decimal(15, 1))`, \[0.5, 1.5\]))

### md:eval(md:native(`mul(decimal(5, 1), decimal(15, 1))`, \[0.5, 1.5\]), ?Z5)

- md:eval(md:native(`mul(decimal(5, 1), decimal(15, 1))`, \[0.5, 1.5\]), 0.75)

### md:all\_native(\[0.5, 1.5\])

No.

### md:eval(`mul(decimal(5, 1), decimal(15, 1))`, ?A6)

- md:eval(`mul(decimal(5, 1), decimal(15, 1))`, 0.75)

### md:eval\_args(\[0.5, 1.5\], ?B6)

- md:eval\_args(\[0.5, 1.5\], \[0.5, 1.5\])

### md:apply(mul, \[0.5, 1.5\], ?C6)

- md:apply(mul, \[0.5, 1.5\], 0.75)

### md:calculate(mul, \[0.5, 1.5\], ?D6)

- md:calculate(mul, \[0.5, 1.5\], 0.75)

### md:shortest(75, 2, ?E6)

- md:shortest(75, 2, 0.75)

### md:is(?W5, md:native(`mul(decimal(15, 1), decimal(5, 1))`, \[1.5, 0.5\]))

- md:is(0.75, md:native(`mul(decimal(15, 1), decimal(5, 1))`, \[1.5, 0.5\]))

### md:eval(md:native(`mul(decimal(15, 1), decimal(5, 1))`, \[1.5, 0.5\]), ?F6)

- md:eval(md:native(`mul(decimal(15, 1), decimal(5, 1))`, \[1.5, 0.5\]), 0.75)

### md:all\_native(\[1.5, 0.5\])

No.

### md:eval(`mul(decimal(15, 1), decimal(5, 1))`, ?G6)

- md:eval(`mul(decimal(15, 1), decimal(5, 1))`, 0.75)

### md:eval\_args(\[1.5, 0.5\], ?H6)

- md:eval\_args(\[1.5, 0.5\], \[1.5, 0.5\])

### md:apply(mul, \[1.5, 0.5\], ?I6)

- md:apply(mul, \[1.5, 0.5\], 0.75)

### md:calculate(mul, \[1.5, 0.5\], ?J6)

- md:calculate(mul, \[1.5, 0.5\], 0.75)

### md:sum(\[0.25, 0.75, 0.75, 2.25\], ?K6)

- md:sum(\[0.25, 0.75, 0.75, 2.25\], 4)

### away(declining, ?U4, ?V4, ?W4, ?X4)

- away(declining, 0, 3, -1, 2)
- away(declining, 1, 1, 0, 0)
- away(declining, 2, -1, 1, -2)

### md:number(-1)

Yes.

### md:is(?Y4, md:native(`mul(-1, -1)`, \[-1\]))

- md:is(1, md:native(`mul(-1, -1)`, \[-1\]))

### md:eval(md:native(`mul(-1, -1)`, \[-1\]), ?L6)

- md:eval(md:native(`mul(-1, -1)`, \[-1\]), 1)

### md:all\_native(\[-1\])

Yes.

### md:is(?Y4, md:native(`mul(0, 0)`, \[0\]))

- md:is(0, md:native(`mul(0, 0)`, \[0\]))

### md:eval(md:native(`mul(0, 0)`, \[0\]), ?M6)

- md:eval(md:native(`mul(0, 0)`, \[0\]), 0)

### md:all\_native(\[0\])

Yes.

### md:is(?Y4, md:native(`mul(1, 1)`, \[1\]))

- md:is(1, md:native(`mul(1, 1)`, \[1\]))

### md:eval(md:native(`mul(1, 1)`, \[1\]), ?N6)

- md:eval(md:native(`mul(1, 1)`, \[1\]), 1)

### md:sum(\[0, 1, 1\], ?V5)

- md:sum(\[0, 1, 1\], 2)

### md:is(?O6, md:native(`mul(2, 2)`, \[2\]))

- md:is(4, md:native(`mul(2, 2)`, \[2\]))

### md:eval(md:native(`mul(2, 2)`, \[2\]), ?P6)

- md:eval(md:native(`mul(2, 2)`, \[2\]), 4)

### md:all\_native(\[2\])

Yes.

### md:number(-2)

Yes.

### md:is(?O6, md:native(`mul(-2, -2)`, \[-2\]))

- md:is(4, md:native(`mul(-2, -2)`, \[-2\]))

### md:eval(md:native(`mul(-2, -2)`, \[-2\]), ?Q6)

- md:eval(md:native(`mul(-2, -2)`, \[-2\]), 4)

### md:all\_native(\[-2\])

Yes.

### md:sum(\[0, 4, 4\], ?R6)

- md:sum(\[0, 4, 4\], 8)

### md:is(?W5, md:native(`mul(-1, 2)`, \[-1, 2\]))

- md:is(-2, md:native(`mul(-1, 2)`, \[-1, 2\]))

### md:eval(md:native(`mul(-1, 2)`, \[-1, 2\]), ?S6)

- md:eval(md:native(`mul(-1, 2)`, \[-1, 2\]), -2)

### md:all\_native(\[-1, 2\])

Yes.

### md:is(?W5, md:native(`mul(0, 0)`, \[0, 0\]))

- md:is(0, md:native(`mul(0, 0)`, \[0, 0\]))

### md:eval(md:native(`mul(0, 0)`, \[0, 0\]), ?T6)

- md:eval(md:native(`mul(0, 0)`, \[0, 0\]), 0)

### md:all\_native(\[0, 0\])

Yes.

### md:is(?W5, md:native(`mul(1, -2)`, \[1, -2\]))

- md:is(-2, md:native(`mul(1, -2)`, \[1, -2\]))

### md:eval(md:native(`mul(1, -2)`, \[1, -2\]), ?U6)

- md:eval(md:native(`mul(1, -2)`, \[1, -2\]), -2)

### md:all\_native(\[1, -2\])

Yes.

### md:sum(\[-2, -2, 0\], ?K6)

- md:sum(\[-2, -2, 0\], -4)

### away(vertical, ?U4, ?V4, ?W4, ?X4)

- away(vertical, 1, 2, 0, -0.5)
- away(vertical, 1, 3, 0, 0.5)

### md:sum(\[0, 0\], ?V5)

- md:sum(\[0, 0\], 0)

### md:sum(\[0.25, 0.25\], ?R6)

- md:sum(\[0.25, 0.25\], 0.5)

### md:is(?W5, md:native(`mul(0, decimal(-5, 1))`, \[0, -0.5\]))

- md:is(0, md:native(`mul(0, decimal(-5, 1))`, \[0, -0.5\]))

### md:eval(md:native(`mul(0, decimal(-5, 1))`, \[0, -0.5\]), ?V6)

- md:eval(md:native(`mul(0, decimal(-5, 1))`, \[0, -0.5\]), 0)

### md:all\_native(\[0, -0.5\])

No.

### md:eval(`mul(0, decimal(-5, 1))`, ?W6)

- md:eval(`mul(0, decimal(-5, 1))`, 0)

### md:eval\_args(\[0, -0.5\], ?X6)

- md:eval\_args(\[0, -0.5\], \[0, -0.5\])

### md:apply(mul, \[0, -0.5\], ?Y6)

- md:apply(mul, \[0, -0.5\], 0)

### md:calculate(mul, \[0, -0.5\], ?Z6)

- md:calculate(mul, \[0, -0.5\], 0)

### md:shortest(0, 1, ?A7)

- md:shortest(0, 1, 0)

### md:shortest(0, 0, ?B7)

- md:shortest(0, 0, 0)

### md:is(?W5, md:native(`mul(0, decimal(5, 1))`, \[0, 0.5\]))

- md:is(0, md:native(`mul(0, decimal(5, 1))`, \[0, 0.5\]))

### md:eval(md:native(`mul(0, decimal(5, 1))`, \[0, 0.5\]), ?C7)

- md:eval(md:native(`mul(0, decimal(5, 1))`, \[0, 0.5\]), 0)

### md:all\_native(\[0, 0.5\])

No.

### md:eval(`mul(0, decimal(5, 1))`, ?D7)

- md:eval(`mul(0, decimal(5, 1))`, 0)

### md:eval\_args(\[0, 0.5\], ?E7)

- md:eval\_args(\[0, 0.5\], \[0, 0.5\])

### md:apply(mul, \[0, 0.5\], ?F7)

- md:apply(mul, \[0, 0.5\], 0)

### md:calculate(mul, \[0, 0.5\], ?G7)

- md:calculate(mul, \[0, 0.5\], 0)

### away(constant, ?U4, ?V4, ?W4, ?X4)

- away(constant, 0, 2, -0.5, 0)
- away(constant, 1, 2, 0.5, 0)

### md:is(?W5, md:native(`mul(decimal(-5, 1), 0)`, \[-0.5, 0\]))

- md:is(0, md:native(`mul(decimal(-5, 1), 0)`, \[-0.5, 0\]))

### md:eval(md:native(`mul(decimal(-5, 1), 0)`, \[-0.5, 0\]), ?H7)

- md:eval(md:native(`mul(decimal(-5, 1), 0)`, \[-0.5, 0\]), 0)

### md:all\_native(\[-0.5, 0\])

No.

### md:eval(`mul(decimal(-5, 1), 0)`, ?I7)

- md:eval(`mul(decimal(-5, 1), 0)`, 0)

### md:eval\_args(\[-0.5, 0\], ?J7)

- md:eval\_args(\[-0.5, 0\], \[-0.5, 0\])

### md:apply(mul, \[-0.5, 0\], ?K7)

- md:apply(mul, \[-0.5, 0\], 0)

### md:calculate(mul, \[-0.5, 0\], ?L7)

- md:calculate(mul, \[-0.5, 0\], 0)

### md:is(?W5, md:native(`mul(decimal(5, 1), 0)`, \[0.5, 0\]))

- md:is(0, md:native(`mul(decimal(5, 1), 0)`, \[0.5, 0\]))

### md:eval(md:native(`mul(decimal(5, 1), 0)`, \[0.5, 0\]), ?M7)

- md:eval(md:native(`mul(decimal(5, 1), 0)`, \[0.5, 0\]), 0)

### md:all\_native(\[0.5, 0\])

No.

### md:eval(`mul(decimal(5, 1), 0)`, ?N7)

- md:eval(`mul(decimal(5, 1), 0)`, 0)

### md:eval\_args(\[0.5, 0\], ?O7)

- md:eval\_args(\[0.5, 0\], \[0.5, 0\])

### md:apply(mul, \[0.5, 0\], ?P7)

- md:apply(mul, \[0.5, 0\], 0)

### md:calculate(mul, \[0.5, 0\], ?Q7)

- md:calculate(mul, \[0.5, 0\], 0)

### away(single, ?U4, ?V4, ?W4, ?X4)

- away(single, 1, 2, 0, 0)

### md:sum(\[0\], ?V5)

- md:sum(\[0\], 0)

### md:added(\[0\], 0, none, ?R7)

- md:added(\[0\], 0, none, 0)

### md:run(sum, \[0\], ?S7, ?T7)

No answers.

### md:exactly(0, 0, ?U7)

- md:exactly(0, 0, 0)

### md:added("\[\]", 0, none, ?V7)

- md:added("\[\]", 0, none, 0)

### md:added(\[0.25, 0.25\], 0, none, ?W7)

- md:added(\[0.25, 0.25\], 0, none, 0.5)

### md:run(sum, \[0.25, 0.25\], ?X7, ?Y7)

No answers.

### md:number(0.25)

Yes.

### md:exactly(0, 0.25, ?Z7)

- md:exactly(0, 0.25, 0.25)

### md:calculate(add, \[0, 0.25\], ?A8)

- md:calculate(add, \[0, 0.25\], 0.25)

### md:added(\[0.25\], 0.25, none, ?B8)

- md:added(\[0.25\], 0.25, none, 0.5)

### md:run(sum, \[0.25\], ?C8, ?D8)

No answers.

### md:exactly(0.25, 0.25, ?E8)

- md:exactly(0.25, 0.25, 0.5)

### md:calculate(add, \[0.25, 0.25\], ?F8)

- md:calculate(add, \[0.25, 0.25\], 0.5)

### md:shortest(50, 2, ?G8)

- md:shortest(50, 2, 0.5)

### md:shortest(5, 1, ?H8)

- md:shortest(5, 1, 0.5)

### md:added("\[\]", 0.5, none, ?I8)

- md:added("\[\]", 0.5, none, 0.5)

### md:added(\[0, 0\], 0, none, ?J8)

- md:added(\[0, 0\], 0, none, 0)

### md:run(sum, \[0, 0\], ?K8, ?L8)

No answers.

### md:added(\[-2, -2, 0\], 0, none, ?M8)

- md:added(\[-2, -2, 0\], 0, none, -4)

### md:run(sum, \[-2, -2, 0\], ?N8, ?O8)

No answers.

### md:exactly(0, -2, ?P8)

- md:exactly(0, -2, -2)

### md:added(\[-2, 0\], -2, none, ?Q8)

- md:added(\[-2, 0\], -2, none, -4)

### md:run(sum, \[-2, 0\], ?R8, ?S8)

No answers.

### md:exactly(-2, -2, ?T8)

- md:exactly(-2, -2, -4)

### md:added(\[0\], -4, none, ?U8)

- md:added(\[0\], -4, none, -4)

### md:exactly(-4, 0, ?V8)

- md:exactly(-4, 0, -4)

### md:added("\[\]", -4, none, ?W8)

- md:added("\[\]", -4, none, -4)

### md:added(\[0, 4, 4\], 0, none, ?X8)

- md:added(\[0, 4, 4\], 0, none, 8)

### md:run(sum, \[0, 4, 4\], ?Y8, ?Z8)

No answers.

### md:added(\[4, 4\], 0, none, ?A9)

- md:added(\[4, 4\], 0, none, 8)

### md:run(sum, \[4, 4\], ?B9, ?C9)

No answers.

### md:exactly(0, 4, ?D9)

- md:exactly(0, 4, 4)

### md:added(\[4\], 4, none, ?E9)

- md:added(\[4\], 4, none, 8)

### md:run(sum, \[4\], ?F9, ?G9)

No answers.

### md:exactly(4, 4, ?H9)

- md:exactly(4, 4, 8)

### md:added("\[\]", 8, none, ?I9)

- md:added("\[\]", 8, none, 8)

### md:added(\[0, 1, 1\], 0, none, ?J9)

- md:added(\[0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 1, 1\], ?K9, ?L9)

No answers.

### md:added(\[1, 1\], 0, none, ?M9)

- md:added(\[1, 1\], 0, none, 2)

### md:run(sum, \[1, 1\], ?N9, ?O9)

No answers.

### md:exactly(0, 1, ?P9)

- md:exactly(0, 1, 1)

### md:added(\[1\], 1, none, ?Q9)

- md:added(\[1\], 1, none, 2)

### md:run(sum, \[1\], ?R9, ?S9)

No answers.

### md:exactly(1, 1, ?T9)

- md:exactly(1, 1, 2)

### md:added("\[\]", 2, none, ?U9)

- md:added("\[\]", 2, none, 2)

### md:added(\[0.25, 0.75, 0.75, 2.25\], 0, none, ?V9)

- md:added(\[0.25, 0.75, 0.75, 2.25\], 0, none, 4)

### md:run(sum, \[0.25, 0.75, 0.75, 2.25\], ?W9, ?X9)

No answers.

### md:added(\[0.75, 0.75, 2.25\], 0.25, none, ?Y9)

- md:added(\[0.75, 0.75, 2.25\], 0.25, none, 4)

### md:run(sum, \[0.75, 0.75, 2.25\], ?Z9, ?A10)

No answers.

### md:number(0.75)

Yes.

### md:exactly(0.25, 0.75, ?B10)

- md:exactly(0.25, 0.75, 1)

### md:calculate(add, \[0.25, 0.75\], ?C10)

- md:calculate(add, \[0.25, 0.75\], 1)

### md:shortest(100, 2, ?D10)

- md:shortest(100, 2, 1)

### md:shortest(10, 1, ?E10)

- md:shortest(10, 1, 1)

### md:added(\[0.75, 2.25\], 1, none, ?F10)

- md:added(\[0.75, 2.25\], 1, none, 4)

### md:run(sum, \[0.75, 2.25\], ?G10, ?H10)

No answers.

### md:exactly(1, 0.75, ?I10)

- md:exactly(1, 0.75, 1.75)

### md:calculate(add, \[1, 0.75\], ?J10)

- md:calculate(add, \[1, 0.75\], 1.75)

### md:shortest(175, 2, ?K10)

- md:shortest(175, 2, 1.75)

### md:added(\[2.25\], 1.75, none, ?L10)

- md:added(\[2.25\], 1.75, none, 4)

### md:run(sum, \[2.25\], ?M10, ?N10)

No answers.

### md:number(2.25)

Yes.

### md:exactly(1.75, 2.25, ?O10)

- md:exactly(1.75, 2.25, 4)

### md:calculate(add, \[1.75, 2.25\], ?P10)

- md:calculate(add, \[1.75, 2.25\], 4)

### md:shortest(400, 2, ?Q10)

- md:shortest(400, 2, 4)

### md:shortest(40, 1, ?R10)

- md:shortest(40, 1, 4)

### md:shortest(4, 0, ?S10)

- md:shortest(4, 0, 4)

### md:added("\[\]", 4, none, ?T10)

- md:added("\[\]", 4, none, 4)

### md:added(\[0.25, 0.25, 2.25, 2.25\], 0, none, ?U10)

- md:added(\[0.25, 0.25, 2.25, 2.25\], 0, none, 5)

### md:run(sum, \[0.25, 0.25, 2.25, 2.25\], ?V10, ?W10)

No answers.

### md:added(\[0.25, 2.25, 2.25\], 0.25, none, ?X10)

- md:added(\[0.25, 2.25, 2.25\], 0.25, none, 5)

### md:run(sum, \[0.25, 2.25, 2.25\], ?Y10, ?Z10)

No answers.

### md:added(\[2.25, 2.25\], 0.5, none, ?A11)

- md:added(\[2.25, 2.25\], 0.5, none, 5)

### md:run(sum, \[2.25, 2.25\], ?B11, ?C11)

No answers.

### md:exactly(0.5, 2.25, ?D11)

- md:exactly(0.5, 2.25, 2.75)

### md:calculate(add, \[0.5, 2.25\], ?E11)

- md:calculate(add, \[0.5, 2.25\], 2.75)

### md:shortest(275, 2, ?F11)

- md:shortest(275, 2, 2.75)

### md:added(\[2.25\], 2.75, none, ?G11)

- md:added(\[2.25\], 2.75, none, 5)

### md:exactly(2.75, 2.25, ?H11)

- md:exactly(2.75, 2.25, 5)

### md:calculate(add, \[2.75, 2.25\], ?I11)

- md:calculate(add, \[2.75, 2.25\], 5)

### md:shortest(500, 2, ?J11)

- md:shortest(500, 2, 5)

### md:shortest(50, 1, ?K11)

- md:shortest(50, 1, 5)

### md:shortest(5, 0, ?L11)

- md:shortest(5, 0, 5)

### md:added("\[\]", 5, none, ?M11)

- md:added("\[\]", 5, none, 5)

### md:is(?N11, md:native(`sub(1, decimal(25, 1))`, \[1, 2.5\]))

- md:is(-1.5, md:native(`sub(1, decimal(25, 1))`, \[1, 2.5\]))

### md:eval(md:native(`sub(1, decimal(25, 1))`, \[1, 2.5\]), ?O11)

- md:eval(md:native(`sub(1, decimal(25, 1))`, \[1, 2.5\]), -1.5)

### md:all\_native(\[1, 2.5\])

No.

### md:eval(`sub(1, decimal(25, 1))`, ?P11)

- md:eval(`sub(1, decimal(25, 1))`, -1.5)

### md:eval\_args(\[1, 2.5\], ?Q11)

- md:eval\_args(\[1, 2.5\], \[1, 2.5\])

### md:apply(sub, \[1, 2.5\], ?R11)

- md:apply(sub, \[1, 2.5\], -1.5)

### md:calculate(sub, \[1, 2.5\], ?S11)

- md:calculate(sub, \[1, 2.5\], -1.5)

### md:shortest(-15, 1, ?T11)

- md:shortest(-15, 1, -1.5)

### md:is(?U11, md:native(`sub(2, decimal(35, 1))`, \[2, 3.5\]))

- md:is(-1.5, md:native(`sub(2, decimal(35, 1))`, \[2, 3.5\]))

### md:eval(md:native(`sub(2, decimal(35, 1))`, \[2, 3.5\]), ?V11)

- md:eval(md:native(`sub(2, decimal(35, 1))`, \[2, 3.5\]), -1.5)

### md:all\_native(\[2, 3.5\])

No.

### md:eval(`sub(2, decimal(35, 1))`, ?W11)

- md:eval(`sub(2, decimal(35, 1))`, -1.5)

### md:eval\_args(\[2, 3.5\], ?X11)

- md:eval\_args(\[2, 3.5\], \[2, 3.5\])

### md:apply(sub, \[2, 3.5\], ?Y11)

- md:apply(sub, \[2, 3.5\], -1.5)

### md:calculate(sub, \[2, 3.5\], ?Z11)

- md:calculate(sub, \[2, 3.5\], -1.5)

### md:is(?N11, md:native(`sub(2, decimal(25, 1))`, \[2, 2.5\]))

- md:is(-0.5, md:native(`sub(2, decimal(25, 1))`, \[2, 2.5\]))

### md:eval(md:native(`sub(2, decimal(25, 1))`, \[2, 2.5\]), ?A12)

- md:eval(md:native(`sub(2, decimal(25, 1))`, \[2, 2.5\]), -0.5)

### md:all\_native(\[2, 2.5\])

No.

### md:eval(`sub(2, decimal(25, 1))`, ?B12)

- md:eval(`sub(2, decimal(25, 1))`, -0.5)

### md:eval\_args(\[2, 2.5\], ?C12)

- md:eval\_args(\[2, 2.5\], \[2, 2.5\])

### md:apply(sub, \[2, 2.5\], ?D12)

- md:apply(sub, \[2, 2.5\], -0.5)

### md:calculate(sub, \[2, 2.5\], ?E12)

- md:calculate(sub, \[2, 2.5\], -0.5)

### md:shortest(-5, 1, ?F12)

- md:shortest(-5, 1, -0.5)

### md:number(3)

Yes.

### md:is(?U11, md:native(`sub(3, decimal(35, 1))`, \[3, 3.5\]))

- md:is(-0.5, md:native(`sub(3, decimal(35, 1))`, \[3, 3.5\]))

### md:eval(md:native(`sub(3, decimal(35, 1))`, \[3, 3.5\]), ?G12)

- md:eval(md:native(`sub(3, decimal(35, 1))`, \[3, 3.5\]), -0.5)

### md:all\_native(\[3, 3.5\])

No.

### md:eval(`sub(3, decimal(35, 1))`, ?H12)

- md:eval(`sub(3, decimal(35, 1))`, -0.5)

### md:eval\_args(\[3, 3.5\], ?I12)

- md:eval\_args(\[3, 3.5\], \[3, 3.5\])

### md:apply(sub, \[3, 3.5\], ?J12)

- md:apply(sub, \[3, 3.5\], -0.5)

### md:calculate(sub, \[3, 3.5\], ?K12)

- md:calculate(sub, \[3, 3.5\], -0.5)

### md:is(?N11, md:native(`sub(3, decimal(25, 1))`, \[3, 2.5\]))

- md:is(0.5, md:native(`sub(3, decimal(25, 1))`, \[3, 2.5\]))

### md:eval(md:native(`sub(3, decimal(25, 1))`, \[3, 2.5\]), ?L12)

- md:eval(md:native(`sub(3, decimal(25, 1))`, \[3, 2.5\]), 0.5)

### md:all\_native(\[3, 2.5\])

No.

### md:eval(`sub(3, decimal(25, 1))`, ?M12)

- md:eval(`sub(3, decimal(25, 1))`, 0.5)

### md:eval\_args(\[3, 2.5\], ?N12)

- md:eval\_args(\[3, 2.5\], \[3, 2.5\])

### md:apply(sub, \[3, 2.5\], ?O12)

- md:apply(sub, \[3, 2.5\], 0.5)

### md:calculate(sub, \[3, 2.5\], ?P12)

- md:calculate(sub, \[3, 2.5\], 0.5)

### md:is(?U11, md:native(`sub(5, decimal(35, 1))`, \[5, 3.5\]))

- md:is(1.5, md:native(`sub(5, decimal(35, 1))`, \[5, 3.5\]))

### md:eval(md:native(`sub(5, decimal(35, 1))`, \[5, 3.5\]), ?Q12)

- md:eval(md:native(`sub(5, decimal(35, 1))`, \[5, 3.5\]), 1.5)

### md:all\_native(\[5, 3.5\])

No.

### md:eval(`sub(5, decimal(35, 1))`, ?R12)

- md:eval(`sub(5, decimal(35, 1))`, 1.5)

### md:eval\_args(\[5, 3.5\], ?S12)

- md:eval\_args(\[5, 3.5\], \[5, 3.5\])

### md:apply(sub, \[5, 3.5\], ?T12)

- md:apply(sub, \[5, 3.5\], 1.5)

### md:calculate(sub, \[5, 3.5\], ?U12)

- md:calculate(sub, \[5, 3.5\], 1.5)

### md:is(?N11, md:native(`sub(4, decimal(25, 1))`, \[4, 2.5\]))

- md:is(1.5, md:native(`sub(4, decimal(25, 1))`, \[4, 2.5\]))

### md:eval(md:native(`sub(4, decimal(25, 1))`, \[4, 2.5\]), ?V12)

- md:eval(md:native(`sub(4, decimal(25, 1))`, \[4, 2.5\]), 1.5)

### md:all\_native(\[4, 2.5\])

No.

### md:eval(`sub(4, decimal(25, 1))`, ?W12)

- md:eval(`sub(4, decimal(25, 1))`, 1.5)

### md:eval\_args(\[4, 2.5\], ?X12)

- md:eval\_args(\[4, 2.5\], \[4, 2.5\])

### md:apply(sub, \[4, 2.5\], ?Y12)

- md:apply(sub, \[4, 2.5\], 1.5)

### md:calculate(sub, \[4, 2.5\], ?Z12)

- md:calculate(sub, \[4, 2.5\], 1.5)

### md:is(?U11, md:native(`sub(4, decimal(35, 1))`, \[4, 3.5\]))

- md:is(0.5, md:native(`sub(4, decimal(35, 1))`, \[4, 3.5\]))

### md:eval(md:native(`sub(4, decimal(35, 1))`, \[4, 3.5\]), ?A13)

- md:eval(md:native(`sub(4, decimal(35, 1))`, \[4, 3.5\]), 0.5)

### md:all\_native(\[4, 3.5\])

No.

### md:eval(`sub(4, decimal(35, 1))`, ?B13)

- md:eval(`sub(4, decimal(35, 1))`, 0.5)

### md:eval\_args(\[4, 3.5\], ?C13)

- md:eval\_args(\[4, 3.5\], \[4, 3.5\])

### md:apply(sub, \[4, 3.5\], ?D13)

- md:apply(sub, \[4, 3.5\], 0.5)

### md:calculate(sub, \[4, 3.5\], ?E13)

- md:calculate(sub, \[4, 3.5\], 0.5)

### md:is(?N11, md:native(`sub(0, 1)`, \[0, 1\]))

- md:is(-1, md:native(`sub(0, 1)`, \[0, 1\]))

### md:eval(md:native(`sub(0, 1)`, \[0, 1\]), ?F13)

- md:eval(md:native(`sub(0, 1)`, \[0, 1\]), -1)

### md:all\_native(\[0, 1\])

Yes.

### md:is(?U11, md:native(`sub(3, 1)`, \[3, 1\]))

- md:is(2, md:native(`sub(3, 1)`, \[3, 1\]))

### md:eval(md:native(`sub(3, 1)`, \[3, 1\]), ?G13)

- md:eval(md:native(`sub(3, 1)`, \[3, 1\]), 2)

### md:all\_native(\[3, 1\])

Yes.

### md:is(?N11, md:native(`sub(1, 1)`, \[1, 1\]))

- md:is(0, md:native(`sub(1, 1)`, \[1, 1\]))

### md:eval(md:native(`sub(1, 1)`, \[1, 1\]), ?H13)

- md:eval(md:native(`sub(1, 1)`, \[1, 1\]), 0)

### md:all\_native(\[1, 1\])

Yes.

### md:is(?N11, md:native(`sub(2, 1)`, \[2, 1\]))

- md:is(1, md:native(`sub(2, 1)`, \[2, 1\]))

### md:eval(md:native(`sub(2, 1)`, \[2, 1\]), ?I13)

- md:eval(md:native(`sub(2, 1)`, \[2, 1\]), 1)

### md:all\_native(\[2, 1\])

Yes.

### md:is(?U11, md:native(`sub(-1, 1)`, \[-1, 1\]))

- md:is(-2, md:native(`sub(-1, 1)`, \[-1, 1\]))

### md:eval(md:native(`sub(-1, 1)`, \[-1, 1\]), ?J13)

- md:eval(md:native(`sub(-1, 1)`, \[-1, 1\]), -2)

### md:all\_native(\[-1, 1\])

Yes.

### md:is(?N11, md:native(`sub(0, decimal(5, 1))`, \[0, 0.5\]))

- md:is(-0.5, md:native(`sub(0, decimal(5, 1))`, \[0, 0.5\]))

### md:eval(md:native(`sub(0, decimal(5, 1))`, \[0, 0.5\]), ?K13)

- md:eval(md:native(`sub(0, decimal(5, 1))`, \[0, 0.5\]), -0.5)

### md:eval(`sub(0, decimal(5, 1))`, ?L13)

- md:eval(`sub(0, decimal(5, 1))`, -0.5)

### md:apply(sub, \[0, 0.5\], ?M13)

- md:apply(sub, \[0, 0.5\], -0.5)

### md:calculate(sub, \[0, 0.5\], ?N13)

- md:calculate(sub, \[0, 0.5\], -0.5)

### md:is(?U11, md:native(`sub(2, 2)`, \[2, 2\]))

- md:is(0, md:native(`sub(2, 2)`, \[2, 2\]))

### md:eval(md:native(`sub(2, 2)`, \[2, 2\]), ?O13)

- md:eval(md:native(`sub(2, 2)`, \[2, 2\]), 0)

### md:all\_native(\[2, 2\])

Yes.

### md:is(?N11, md:native(`sub(1, decimal(5, 1))`, \[1, 0.5\]))

- md:is(0.5, md:native(`sub(1, decimal(5, 1))`, \[1, 0.5\]))

### md:eval(md:native(`sub(1, decimal(5, 1))`, \[1, 0.5\]), ?P13)

- md:eval(md:native(`sub(1, decimal(5, 1))`, \[1, 0.5\]), 0.5)

### md:all\_native(\[1, 0.5\])

No.

### md:eval(`sub(1, decimal(5, 1))`, ?Q13)

- md:eval(`sub(1, decimal(5, 1))`, 0.5)

### md:eval\_args(\[1, 0.5\], ?R13)

- md:eval\_args(\[1, 0.5\], \[1, 0.5\])

### md:apply(sub, \[1, 0.5\], ?S13)

- md:apply(sub, \[1, 0.5\], 0.5)

### md:calculate(sub, \[1, 0.5\], ?T13)

- md:calculate(sub, \[1, 0.5\], 0.5)

### md:count(\[\[1, 2\], \[2, 3\], \[3, 5\], \[4, 4\]\], ?U13)

- md:count(\[\[1, 2\], \[2, 3\], \[3, 5\], \[4, 4\]\], 4)

### md:sum(\[1, 2, 3, 4\], ?V13)

- md:sum(\[1, 2, 3, 4\], 10)

### md:is(?W13, `div(10, 4)`)

- md:is(2.5, `div(10, 4)`)

### md:eval(`div(10, 4)`, ?X13)

- md:eval(`div(10, 4)`, 2.5)

### md:eval\_args(\[10, 4\], ?Y13)

- md:eval\_args(\[10, 4\], \[10, 4\])

### md:apply(div, \[10, 4\], ?Z13)

- md:apply(div, \[10, 4\], 2.5)

### md:calculate(div, \[10, 4\], ?A14)

- md:calculate(div, \[10, 4\], 2.5)

### md:srl\_calculate(div, `decimal(10, 0)`, `decimal(4, 0)`, `decimal(B14, C14)`)

- md:srl\_calculate(div, `decimal(10, 0)`, `decimal(4, 0)`, 2.5)

### md:srl\_decimal\_places(2, 5, ?D14)

- md:srl\_decimal\_places(2, 5, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?E14, ?F14)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?G14, ?H14)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?I14, ?J14)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_precision(1, 5, 2, 1, 0, ?K14)

- md:srl\_decimal\_precision(1, 5, 2, 1, 0, 1)

### md:srl\_decimal\_round(25, 0, 2, ?L14)

- md:srl\_decimal\_round(25, 0, 2, 25)

### md:srl\_decimal\_round\_(-2, 25, ?M14)

- md:srl\_decimal\_round\_(-2, 25, 25)

### md:srl\_decimal\_quotient\_sign(10, 4, 25, ?N14)

- md:srl\_decimal\_quotient\_sign(10, 4, 25, 25)

### md:srl\_float\_operand(`decimal(10, 0)`)

No.

### md:shortest(25, 1, ?O14)

- md:shortest(25, 1, 2.5)

### md:sum(\[2, 3, 4, 5\], ?P14)

- md:sum(\[2, 3, 4, 5\], 14)

### md:is(?Q14, `div(14, 4)`)

- md:is(3.5, `div(14, 4)`)

### md:eval(`div(14, 4)`, ?R14)

- md:eval(`div(14, 4)`, 3.5)

### md:eval\_args(\[14, 4\], ?S14)

- md:eval\_args(\[14, 4\], \[14, 4\])

### md:apply(div, \[14, 4\], ?T14)

- md:apply(div, \[14, 4\], 3.5)

### md:calculate(div, \[14, 4\], ?U14)

- md:calculate(div, \[14, 4\], 3.5)

### md:srl\_calculate(div, `decimal(14, 0)`, `decimal(4, 0)`, `decimal(V14, W14)`)

- md:srl\_calculate(div, `decimal(14, 0)`, `decimal(4, 0)`, 3.5)

### md:srl\_decimal\_places(2, 7, ?X14)

- md:srl\_decimal\_places(2, 7, 1)

### md:srl\_decimal\_precision(1, 7, 2, 1, 0, ?Y14)

- md:srl\_decimal\_precision(1, 7, 2, 1, 0, 1)

### md:srl\_decimal\_round(35, 0, 2, ?Z14)

- md:srl\_decimal\_round(35, 0, 2, 35)

### md:srl\_decimal\_round\_(-2, 35, ?A15)

- md:srl\_decimal\_round\_(-2, 35, 35)

### md:srl\_decimal\_quotient\_sign(14, 4, 35, ?B15)

- md:srl\_decimal\_quotient\_sign(14, 4, 35, 35)

### md:srl\_float\_operand(`decimal(14, 0)`)

No.

### md:shortest(35, 1, ?C15)

- md:shortest(35, 1, 3.5)

### md:count(\[\[0, 3\], \[1, 1\], \[2, -1\]\], ?U13)

- md:count(\[\[0, 3\], \[1, 1\], \[2, -1\]\], 3)

### md:sum(\[0, 1, 2\], ?V13)

- md:sum(\[0, 1, 2\], 3)

### md:is(?W13, `div(3, 3)`)

- md:is(1, `div(3, 3)`)

### md:eval(`div(3, 3)`, ?D15)

- md:eval(`div(3, 3)`, 1)

### md:eval\_args(\[3, 3\], ?E15)

- md:eval\_args(\[3, 3\], \[3, 3\])

### md:apply(div, \[3, 3\], ?F15)

- md:apply(div, \[3, 3\], 1)

### md:calculate(div, \[3, 3\], ?G15)

- md:calculate(div, \[3, 3\], 1)

### md:srl\_calculate(div, `decimal(3, 0)`, `decimal(3, 0)`, `decimal(H15, I15)`)

- md:srl\_calculate(div, `decimal(3, 0)`, `decimal(3, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(3, 3, 1, ?J15)

- md:srl\_decimal\_quotient\_sign(3, 3, 1, 1)

### md:srl\_float\_operand(`decimal(3, 0)`)

No.

### md:sum(\[-1, 1, 3\], ?P14)

- md:sum(\[-1, 1, 3\], 3)

### md:count(\[\[1, 2\], \[1, 3\]\], ?U13)

- md:count(\[\[1, 2\], \[1, 3\]\], 2)

### md:sum(\[1, 1\], ?V13)

- md:sum(\[1, 1\], 2)

### md:is(?W13, `div(2, 2)`)

- md:is(1, `div(2, 2)`)

### md:eval(`div(2, 2)`, ?K15)

- md:eval(`div(2, 2)`, 1)

### md:eval\_args(\[2, 2\], ?L15)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(div, \[2, 2\], ?M15)

- md:apply(div, \[2, 2\], 1)

### md:calculate(div, \[2, 2\], ?N15)

- md:calculate(div, \[2, 2\], 1)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(O15, P15)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(2, 2, 1, ?Q15)

- md:srl\_decimal\_quotient\_sign(2, 2, 1, 1)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:sum(\[2, 3\], ?P14)

- md:sum(\[2, 3\], 5)

### md:is(?Q14, `div(5, 2)`)

- md:is(2.5, `div(5, 2)`)

### md:eval(`div(5, 2)`, ?R15)

- md:eval(`div(5, 2)`, 2.5)

### md:eval\_args(\[5, 2\], ?S15)

- md:eval\_args(\[5, 2\], \[5, 2\])

### md:apply(div, \[5, 2\], ?T15)

- md:apply(div, \[5, 2\], 2.5)

### md:calculate(div, \[5, 2\], ?U15)

- md:calculate(div, \[5, 2\], 2.5)

### md:srl\_calculate(div, `decimal(5, 0)`, `decimal(2, 0)`, `decimal(V15, W15)`)

- md:srl\_calculate(div, `decimal(5, 0)`, `decimal(2, 0)`, 2.5)

### md:srl\_decimal\_quotient\_sign(5, 2, 25, ?X15)

- md:srl\_decimal\_quotient\_sign(5, 2, 25, 25)

### md:srl\_float\_operand(`decimal(5, 0)`)

No.

### md:count(\[\[0, 2\], \[1, 2\]\], ?U13)

- md:count(\[\[0, 2\], \[1, 2\]\], 2)

### md:sum(\[0, 1\], ?V13)

- md:sum(\[0, 1\], 1)

### md:is(?W13, `div(1, 2)`)

- md:is(0.5, `div(1, 2)`)

### md:eval(`div(1, 2)`, ?Y15)

- md:eval(`div(1, 2)`, 0.5)

### md:eval\_args(\[1, 2\], ?Z15)

- md:eval\_args(\[1, 2\], \[1, 2\])

### md:apply(div, \[1, 2\], ?A16)

- md:apply(div, \[1, 2\], 0.5)

### md:calculate(div, \[1, 2\], ?B16)

- md:calculate(div, \[1, 2\], 0.5)

### md:srl\_calculate(div, `decimal(1, 0)`, `decimal(2, 0)`, `decimal(C16, D16)`)

- md:srl\_calculate(div, `decimal(1, 0)`, `decimal(2, 0)`, 0.5)

### md:srl\_decimal\_places(2, 1, ?E16)

- md:srl\_decimal\_places(2, 1, 1)

### md:srl\_decimal\_precision(1, 1, 2, 1, 0, ?F16)

- md:srl\_decimal\_precision(1, 1, 2, 1, 0, 1)

### md:srl\_decimal\_round(5, 0, 2, ?G16)

- md:srl\_decimal\_round(5, 0, 2, 5)

### md:srl\_decimal\_round\_(-2, 5, ?H16)

- md:srl\_decimal\_round\_(-2, 5, 5)

### md:srl\_decimal\_quotient\_sign(1, 2, 5, ?I16)

- md:srl\_decimal\_quotient\_sign(1, 2, 5, 5)

### md:srl\_float\_operand(`decimal(1, 0)`)

No.

### md:sum(\[2, 2\], ?P14)

- md:sum(\[2, 2\], 4)

### md:is(?Q14, `div(4, 2)`)

- md:is(2, `div(4, 2)`)

### md:eval(`div(4, 2)`, ?J16)

- md:eval(`div(4, 2)`, 2)

### md:eval\_args(\[4, 2\], ?K16)

- md:eval\_args(\[4, 2\], \[4, 2\])

### md:apply(div, \[4, 2\], ?L16)

- md:apply(div, \[4, 2\], 2)

### md:calculate(div, \[4, 2\], ?M16)

- md:calculate(div, \[4, 2\], 2)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(N16, O16)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(4, 2, 2, ?P16)

- md:srl\_decimal\_quotient\_sign(4, 2, 2, 2)

### md:count(\[\[1, 2\]\], ?U13)

- md:count(\[\[1, 2\]\], 1)

### md:sum(\[1\], ?V13)

- md:sum(\[1\], 1)

### md:is(?W13, `div(1, 1)`)

- md:is(1, `div(1, 1)`)

### md:eval(`div(1, 1)`, ?Q16)

- md:eval(`div(1, 1)`, 1)

### md:eval\_args(\[1, 1\], ?R16)

- md:eval\_args(\[1, 1\], \[1, 1\])

### md:apply(div, \[1, 1\], ?S16)

- md:apply(div, \[1, 1\], 1)

### md:calculate(div, \[1, 1\], ?T16)

- md:calculate(div, \[1, 1\], 1)

### md:srl\_calculate(div, `decimal(1, 0)`, `decimal(1, 0)`, `decimal(U16, V16)`)

- md:srl\_calculate(div, `decimal(1, 0)`, `decimal(1, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_quotient\_sign(1, 1, 1, ?W16)

- md:srl\_decimal\_quotient\_sign(1, 1, 1, 1)

### md:sum(\[2\], ?P14)

- md:sum(\[2\], 2)

### md:is(?Q14, `div(2, 1)`)

- md:is(2, `div(2, 1)`)

### md:eval(`div(2, 1)`, ?X16)

- md:eval(`div(2, 1)`, 2)

### md:eval\_args(\[2, 1\], ?Y16)

- md:eval\_args(\[2, 1\], \[2, 1\])

### md:apply(div, \[2, 1\], ?Z16)

- md:apply(div, \[2, 1\], 2)

### md:calculate(div, \[2, 1\], ?A17)

- md:calculate(div, \[2, 1\], 2)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(1, 0)`, `decimal(B17, C17)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(1, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_quotient\_sign(2, 1, 2, ?D17)

- md:srl\_decimal\_quotient\_sign(2, 1, 2, 2)

### md:added(\[2\], 0, none, ?E17)

- md:added(\[2\], 0, none, 2)

### md:run(sum, \[2\], ?F17, ?G17)

No answers.

### md:exactly(0, 2, ?H17)

- md:exactly(0, 2, 2)

### md:added(\[1\], 0, none, ?I17)

- md:added(\[1\], 0, none, 1)

### md:added("\[\]", 1, none, ?J17)

- md:added("\[\]", 1, none, 1)

### md:added(\[2, 2\], 0, none, ?K17)

- md:added(\[2, 2\], 0, none, 4)

### md:run(sum, \[2, 2\], ?L17, ?M17)

No answers.

### md:added(\[2\], 2, none, ?N17)

- md:added(\[2\], 2, none, 4)

### md:exactly(2, 2, ?O17)

- md:exactly(2, 2, 4)

### md:added(\[0, 1\], 0, none, ?P17)

- md:added(\[0, 1\], 0, none, 1)

### md:run(sum, \[0, 1\], ?Q17, ?R17)

No answers.

### md:added(\[2, 3\], 0, none, ?S17)

- md:added(\[2, 3\], 0, none, 5)

### md:run(sum, \[2, 3\], ?T17, ?U17)

No answers.

### md:added(\[3\], 2, none, ?V17)

- md:added(\[3\], 2, none, 5)

### md:run(sum, \[3\], ?W17, ?X17)

No answers.

### md:exactly(2, 3, ?Y17)

- md:exactly(2, 3, 5)

### md:added(\[-1, 1, 3\], 0, none, ?Z17)

- md:added(\[-1, 1, 3\], 0, none, 3)

### md:run(sum, \[-1, 1, 3\], ?A18, ?B18)

No answers.

### md:exactly(0, -1, ?C18)

- md:exactly(0, -1, -1)

### md:added(\[1, 3\], -1, none, ?D18)

- md:added(\[1, 3\], -1, none, 3)

### md:run(sum, \[1, 3\], ?E18, ?F18)

No answers.

### md:exactly(-1, 1, ?G18)

- md:exactly(-1, 1, 0)

### md:added(\[3\], 0, none, ?H18)

- md:added(\[3\], 0, none, 3)

### md:exactly(0, 3, ?I18)

- md:exactly(0, 3, 3)

### md:added("\[\]", 3, none, ?J18)

- md:added("\[\]", 3, none, 3)

### md:added(\[0, 1, 2\], 0, none, ?K18)

- md:added(\[0, 1, 2\], 0, none, 3)

### md:run(sum, \[0, 1, 2\], ?L18, ?M18)

No answers.

### md:added(\[1, 2\], 0, none, ?N18)

- md:added(\[1, 2\], 0, none, 3)

### md:run(sum, \[1, 2\], ?O18, ?P18)

No answers.

### md:added(\[2\], 1, none, ?Q18)

- md:added(\[2\], 1, none, 3)

### md:exactly(1, 2, ?R18)

- md:exactly(1, 2, 3)

### md:added(\[2, 3, 4, 5\], 0, none, ?S18)

- md:added(\[2, 3, 4, 5\], 0, none, 14)

### md:run(sum, \[2, 3, 4, 5\], ?T18, ?U18)

No answers.

### md:added(\[3, 4, 5\], 2, none, ?V18)

- md:added(\[3, 4, 5\], 2, none, 14)

### md:run(sum, \[3, 4, 5\], ?W18, ?X18)

No answers.

### md:added(\[4, 5\], 5, none, ?Y18)

- md:added(\[4, 5\], 5, none, 14)

### md:run(sum, \[4, 5\], ?Z18, ?A19)

No answers.

### md:exactly(5, 4, ?B19)

- md:exactly(5, 4, 9)

### md:added(\[5\], 9, none, ?C19)

- md:added(\[5\], 9, none, 14)

### md:run(sum, \[5\], ?D19, ?E19)

No answers.

### md:exactly(9, 5, ?F19)

- md:exactly(9, 5, 14)

### md:added("\[\]", 14, none, ?G19)

- md:added("\[\]", 14, none, 14)

### md:added(\[1, 2, 3, 4\], 0, none, ?H19)

- md:added(\[1, 2, 3, 4\], 0, none, 10)

### md:run(sum, \[1, 2, 3, 4\], ?I19, ?J19)

No answers.

### md:added(\[2, 3, 4\], 1, none, ?K19)

- md:added(\[2, 3, 4\], 1, none, 10)

### md:run(sum, \[2, 3, 4\], ?L19, ?M19)

No answers.

### md:added(\[3, 4\], 3, none, ?N19)

- md:added(\[3, 4\], 3, none, 10)

### md:run(sum, \[3, 4\], ?O19, ?P19)

No answers.

### md:exactly(3, 3, ?Q19)

- md:exactly(3, 3, 6)

### md:added(\[4\], 6, none, ?R19)

- md:added(\[4\], 6, none, 10)

### md:exactly(6, 4, ?S19)

- md:exactly(6, 4, 10)

### md:added("\[\]", 10, none, ?T19)

- md:added("\[\]", 10, none, 10)

### question 2(?U19, ?V19)

- question 2(single, too few points)
- question 2(vertical, all above each other)
- question 2(constant, all at the same height)

### rejected(?W19, ?X19)

- rejected(single, too few points)
- rejected(vertical, all above each other)
- rejected(constant, all at the same height)

### middle(?Y19, 1, ?Z19, ?A20)

- middle(single, 1, 1, 2)

### spread(?B20, 0, ?C20, ?D20)

- spread(vertical, 0, 0.5, 0)
- spread(single, 0, 0, 0)

### md:compare(gt, 2, 1)

Yes.

### md:order(2, 1, ?E20)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?F20)

- md:srl\_compare(2, 1, "\>")

### md:ordered(1)

Yes.

### md:compare(gt, 1, 1)

No.

### md:order(1, 1, ?G20)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?H20)

- md:srl\_compare(1, 1, "=")

### spread(?I20, ?J20, 0, ?K20)

- spread(constant, 0.5, 0, 0)
- spread(single, 0, 0, 0)

### check 1 holds(?L20, ?M20, ?N20, ?O20)

- check 1 holds(demo, 0.8, 1.5, 0.64)
- check 1 holds(declining, -2, 3, 1)

### error(demo, 0, ?P20)

- error(demo, 0, 1.8)

### error(demo, 0.1, ?Q20)

- error(demo, 0.1, 1.85)

### error(demo, -0.1, ?R20)

- error(demo, -0.1, 1.85)

### md:ordered(1.8)

Yes.

### md:number(1.8)

Yes.

### md:ordered(1.85)

Yes.

### md:number(1.85)

Yes.

### md:compare(lt, 1.8, 1.85)

Yes.

### md:order(1.8, 1.85, ?S20)

- md:order(1.8, 1.85, "\<")

### md:srl\_compare(180, 185, ?T20)

- md:srl\_compare(180, 185, "\<")

### error(declining, 0, ?P20)

- error(declining, 0, 0)

### error(declining, 0.1, ?Q20)

- error(declining, 0.1, 0.02)

### error(declining, -0.1, ?R20)

- error(declining, -0.1, 0.02)

### md:ordered(0.02)

Yes.

### md:number(0.02)

Yes.

### md:compare(lt, 0, 0.02)

Yes.

### md:order(0, 0.02, ?U20)

- md:order(0, 0.02, "\<")

### md:srl\_compare(0, 2, ?V20)

- md:srl\_compare(0, 2, "\<")

### turn(?W20)

- turn(0)
- turn(0.1)
- turn(-0.1)

### md:number(0.8)

Yes.

### md:is(?X20, md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0, -1.5\]))

- md:is(0.09, md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0, -1.5\]))

### md:eval(md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0, -1.5\]), ?Y20)

- md:eval(md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0, -1.5\]), 0.09)

### md:all\_native(\[-1.5, 0.8, 0, -1.5\])

No.

### md:eval(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1))), 2)`, ?Z20)

- md:eval(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1))), 2)`, 0.09)

### md:eval\_args(\[`sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1)))`, 2\], ?A21)

- md:eval\_args(\[`sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1)))`, 2\], \[-0.3, 2\])

### md:eval(`sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1)))`, ?B21)

- md:eval(`sub(decimal(-15, 1), mul(add(decimal(8, 1), 0), decimal(-15, 1)))`, -0.3)

### md:eval\_args(\[-1.5, `mul(add(decimal(8, 1), 0), decimal(-15, 1))`\], ?C21)

- md:eval\_args(\[-1.5, `mul(add(decimal(8, 1), 0), decimal(-15, 1))`\], \[-1.5, -1.2\])

### md:eval(`mul(add(decimal(8, 1), 0), decimal(-15, 1))`, ?D21)

- md:eval(`mul(add(decimal(8, 1), 0), decimal(-15, 1))`, -1.2)

### md:eval\_args(\[`add(decimal(8, 1), 0)`, -1.5\], ?E21)

- md:eval\_args(\[`add(decimal(8, 1), 0)`, -1.5\], \[0.8, -1.5\])

### md:eval(`add(decimal(8, 1), 0)`, ?F21)

- md:eval(`add(decimal(8, 1), 0)`, 0.8)

### md:eval\_args(\[0.8, 0\], ?G21)

- md:eval\_args(\[0.8, 0\], \[0.8, 0\])

### md:apply(add, \[0.8, 0\], ?H21)

- md:apply(add, \[0.8, 0\], 0.8)

### md:calculate(add, \[0.8, 0\], ?I21)

- md:calculate(add, \[0.8, 0\], 0.8)

### md:apply(mul, \[0.8, -1.5\], ?J21)

- md:apply(mul, \[0.8, -1.5\], -1.2)

### md:calculate(mul, \[0.8, -1.5\], ?K21)

- md:calculate(mul, \[0.8, -1.5\], -1.2)

### md:shortest(-120, 2, ?L21)

- md:shortest(-120, 2, -1.2)

### md:shortest(-12, 1, ?M21)

- md:shortest(-12, 1, -1.2)

### md:apply(sub, \[-1.5, -1.2\], ?N21)

- md:apply(sub, \[-1.5, -1.2\], -0.3)

### md:calculate(sub, \[-1.5, -1.2\], ?O21)

- md:calculate(sub, \[-1.5, -1.2\], -0.3)

### md:shortest(-3, 1, ?P21)

- md:shortest(-3, 1, -0.3)

### md:apply(pow, \[-0.3, 2\], ?Q21)

- md:apply(pow, \[-0.3, 2\], 0.09)

### md:calculate(pow, \[-0.3, 2\], ?R21)

- md:calculate(pow, \[-0.3, 2\], 0.09)

### md:shortest(9, 2, ?S21)

- md:shortest(9, 2, 0.09)

### md:is(?X20, md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0, -0.5\]))

- md:is(0.01, md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0, -0.5\]))

### md:eval(md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0, -0.5\]), ?T21)

- md:eval(md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0, -0.5\]), 0.01)

### md:all\_native(\[-0.5, 0.8, 0, -0.5\])

No.

### md:eval(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1))), 2)`, ?U21)

- md:eval(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1))), 2)`, 0.01)

### md:eval\_args(\[`sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1)))`, 2\], ?V21)

- md:eval\_args(\[`sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1)))`, 2\], \[-0.1, 2\])

### md:eval(`sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1)))`, ?W21)

- md:eval(`sub(decimal(-5, 1), mul(add(decimal(8, 1), 0), decimal(-5, 1)))`, -0.1)

### md:eval\_args(\[-0.5, `mul(add(decimal(8, 1), 0), decimal(-5, 1))`\], ?X21)

- md:eval\_args(\[-0.5, `mul(add(decimal(8, 1), 0), decimal(-5, 1))`\], \[-0.5, -0.4\])

### md:eval(`mul(add(decimal(8, 1), 0), decimal(-5, 1))`, ?Y21)

- md:eval(`mul(add(decimal(8, 1), 0), decimal(-5, 1))`, -0.4)

### md:eval\_args(\[`add(decimal(8, 1), 0)`, -0.5\], ?Z21)

- md:eval\_args(\[`add(decimal(8, 1), 0)`, -0.5\], \[0.8, -0.5\])

### md:apply(mul, \[0.8, -0.5\], ?A22)

- md:apply(mul, \[0.8, -0.5\], -0.4)

### md:calculate(mul, \[0.8, -0.5\], ?B22)

- md:calculate(mul, \[0.8, -0.5\], -0.4)

### md:shortest(-40, 2, ?C22)

- md:shortest(-40, 2, -0.4)

### md:shortest(-4, 1, ?D22)

- md:shortest(-4, 1, -0.4)

### md:apply(sub, \[-0.5, -0.4\], ?E22)

- md:apply(sub, \[-0.5, -0.4\], -0.1)

### md:calculate(sub, \[-0.5, -0.4\], ?F22)

- md:calculate(sub, \[-0.5, -0.4\], -0.1)

### md:shortest(-1, 1, ?G22)

- md:shortest(-1, 1, -0.1)

### md:apply(pow, \[-0.1, 2\], ?H22)

- md:apply(pow, \[-0.1, 2\], 0.01)

### md:calculate(pow, \[-0.1, 2\], ?I22)

- md:calculate(pow, \[-0.1, 2\], 0.01)

### md:shortest(1, 2, ?J22)

- md:shortest(1, 2, 0.01)

### md:is(?X20, md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1))), 2)`, \[1.5, 0.8, 0, 0.5\]))

- md:is(1.21, md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1))), 2)`, \[1.5, 0.8, 0, 0.5\]))

### md:eval(md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1))), 2)`, \[1.5, 0.8, 0, 0.5\]), ?K22)

- md:eval(md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1))), 2)`, \[1.5, 0.8, 0, 0.5\]), 1.21)

### md:all\_native(\[1.5, 0.8, 0, 0.5\])

No.

### md:eval(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1))), 2)`, ?L22)

- md:eval(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1))), 2)`, 1.21)

### md:eval\_args(\[`sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1)))`, 2\], ?M22)

- md:eval\_args(\[`sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1)))`, 2\], \[1.1, 2\])

### md:eval(`sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1)))`, ?N22)

- md:eval(`sub(decimal(15, 1), mul(add(decimal(8, 1), 0), decimal(5, 1)))`, 1.1)

### md:eval\_args(\[1.5, `mul(add(decimal(8, 1), 0), decimal(5, 1))`\], ?O22)

- md:eval\_args(\[1.5, `mul(add(decimal(8, 1), 0), decimal(5, 1))`\], \[1.5, 0.4\])

### md:eval(`mul(add(decimal(8, 1), 0), decimal(5, 1))`, ?P22)

- md:eval(`mul(add(decimal(8, 1), 0), decimal(5, 1))`, 0.4)

### md:eval\_args(\[`add(decimal(8, 1), 0)`, 0.5\], ?Q22)

- md:eval\_args(\[`add(decimal(8, 1), 0)`, 0.5\], \[0.8, 0.5\])

### md:apply(mul, \[0.8, 0.5\], ?R22)

- md:apply(mul, \[0.8, 0.5\], 0.4)

### md:calculate(mul, \[0.8, 0.5\], ?S22)

- md:calculate(mul, \[0.8, 0.5\], 0.4)

### md:shortest(40, 2, ?T22)

- md:shortest(40, 2, 0.4)

### md:shortest(4, 1, ?U22)

- md:shortest(4, 1, 0.4)

### md:apply(sub, \[1.5, 0.4\], ?V22)

- md:apply(sub, \[1.5, 0.4\], 1.1)

### md:calculate(sub, \[1.5, 0.4\], ?W22)

- md:calculate(sub, \[1.5, 0.4\], 1.1)

### md:shortest(11, 1, ?X22)

- md:shortest(11, 1, 1.1)

### md:apply(pow, \[1.1, 2\], ?Y22)

- md:apply(pow, \[1.1, 2\], 1.21)

### md:calculate(pow, \[1.1, 2\], ?Z22)

- md:calculate(pow, \[1.1, 2\], 1.21)

### md:shortest(121, 2, ?A23)

- md:shortest(121, 2, 1.21)

### md:is(?X20, md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1))), 2)`, \[0.5, 0.8, 0, 1.5\]))

- md:is(0.49, md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1))), 2)`, \[0.5, 0.8, 0, 1.5\]))

### md:eval(md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1))), 2)`, \[0.5, 0.8, 0, 1.5\]), ?B23)

- md:eval(md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1))), 2)`, \[0.5, 0.8, 0, 1.5\]), 0.49)

### md:all\_native(\[0.5, 0.8, 0, 1.5\])

No.

### md:eval(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1))), 2)`, ?C23)

- md:eval(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1))), 2)`, 0.49)

### md:eval\_args(\[`sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1)))`, 2\], ?D23)

- md:eval\_args(\[`sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1)))`, 2\], \[-0.7, 2\])

### md:eval(`sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1)))`, ?E23)

- md:eval(`sub(decimal(5, 1), mul(add(decimal(8, 1), 0), decimal(15, 1)))`, -0.7)

### md:eval\_args(\[0.5, `mul(add(decimal(8, 1), 0), decimal(15, 1))`\], ?F23)

- md:eval\_args(\[0.5, `mul(add(decimal(8, 1), 0), decimal(15, 1))`\], \[0.5, 1.2\])

### md:eval(`mul(add(decimal(8, 1), 0), decimal(15, 1))`, ?G23)

- md:eval(`mul(add(decimal(8, 1), 0), decimal(15, 1))`, 1.2)

### md:eval\_args(\[`add(decimal(8, 1), 0)`, 1.5\], ?H23)

- md:eval\_args(\[`add(decimal(8, 1), 0)`, 1.5\], \[0.8, 1.5\])

### md:apply(mul, \[0.8, 1.5\], ?I23)

- md:apply(mul, \[0.8, 1.5\], 1.2)

### md:calculate(mul, \[0.8, 1.5\], ?J23)

- md:calculate(mul, \[0.8, 1.5\], 1.2)

### md:shortest(120, 2, ?K23)

- md:shortest(120, 2, 1.2)

### md:shortest(12, 1, ?L23)

- md:shortest(12, 1, 1.2)

### md:apply(sub, \[0.5, 1.2\], ?M23)

- md:apply(sub, \[0.5, 1.2\], -0.7)

### md:calculate(sub, \[0.5, 1.2\], ?N23)

- md:calculate(sub, \[0.5, 1.2\], -0.7)

### md:shortest(-7, 1, ?O23)

- md:shortest(-7, 1, -0.7)

### md:apply(pow, \[-0.7, 2\], ?P23)

- md:apply(pow, \[-0.7, 2\], 0.49)

### md:calculate(pow, \[-0.7, 2\], ?Q23)

- md:calculate(pow, \[-0.7, 2\], 0.49)

### md:shortest(49, 2, ?R23)

- md:shortest(49, 2, 0.49)

### md:sum(\[0.01, 0.09, 0.49, 1.21\], ?S23)

- md:sum(\[0.01, 0.09, 0.49, 1.21\], 1.8)

### md:number(0.1)

Yes.

### md:is(?X20, md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0.1, -1.5\]))

- md:is(0.0225, md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0.1, -1.5\]))

### md:eval(md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0.1, -1.5\]), ?T23)

- md:eval(md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, 0.1, -1.5\]), 0.0225)

### md:all\_native(\[-1.5, 0.8, 0.1, -1.5\])

No.

### md:eval(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))), 2)`, ?U23)

- md:eval(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))), 2)`, 0.0225)

### md:eval\_args(\[`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1)))`, 2\], ?V23)

- md:eval\_args(\[`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1)))`, 2\], \[-0.15, 2\])

### md:eval(`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1)))`, ?W23)

- md:eval(`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1)))`, -0.15)

### md:eval\_args(\[-1.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))`\], ?X23)

- md:eval\_args(\[-1.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))`\], \[-1.5, -1.35\])

### md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))`, ?Y23)

- md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(-15, 1))`, -1.35)

### md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, -1.5\], ?Z23)

- md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, -1.5\], \[0.9, -1.5\])

### md:eval(`add(decimal(8, 1), decimal(1, 1))`, ?A24)

- md:eval(`add(decimal(8, 1), decimal(1, 1))`, 0.9)

### md:eval\_args(\[0.8, 0.1\], ?B24)

- md:eval\_args(\[0.8, 0.1\], \[0.8, 0.1\])

### md:apply(add, \[0.8, 0.1\], ?C24)

- md:apply(add, \[0.8, 0.1\], 0.9)

### md:calculate(add, \[0.8, 0.1\], ?D24)

- md:calculate(add, \[0.8, 0.1\], 0.9)

### md:shortest(9, 1, ?E24)

- md:shortest(9, 1, 0.9)

### md:apply(mul, \[0.9, -1.5\], ?F24)

- md:apply(mul, \[0.9, -1.5\], -1.35)

### md:calculate(mul, \[0.9, -1.5\], ?G24)

- md:calculate(mul, \[0.9, -1.5\], -1.35)

### md:shortest(-135, 2, ?H24)

- md:shortest(-135, 2, -1.35)

### md:apply(sub, \[-1.5, -1.35\], ?I24)

- md:apply(sub, \[-1.5, -1.35\], -0.15)

### md:calculate(sub, \[-1.5, -1.35\], ?J24)

- md:calculate(sub, \[-1.5, -1.35\], -0.15)

### md:shortest(-15, 2, ?K24)

- md:shortest(-15, 2, -0.15)

### md:apply(pow, \[-0.15, 2\], ?L24)

- md:apply(pow, \[-0.15, 2\], 0.0225)

### md:calculate(pow, \[-0.15, 2\], ?M24)

- md:calculate(pow, \[-0.15, 2\], 0.0225)

### md:shortest(225, 4, ?N24)

- md:shortest(225, 4, 0.0225)

### md:is(?X20, md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0.1, -0.5\]))

- md:is(0.0025, md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0.1, -0.5\]))

### md:eval(md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0.1, -0.5\]), ?O24)

- md:eval(md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, 0.1, -0.5\]), 0.0025)

### md:all\_native(\[-0.5, 0.8, 0.1, -0.5\])

No.

### md:eval(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))), 2)`, ?P24)

- md:eval(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))), 2)`, 0.0025)

### md:eval\_args(\[`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1)))`, 2\], ?Q24)

- md:eval\_args(\[`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1)))`, 2\], \[-0.05, 2\])

### md:eval(`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1)))`, ?R24)

- md:eval(`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1)))`, -0.05)

### md:eval\_args(\[-0.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))`\], ?S24)

- md:eval\_args(\[-0.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))`\], \[-0.5, -0.45\])

### md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))`, ?T24)

- md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(-5, 1))`, -0.45)

### md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, -0.5\], ?U24)

- md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, -0.5\], \[0.9, -0.5\])

### md:apply(mul, \[0.9, -0.5\], ?V24)

- md:apply(mul, \[0.9, -0.5\], -0.45)

### md:calculate(mul, \[0.9, -0.5\], ?W24)

- md:calculate(mul, \[0.9, -0.5\], -0.45)

### md:shortest(-45, 2, ?X24)

- md:shortest(-45, 2, -0.45)

### md:apply(sub, \[-0.5, -0.45\], ?Y24)

- md:apply(sub, \[-0.5, -0.45\], -0.05)

### md:calculate(sub, \[-0.5, -0.45\], ?Z24)

- md:calculate(sub, \[-0.5, -0.45\], -0.05)

### md:shortest(-5, 2, ?A25)

- md:shortest(-5, 2, -0.05)

### md:apply(pow, \[-0.05, 2\], ?B25)

- md:apply(pow, \[-0.05, 2\], 0.0025)

### md:calculate(pow, \[-0.05, 2\], ?C25)

- md:calculate(pow, \[-0.05, 2\], 0.0025)

### md:shortest(25, 4, ?D25)

- md:shortest(25, 4, 0.0025)

### md:is(?X20, md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, 0.1, 0.5\]))

- md:is(1.1025, md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, 0.1, 0.5\]))

### md:eval(md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, 0.1, 0.5\]), ?E25)

- md:eval(md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, 0.1, 0.5\]), 1.1025)

### md:all\_native(\[1.5, 0.8, 0.1, 0.5\])

No.

### md:eval(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))), 2)`, ?F25)

- md:eval(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))), 2)`, 1.1025)

### md:eval\_args(\[`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1)))`, 2\], ?G25)

- md:eval\_args(\[`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1)))`, 2\], \[1.05, 2\])

### md:eval(`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1)))`, ?H25)

- md:eval(`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1)))`, 1.05)

### md:eval\_args(\[1.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))`\], ?I25)

- md:eval\_args(\[1.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))`\], \[1.5, 0.45\])

### md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))`, ?J25)

- md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(5, 1))`, 0.45)

### md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, 0.5\], ?K25)

- md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, 0.5\], \[0.9, 0.5\])

### md:apply(mul, \[0.9, 0.5\], ?L25)

- md:apply(mul, \[0.9, 0.5\], 0.45)

### md:calculate(mul, \[0.9, 0.5\], ?M25)

- md:calculate(mul, \[0.9, 0.5\], 0.45)

### md:shortest(45, 2, ?N25)

- md:shortest(45, 2, 0.45)

### md:apply(sub, \[1.5, 0.45\], ?O25)

- md:apply(sub, \[1.5, 0.45\], 1.05)

### md:calculate(sub, \[1.5, 0.45\], ?P25)

- md:calculate(sub, \[1.5, 0.45\], 1.05)

### md:shortest(105, 2, ?Q25)

- md:shortest(105, 2, 1.05)

### md:apply(pow, \[1.05, 2\], ?R25)

- md:apply(pow, \[1.05, 2\], 1.1025)

### md:calculate(pow, \[1.05, 2\], ?S25)

- md:calculate(pow, \[1.05, 2\], 1.1025)

### md:shortest(11025, 4, ?T25)

- md:shortest(11025, 4, 1.1025)

### md:is(?X20, md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, 0.1, 1.5\]))

- md:is(0.7225, md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, 0.1, 1.5\]))

### md:eval(md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, 0.1, 1.5\]), ?U25)

- md:eval(md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, 0.1, 1.5\]), 0.7225)

### md:all\_native(\[0.5, 0.8, 0.1, 1.5\])

No.

### md:eval(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))), 2)`, ?V25)

- md:eval(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))), 2)`, 0.7225)

### md:eval\_args(\[`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1)))`, 2\], ?W25)

- md:eval\_args(\[`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1)))`, 2\], \[-0.85, 2\])

### md:eval(`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1)))`, ?X25)

- md:eval(`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1)))`, -0.85)

### md:eval\_args(\[0.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))`\], ?Y25)

- md:eval\_args(\[0.5, `mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))`\], \[0.5, 1.35\])

### md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))`, ?Z25)

- md:eval(`mul(add(decimal(8, 1), decimal(1, 1)), decimal(15, 1))`, 1.35)

### md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, 1.5\], ?A26)

- md:eval\_args(\[`add(decimal(8, 1), decimal(1, 1))`, 1.5\], \[0.9, 1.5\])

### md:apply(mul, \[0.9, 1.5\], ?B26)

- md:apply(mul, \[0.9, 1.5\], 1.35)

### md:calculate(mul, \[0.9, 1.5\], ?C26)

- md:calculate(mul, \[0.9, 1.5\], 1.35)

### md:shortest(135, 2, ?D26)

- md:shortest(135, 2, 1.35)

### md:apply(sub, \[0.5, 1.35\], ?E26)

- md:apply(sub, \[0.5, 1.35\], -0.85)

### md:calculate(sub, \[0.5, 1.35\], ?F26)

- md:calculate(sub, \[0.5, 1.35\], -0.85)

### md:shortest(-85, 2, ?G26)

- md:shortest(-85, 2, -0.85)

### md:apply(pow, \[-0.85, 2\], ?H26)

- md:apply(pow, \[-0.85, 2\], 0.7225)

### md:calculate(pow, \[-0.85, 2\], ?I26)

- md:calculate(pow, \[-0.85, 2\], 0.7225)

### md:shortest(7225, 4, ?J26)

- md:shortest(7225, 4, 0.7225)

### md:sum(\[0.0025, 0.0225, 0.7225, 1.1025\], ?S23)

- md:sum(\[0.0025, 0.0225, 0.7225, 1.1025\], 1.85)

### md:number(-0.1)

Yes.

### md:is(?X20, md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, -0.1, -1.5\]))

- md:is(0.2025, md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, -0.1, -1.5\]))

### md:eval(md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, -0.1, -1.5\]), ?K26)

- md:eval(md:native(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))), 2)`, \[-1.5, 0.8, -0.1, -1.5\]), 0.2025)

### md:all\_native(\[-1.5, 0.8, -0.1, -1.5\])

No.

### md:eval(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))), 2)`, ?L26)

- md:eval(`pow(sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))), 2)`, 0.2025)

### md:eval\_args(\[`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1)))`, 2\], ?M26)

- md:eval\_args(\[`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1)))`, 2\], \[-0.45, 2\])

### md:eval(`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1)))`, ?N26)

- md:eval(`sub(decimal(-15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1)))`, -0.45)

### md:eval\_args(\[-1.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))`\], ?O26)

- md:eval\_args(\[-1.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))`\], \[-1.5, -1.05\])

### md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))`, ?P26)

- md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-15, 1))`, -1.05)

### md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, -1.5\], ?Q26)

- md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, -1.5\], \[0.7, -1.5\])

### md:eval(`add(decimal(8, 1), decimal(-1, 1))`, ?R26)

- md:eval(`add(decimal(8, 1), decimal(-1, 1))`, 0.7)

### md:eval\_args(\[0.8, -0.1\], ?S26)

- md:eval\_args(\[0.8, -0.1\], \[0.8, -0.1\])

### md:apply(add, \[0.8, -0.1\], ?T26)

- md:apply(add, \[0.8, -0.1\], 0.7)

### md:calculate(add, \[0.8, -0.1\], ?U26)

- md:calculate(add, \[0.8, -0.1\], 0.7)

### md:shortest(7, 1, ?V26)

- md:shortest(7, 1, 0.7)

### md:apply(mul, \[0.7, -1.5\], ?W26)

- md:apply(mul, \[0.7, -1.5\], -1.05)

### md:calculate(mul, \[0.7, -1.5\], ?X26)

- md:calculate(mul, \[0.7, -1.5\], -1.05)

### md:shortest(-105, 2, ?Y26)

- md:shortest(-105, 2, -1.05)

### md:apply(sub, \[-1.5, -1.05\], ?Z26)

- md:apply(sub, \[-1.5, -1.05\], -0.45)

### md:calculate(sub, \[-1.5, -1.05\], ?A27)

- md:calculate(sub, \[-1.5, -1.05\], -0.45)

### md:apply(pow, \[-0.45, 2\], ?B27)

- md:apply(pow, \[-0.45, 2\], 0.2025)

### md:calculate(pow, \[-0.45, 2\], ?C27)

- md:calculate(pow, \[-0.45, 2\], 0.2025)

### md:shortest(2025, 4, ?D27)

- md:shortest(2025, 4, 0.2025)

### md:is(?X20, md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, -0.1, -0.5\]))

- md:is(0.0225, md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, -0.1, -0.5\]))

### md:eval(md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, -0.1, -0.5\]), ?E27)

- md:eval(md:native(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))), 2)`, \[-0.5, 0.8, -0.1, -0.5\]), 0.0225)

### md:all\_native(\[-0.5, 0.8, -0.1, -0.5\])

No.

### md:eval(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))), 2)`, ?F27)

- md:eval(`pow(sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))), 2)`, 0.0225)

### md:eval\_args(\[`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1)))`, 2\], ?G27)

- md:eval\_args(\[`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1)))`, 2\], \[-0.15, 2\])

### md:eval(`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1)))`, ?H27)

- md:eval(`sub(decimal(-5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1)))`, -0.15)

### md:eval\_args(\[-0.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))`\], ?I27)

- md:eval\_args(\[-0.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))`\], \[-0.5, -0.35\])

### md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))`, ?J27)

- md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(-5, 1))`, -0.35)

### md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, -0.5\], ?K27)

- md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, -0.5\], \[0.7, -0.5\])

### md:apply(mul, \[0.7, -0.5\], ?L27)

- md:apply(mul, \[0.7, -0.5\], -0.35)

### md:calculate(mul, \[0.7, -0.5\], ?M27)

- md:calculate(mul, \[0.7, -0.5\], -0.35)

### md:shortest(-35, 2, ?N27)

- md:shortest(-35, 2, -0.35)

### md:apply(sub, \[-0.5, -0.35\], ?O27)

- md:apply(sub, \[-0.5, -0.35\], -0.15)

### md:calculate(sub, \[-0.5, -0.35\], ?P27)

- md:calculate(sub, \[-0.5, -0.35\], -0.15)

### md:is(?X20, md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, -0.1, 0.5\]))

- md:is(1.3225, md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, -0.1, 0.5\]))

### md:eval(md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, -0.1, 0.5\]), ?Q27)

- md:eval(md:native(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))), 2)`, \[1.5, 0.8, -0.1, 0.5\]), 1.3225)

### md:all\_native(\[1.5, 0.8, -0.1, 0.5\])

No.

### md:eval(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))), 2)`, ?R27)

- md:eval(`pow(sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))), 2)`, 1.3225)

### md:eval\_args(\[`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1)))`, 2\], ?S27)

- md:eval\_args(\[`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1)))`, 2\], \[1.15, 2\])

### md:eval(`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1)))`, ?T27)

- md:eval(`sub(decimal(15, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1)))`, 1.15)

### md:eval\_args(\[1.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))`\], ?U27)

- md:eval\_args(\[1.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))`\], \[1.5, 0.35\])

### md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))`, ?V27)

- md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(5, 1))`, 0.35)

### md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, 0.5\], ?W27)

- md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, 0.5\], \[0.7, 0.5\])

### md:apply(mul, \[0.7, 0.5\], ?X27)

- md:apply(mul, \[0.7, 0.5\], 0.35)

### md:calculate(mul, \[0.7, 0.5\], ?Y27)

- md:calculate(mul, \[0.7, 0.5\], 0.35)

### md:shortest(35, 2, ?Z27)

- md:shortest(35, 2, 0.35)

### md:apply(sub, \[1.5, 0.35\], ?A28)

- md:apply(sub, \[1.5, 0.35\], 1.15)

### md:calculate(sub, \[1.5, 0.35\], ?B28)

- md:calculate(sub, \[1.5, 0.35\], 1.15)

### md:shortest(115, 2, ?C28)

- md:shortest(115, 2, 1.15)

### md:apply(pow, \[1.15, 2\], ?D28)

- md:apply(pow, \[1.15, 2\], 1.3225)

### md:calculate(pow, \[1.15, 2\], ?E28)

- md:calculate(pow, \[1.15, 2\], 1.3225)

### md:shortest(13225, 4, ?F28)

- md:shortest(13225, 4, 1.3225)

### md:is(?X20, md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, -0.1, 1.5\]))

- md:is(0.3025, md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, -0.1, 1.5\]))

### md:eval(md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, -0.1, 1.5\]), ?G28)

- md:eval(md:native(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))), 2)`, \[0.5, 0.8, -0.1, 1.5\]), 0.3025)

### md:all\_native(\[0.5, 0.8, -0.1, 1.5\])

No.

### md:eval(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))), 2)`, ?H28)

- md:eval(`pow(sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))), 2)`, 0.3025)

### md:eval\_args(\[`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1)))`, 2\], ?I28)

- md:eval\_args(\[`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1)))`, 2\], \[-0.55, 2\])

### md:eval(`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1)))`, ?J28)

- md:eval(`sub(decimal(5, 1), mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1)))`, -0.55)

### md:eval\_args(\[0.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))`\], ?K28)

- md:eval\_args(\[0.5, `mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))`\], \[0.5, 1.05\])

### md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))`, ?L28)

- md:eval(`mul(add(decimal(8, 1), decimal(-1, 1)), decimal(15, 1))`, 1.05)

### md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, 1.5\], ?M28)

- md:eval\_args(\[`add(decimal(8, 1), decimal(-1, 1))`, 1.5\], \[0.7, 1.5\])

### md:apply(mul, \[0.7, 1.5\], ?N28)

- md:apply(mul, \[0.7, 1.5\], 1.05)

### md:calculate(mul, \[0.7, 1.5\], ?O28)

- md:calculate(mul, \[0.7, 1.5\], 1.05)

### md:apply(sub, \[0.5, 1.05\], ?P28)

- md:apply(sub, \[0.5, 1.05\], -0.55)

### md:calculate(sub, \[0.5, 1.05\], ?Q28)

- md:calculate(sub, \[0.5, 1.05\], -0.55)

### md:shortest(-55, 2, ?R28)

- md:shortest(-55, 2, -0.55)

### md:apply(pow, \[-0.55, 2\], ?S28)

- md:apply(pow, \[-0.55, 2\], 0.3025)

### md:calculate(pow, \[-0.55, 2\], ?T28)

- md:calculate(pow, \[-0.55, 2\], 0.3025)

### md:shortest(3025, 4, ?U28)

- md:shortest(3025, 4, 0.3025)

### md:sum(\[0.0225, 0.2025, 0.3025, 1.3225\], ?S23)

- md:sum(\[0.0225, 0.2025, 0.3025, 1.3225\], 1.85)

### md:is(?X20, md:native(`pow(sub(2, mul(add(-2, 0), -1)), 2)`, \[2, -2, 0, -1\]))

- md:is(0, md:native(`pow(sub(2, mul(add(-2, 0), -1)), 2)`, \[2, -2, 0, -1\]))

### md:eval(md:native(`pow(sub(2, mul(add(-2, 0), -1)), 2)`, \[2, -2, 0, -1\]), ?V28)

- md:eval(md:native(`pow(sub(2, mul(add(-2, 0), -1)), 2)`, \[2, -2, 0, -1\]), 0)

### md:all\_native(\[2, -2, 0, -1\])

Yes.

### md:all\_native(\[0, -1\])

Yes.

### md:is(?X20, md:native(`pow(sub(0, mul(add(-2, 0), 0)), 2)`, \[0, -2, 0, 0\]))

- md:is(0, md:native(`pow(sub(0, mul(add(-2, 0), 0)), 2)`, \[0, -2, 0, 0\]))

### md:eval(md:native(`pow(sub(0, mul(add(-2, 0), 0)), 2)`, \[0, -2, 0, 0\]), ?W28)

- md:eval(md:native(`pow(sub(0, mul(add(-2, 0), 0)), 2)`, \[0, -2, 0, 0\]), 0)

### md:all\_native(\[0, -2, 0, 0\])

Yes.

### md:is(?X20, md:native(`pow(sub(-2, mul(add(-2, 0), 1)), 2)`, \[-2, -2, 0, 1\]))

- md:is(0, md:native(`pow(sub(-2, mul(add(-2, 0), 1)), 2)`, \[-2, -2, 0, 1\]))

### md:eval(md:native(`pow(sub(-2, mul(add(-2, 0), 1)), 2)`, \[-2, -2, 0, 1\]), ?X28)

- md:eval(md:native(`pow(sub(-2, mul(add(-2, 0), 1)), 2)`, \[-2, -2, 0, 1\]), 0)

### md:all\_native(\[-2, -2, 0, 1\])

Yes.

### md:sum(\[0, 0, 0\], ?S23)

- md:sum(\[0, 0, 0\], 0)

### md:is(?X20, md:native(`pow(sub(2, mul(add(-2, decimal(1, 1)), -1)), 2)`, \[2, -2, 0.1, -1\]))

- md:is(0.01, md:native(`pow(sub(2, mul(add(-2, decimal(1, 1)), -1)), 2)`, \[2, -2, 0.1, -1\]))

### md:eval(md:native(`pow(sub(2, mul(add(-2, decimal(1, 1)), -1)), 2)`, \[2, -2, 0.1, -1\]), ?Y28)

- md:eval(md:native(`pow(sub(2, mul(add(-2, decimal(1, 1)), -1)), 2)`, \[2, -2, 0.1, -1\]), 0.01)

### md:all\_native(\[2, -2, 0.1, -1\])

No.

### md:all\_native(\[0.1, -1\])

No.

### md:eval(`pow(sub(2, mul(add(-2, decimal(1, 1)), -1)), 2)`, ?Z28)

- md:eval(`pow(sub(2, mul(add(-2, decimal(1, 1)), -1)), 2)`, 0.01)

### md:eval\_args(\[`sub(2, mul(add(-2, decimal(1, 1)), -1))`, 2\], ?A29)

- md:eval\_args(\[`sub(2, mul(add(-2, decimal(1, 1)), -1))`, 2\], \[0.1, 2\])

### md:eval(`sub(2, mul(add(-2, decimal(1, 1)), -1))`, ?B29)

- md:eval(`sub(2, mul(add(-2, decimal(1, 1)), -1))`, 0.1)

### md:eval\_args(\[2, `mul(add(-2, decimal(1, 1)), -1)`\], ?C29)

- md:eval\_args(\[2, `mul(add(-2, decimal(1, 1)), -1)`\], \[2, 1.9\])

### md:eval(`mul(add(-2, decimal(1, 1)), -1)`, ?D29)

- md:eval(`mul(add(-2, decimal(1, 1)), -1)`, 1.9)

### md:eval\_args(\[`add(-2, decimal(1, 1))`, -1\], ?E29)

- md:eval\_args(\[`add(-2, decimal(1, 1))`, -1\], \[-1.9, -1\])

### md:eval(`add(-2, decimal(1, 1))`, ?F29)

- md:eval(`add(-2, decimal(1, 1))`, -1.9)

### md:eval\_args(\[-2, 0.1\], ?G29)

- md:eval\_args(\[-2, 0.1\], \[-2, 0.1\])

### md:apply(add, \[-2, 0.1\], ?H29)

- md:apply(add, \[-2, 0.1\], -1.9)

### md:calculate(add, \[-2, 0.1\], ?I29)

- md:calculate(add, \[-2, 0.1\], -1.9)

### md:shortest(-19, 1, ?J29)

- md:shortest(-19, 1, -1.9)

### md:apply(mul, \[-1.9, -1\], ?K29)

- md:apply(mul, \[-1.9, -1\], 1.9)

### md:calculate(mul, \[-1.9, -1\], ?L29)

- md:calculate(mul, \[-1.9, -1\], 1.9)

### md:shortest(19, 1, ?M29)

- md:shortest(19, 1, 1.9)

### md:apply(sub, \[2, 1.9\], ?N29)

- md:apply(sub, \[2, 1.9\], 0.1)

### md:calculate(sub, \[2, 1.9\], ?O29)

- md:calculate(sub, \[2, 1.9\], 0.1)

### md:shortest(1, 1, ?P29)

- md:shortest(1, 1, 0.1)

### md:apply(pow, \[0.1, 2\], ?Q29)

- md:apply(pow, \[0.1, 2\], 0.01)

### md:calculate(pow, \[0.1, 2\], ?R29)

- md:calculate(pow, \[0.1, 2\], 0.01)

### md:is(?X20, md:native(`pow(sub(0, mul(add(-2, decimal(1, 1)), 0)), 2)`, \[0, -2, 0.1, 0\]))

- md:is(0, md:native(`pow(sub(0, mul(add(-2, decimal(1, 1)), 0)), 2)`, \[0, -2, 0.1, 0\]))

### md:eval(md:native(`pow(sub(0, mul(add(-2, decimal(1, 1)), 0)), 2)`, \[0, -2, 0.1, 0\]), ?S29)

- md:eval(md:native(`pow(sub(0, mul(add(-2, decimal(1, 1)), 0)), 2)`, \[0, -2, 0.1, 0\]), 0)

### md:all\_native(\[0, -2, 0.1, 0\])

No.

### md:all\_native(\[0.1, 0\])

No.

### md:eval(`pow(sub(0, mul(add(-2, decimal(1, 1)), 0)), 2)`, ?T29)

- md:eval(`pow(sub(0, mul(add(-2, decimal(1, 1)), 0)), 2)`, 0)

### md:eval\_args(\[`sub(0, mul(add(-2, decimal(1, 1)), 0))`, 2\], ?U29)

- md:eval\_args(\[`sub(0, mul(add(-2, decimal(1, 1)), 0))`, 2\], \[0, 2\])

### md:eval(`sub(0, mul(add(-2, decimal(1, 1)), 0))`, ?V29)

- md:eval(`sub(0, mul(add(-2, decimal(1, 1)), 0))`, 0)

### md:eval\_args(\[0, `mul(add(-2, decimal(1, 1)), 0)`\], ?W29)

- md:eval\_args(\[0, `mul(add(-2, decimal(1, 1)), 0)`\], \[0, 0\])

### md:eval(`mul(add(-2, decimal(1, 1)), 0)`, ?X29)

- md:eval(`mul(add(-2, decimal(1, 1)), 0)`, 0)

### md:eval\_args(\[`add(-2, decimal(1, 1))`, 0\], ?Y29)

- md:eval\_args(\[`add(-2, decimal(1, 1))`, 0\], \[-1.9, 0\])

### md:apply(mul, \[-1.9, 0\], ?Z29)

- md:apply(mul, \[-1.9, 0\], 0)

### md:calculate(mul, \[-1.9, 0\], ?A30)

- md:calculate(mul, \[-1.9, 0\], 0)

### md:apply(sub, \[0, 0\], ?B30)

- md:apply(sub, \[0, 0\], 0)

### md:calculate(sub, \[0, 0\], ?C30)

- md:calculate(sub, \[0, 0\], 0)

### md:apply(pow, \[0, 2\], ?D30)

- md:apply(pow, \[0, 2\], 0)

### md:calculate(pow, \[0, 2\], ?E30)

- md:calculate(pow, \[0, 2\], 0)

### md:is(?X20, md:native(`pow(sub(-2, mul(add(-2, decimal(1, 1)), 1)), 2)`, \[-2, -2, 0.1, 1\]))

- md:is(0.01, md:native(`pow(sub(-2, mul(add(-2, decimal(1, 1)), 1)), 2)`, \[-2, -2, 0.1, 1\]))

### md:eval(md:native(`pow(sub(-2, mul(add(-2, decimal(1, 1)), 1)), 2)`, \[-2, -2, 0.1, 1\]), ?F30)

- md:eval(md:native(`pow(sub(-2, mul(add(-2, decimal(1, 1)), 1)), 2)`, \[-2, -2, 0.1, 1\]), 0.01)

### md:all\_native(\[-2, -2, 0.1, 1\])

No.

### md:all\_native(\[0.1, 1\])

No.

### md:eval(`pow(sub(-2, mul(add(-2, decimal(1, 1)), 1)), 2)`, ?G30)

- md:eval(`pow(sub(-2, mul(add(-2, decimal(1, 1)), 1)), 2)`, 0.01)

### md:eval\_args(\[`sub(-2, mul(add(-2, decimal(1, 1)), 1))`, 2\], ?H30)

- md:eval\_args(\[`sub(-2, mul(add(-2, decimal(1, 1)), 1))`, 2\], \[-0.1, 2\])

### md:eval(`sub(-2, mul(add(-2, decimal(1, 1)), 1))`, ?I30)

- md:eval(`sub(-2, mul(add(-2, decimal(1, 1)), 1))`, -0.1)

### md:eval\_args(\[-2, `mul(add(-2, decimal(1, 1)), 1)`\], ?J30)

- md:eval\_args(\[-2, `mul(add(-2, decimal(1, 1)), 1)`\], \[-2, -1.9\])

### md:eval(`mul(add(-2, decimal(1, 1)), 1)`, ?K30)

- md:eval(`mul(add(-2, decimal(1, 1)), 1)`, -1.9)

### md:eval\_args(\[`add(-2, decimal(1, 1))`, 1\], ?L30)

- md:eval\_args(\[`add(-2, decimal(1, 1))`, 1\], \[-1.9, 1\])

### md:apply(mul, \[-1.9, 1\], ?M30)

- md:apply(mul, \[-1.9, 1\], -1.9)

### md:calculate(mul, \[-1.9, 1\], ?N30)

- md:calculate(mul, \[-1.9, 1\], -1.9)

### md:apply(sub, \[-2, -1.9\], ?O30)

- md:apply(sub, \[-2, -1.9\], -0.1)

### md:calculate(sub, \[-2, -1.9\], ?P30)

- md:calculate(sub, \[-2, -1.9\], -0.1)

### md:sum(\[0, 0.01, 0.01\], ?S23)

- md:sum(\[0, 0.01, 0.01\], 0.02)

### md:is(?X20, md:native(`pow(sub(2, mul(add(-2, decimal(-1, 1)), -1)), 2)`, \[2, -2, -0.1, -1\]))

- md:is(0.01, md:native(`pow(sub(2, mul(add(-2, decimal(-1, 1)), -1)), 2)`, \[2, -2, -0.1, -1\]))

### md:eval(md:native(`pow(sub(2, mul(add(-2, decimal(-1, 1)), -1)), 2)`, \[2, -2, -0.1, -1\]), ?Q30)

- md:eval(md:native(`pow(sub(2, mul(add(-2, decimal(-1, 1)), -1)), 2)`, \[2, -2, -0.1, -1\]), 0.01)

### md:all\_native(\[2, -2, -0.1, -1\])

No.

### md:all\_native(\[-0.1, -1\])

No.

### md:eval(`pow(sub(2, mul(add(-2, decimal(-1, 1)), -1)), 2)`, ?R30)

- md:eval(`pow(sub(2, mul(add(-2, decimal(-1, 1)), -1)), 2)`, 0.01)

### md:eval\_args(\[`sub(2, mul(add(-2, decimal(-1, 1)), -1))`, 2\], ?S30)

- md:eval\_args(\[`sub(2, mul(add(-2, decimal(-1, 1)), -1))`, 2\], \[-0.1, 2\])

### md:eval(`sub(2, mul(add(-2, decimal(-1, 1)), -1))`, ?T30)

- md:eval(`sub(2, mul(add(-2, decimal(-1, 1)), -1))`, -0.1)

### md:eval\_args(\[2, `mul(add(-2, decimal(-1, 1)), -1)`\], ?U30)

- md:eval\_args(\[2, `mul(add(-2, decimal(-1, 1)), -1)`\], \[2, 2.1\])

### md:eval(`mul(add(-2, decimal(-1, 1)), -1)`, ?V30)

- md:eval(`mul(add(-2, decimal(-1, 1)), -1)`, 2.1)

### md:eval\_args(\[`add(-2, decimal(-1, 1))`, -1\], ?W30)

- md:eval\_args(\[`add(-2, decimal(-1, 1))`, -1\], \[-2.1, -1\])

### md:eval(`add(-2, decimal(-1, 1))`, ?X30)

- md:eval(`add(-2, decimal(-1, 1))`, -2.1)

### md:eval\_args(\[-2, -0.1\], ?Y30)

- md:eval\_args(\[-2, -0.1\], \[-2, -0.1\])

### md:apply(add, \[-2, -0.1\], ?Z30)

- md:apply(add, \[-2, -0.1\], -2.1)

### md:calculate(add, \[-2, -0.1\], ?A31)

- md:calculate(add, \[-2, -0.1\], -2.1)

### md:shortest(-21, 1, ?B31)

- md:shortest(-21, 1, -2.1)

### md:apply(mul, \[-2.1, -1\], ?C31)

- md:apply(mul, \[-2.1, -1\], 2.1)

### md:calculate(mul, \[-2.1, -1\], ?D31)

- md:calculate(mul, \[-2.1, -1\], 2.1)

### md:shortest(21, 1, ?E31)

- md:shortest(21, 1, 2.1)

### md:apply(sub, \[2, 2.1\], ?F31)

- md:apply(sub, \[2, 2.1\], -0.1)

### md:calculate(sub, \[2, 2.1\], ?G31)

- md:calculate(sub, \[2, 2.1\], -0.1)

### md:is(?X20, md:native(`pow(sub(0, mul(add(-2, decimal(-1, 1)), 0)), 2)`, \[0, -2, -0.1, 0\]))

- md:is(0, md:native(`pow(sub(0, mul(add(-2, decimal(-1, 1)), 0)), 2)`, \[0, -2, -0.1, 0\]))

### md:eval(md:native(`pow(sub(0, mul(add(-2, decimal(-1, 1)), 0)), 2)`, \[0, -2, -0.1, 0\]), ?H31)

- md:eval(md:native(`pow(sub(0, mul(add(-2, decimal(-1, 1)), 0)), 2)`, \[0, -2, -0.1, 0\]), 0)

### md:all\_native(\[0, -2, -0.1, 0\])

No.

### md:all\_native(\[-0.1, 0\])

No.

### md:eval(`pow(sub(0, mul(add(-2, decimal(-1, 1)), 0)), 2)`, ?I31)

- md:eval(`pow(sub(0, mul(add(-2, decimal(-1, 1)), 0)), 2)`, 0)

### md:eval\_args(\[`sub(0, mul(add(-2, decimal(-1, 1)), 0))`, 2\], ?J31)

- md:eval\_args(\[`sub(0, mul(add(-2, decimal(-1, 1)), 0))`, 2\], \[0, 2\])

### md:eval(`sub(0, mul(add(-2, decimal(-1, 1)), 0))`, ?K31)

- md:eval(`sub(0, mul(add(-2, decimal(-1, 1)), 0))`, 0)

### md:eval\_args(\[0, `mul(add(-2, decimal(-1, 1)), 0)`\], ?L31)

- md:eval\_args(\[0, `mul(add(-2, decimal(-1, 1)), 0)`\], \[0, 0\])

### md:eval(`mul(add(-2, decimal(-1, 1)), 0)`, ?M31)

- md:eval(`mul(add(-2, decimal(-1, 1)), 0)`, 0)

### md:eval\_args(\[`add(-2, decimal(-1, 1))`, 0\], ?N31)

- md:eval\_args(\[`add(-2, decimal(-1, 1))`, 0\], \[-2.1, 0\])

### md:apply(mul, \[-2.1, 0\], ?O31)

- md:apply(mul, \[-2.1, 0\], 0)

### md:calculate(mul, \[-2.1, 0\], ?P31)

- md:calculate(mul, \[-2.1, 0\], 0)

### md:is(?X20, md:native(`pow(sub(-2, mul(add(-2, decimal(-1, 1)), 1)), 2)`, \[-2, -2, -0.1, 1\]))

- md:is(0.01, md:native(`pow(sub(-2, mul(add(-2, decimal(-1, 1)), 1)), 2)`, \[-2, -2, -0.1, 1\]))

### md:eval(md:native(`pow(sub(-2, mul(add(-2, decimal(-1, 1)), 1)), 2)`, \[-2, -2, -0.1, 1\]), ?Q31)

- md:eval(md:native(`pow(sub(-2, mul(add(-2, decimal(-1, 1)), 1)), 2)`, \[-2, -2, -0.1, 1\]), 0.01)

### md:all\_native(\[-2, -2, -0.1, 1\])

No.

### md:all\_native(\[-0.1, 1\])

No.

### md:eval(`pow(sub(-2, mul(add(-2, decimal(-1, 1)), 1)), 2)`, ?R31)

- md:eval(`pow(sub(-2, mul(add(-2, decimal(-1, 1)), 1)), 2)`, 0.01)

### md:eval\_args(\[`sub(-2, mul(add(-2, decimal(-1, 1)), 1))`, 2\], ?S31)

- md:eval\_args(\[`sub(-2, mul(add(-2, decimal(-1, 1)), 1))`, 2\], \[0.1, 2\])

### md:eval(`sub(-2, mul(add(-2, decimal(-1, 1)), 1))`, ?T31)

- md:eval(`sub(-2, mul(add(-2, decimal(-1, 1)), 1))`, 0.1)

### md:eval\_args(\[-2, `mul(add(-2, decimal(-1, 1)), 1)`\], ?U31)

- md:eval\_args(\[-2, `mul(add(-2, decimal(-1, 1)), 1)`\], \[-2, -2.1\])

### md:eval(`mul(add(-2, decimal(-1, 1)), 1)`, ?V31)

- md:eval(`mul(add(-2, decimal(-1, 1)), 1)`, -2.1)

### md:eval\_args(\[`add(-2, decimal(-1, 1))`, 1\], ?W31)

- md:eval\_args(\[`add(-2, decimal(-1, 1))`, 1\], \[-2.1, 1\])

### md:apply(mul, \[-2.1, 1\], ?X31)

- md:apply(mul, \[-2.1, 1\], -2.1)

### md:calculate(mul, \[-2.1, 1\], ?Y31)

- md:calculate(mul, \[-2.1, 1\], -2.1)

### md:apply(sub, \[-2, -2.1\], ?Z31)

- md:apply(sub, \[-2, -2.1\], 0.1)

### md:calculate(sub, \[-2, -2.1\], ?A32)

- md:calculate(sub, \[-2, -2.1\], 0.1)

### md:added(\[0, 0.01, 0.01\], 0, none, ?B32)

- md:added(\[0, 0.01, 0.01\], 0, none, 0.02)

### md:run(sum, \[0, 0.01, 0.01\], ?C32, ?D32)

No answers.

### md:added(\[0.01, 0.01\], 0, none, ?E32)

- md:added(\[0.01, 0.01\], 0, none, 0.02)

### md:run(sum, \[0.01, 0.01\], ?F32, ?G32)

No answers.

### md:number(0.01)

Yes.

### md:exactly(0, 0.01, ?H32)

- md:exactly(0, 0.01, 0.01)

### md:calculate(add, \[0, 0.01\], ?I32)

- md:calculate(add, \[0, 0.01\], 0.01)

### md:added(\[0.01\], 0.01, none, ?J32)

- md:added(\[0.01\], 0.01, none, 0.02)

### md:run(sum, \[0.01\], ?K32, ?L32)

No answers.

### md:exactly(0.01, 0.01, ?M32)

- md:exactly(0.01, 0.01, 0.02)

### md:calculate(add, \[0.01, 0.01\], ?N32)

- md:calculate(add, \[0.01, 0.01\], 0.02)

### md:shortest(2, 2, ?O32)

- md:shortest(2, 2, 0.02)

### md:added("\[\]", 0.02, none, ?P32)

- md:added("\[\]", 0.02, none, 0.02)

### md:added(\[0, 0, 0\], 0, none, ?Q32)

- md:added(\[0, 0, 0\], 0, none, 0)

### md:run(sum, \[0, 0, 0\], ?R32, ?S32)

No answers.

### md:added(\[0.0225, 0.2025, 0.3025, 1.3225\], 0, none, ?T32)

- md:added(\[0.0225, 0.2025, 0.3025, 1.3225\], 0, none, 1.85)

### md:run(sum, \[0.0225, 0.2025, 0.3025, 1.3225\], ?U32, ?V32)

No answers.

### md:number(0.0225)

Yes.

### md:exactly(0, 0.0225, ?W32)

- md:exactly(0, 0.0225, 0.0225)

### md:calculate(add, \[0, 0.0225\], ?X32)

- md:calculate(add, \[0, 0.0225\], 0.0225)

### md:added(\[0.2025, 0.3025, 1.3225\], 0.0225, none, ?Y32)

- md:added(\[0.2025, 0.3025, 1.3225\], 0.0225, none, 1.85)

### md:run(sum, \[0.2025, 0.3025, 1.3225\], ?Z32, ?A33)

No answers.

### md:number(0.2025)

Yes.

### md:exactly(0.0225, 0.2025, ?B33)

- md:exactly(0.0225, 0.2025, 0.225)

### md:calculate(add, \[0.0225, 0.2025\], ?C33)

- md:calculate(add, \[0.0225, 0.2025\], 0.225)

### md:shortest(2250, 4, ?D33)

- md:shortest(2250, 4, 0.225)

### md:shortest(225, 3, ?E33)

- md:shortest(225, 3, 0.225)

### md:added(\[0.3025, 1.3225\], 0.225, none, ?F33)

- md:added(\[0.3025, 1.3225\], 0.225, none, 1.85)

### md:run(sum, \[0.3025, 1.3225\], ?G33, ?H33)

No answers.

### md:number(0.3025)

Yes.

### md:exactly(0.225, 0.3025, ?I33)

- md:exactly(0.225, 0.3025, 0.5275)

### md:calculate(add, \[0.225, 0.3025\], ?J33)

- md:calculate(add, \[0.225, 0.3025\], 0.5275)

### md:shortest(5275, 4, ?K33)

- md:shortest(5275, 4, 0.5275)

### md:added(\[1.3225\], 0.5275, none, ?L33)

- md:added(\[1.3225\], 0.5275, none, 1.85)

### md:run(sum, \[1.3225\], ?M33, ?N33)

No answers.

### md:number(1.3225)

Yes.

### md:exactly(0.5275, 1.3225, ?O33)

- md:exactly(0.5275, 1.3225, 1.85)

### md:calculate(add, \[0.5275, 1.3225\], ?P33)

- md:calculate(add, \[0.5275, 1.3225\], 1.85)

### md:shortest(18500, 4, ?Q33)

- md:shortest(18500, 4, 1.85)

### md:shortest(1850, 3, ?R33)

- md:shortest(1850, 3, 1.85)

### md:shortest(185, 2, ?S33)

- md:shortest(185, 2, 1.85)

### md:added("\[\]", 1.85, none, ?T33)

- md:added("\[\]", 1.85, none, 1.85)

### md:added(\[0.0025, 0.0225, 0.7225, 1.1025\], 0, none, ?U33)

- md:added(\[0.0025, 0.0225, 0.7225, 1.1025\], 0, none, 1.85)

### md:run(sum, \[0.0025, 0.0225, 0.7225, 1.1025\], ?V33, ?W33)

No answers.

### md:number(0.0025)

Yes.

### md:exactly(0, 0.0025, ?X33)

- md:exactly(0, 0.0025, 0.0025)

### md:calculate(add, \[0, 0.0025\], ?Y33)

- md:calculate(add, \[0, 0.0025\], 0.0025)

### md:added(\[0.0225, 0.7225, 1.1025\], 0.0025, none, ?Z33)

- md:added(\[0.0225, 0.7225, 1.1025\], 0.0025, none, 1.85)

### md:run(sum, \[0.0225, 0.7225, 1.1025\], ?A34, ?B34)

No answers.

### md:exactly(0.0025, 0.0225, ?C34)

- md:exactly(0.0025, 0.0225, 0.025)

### md:calculate(add, \[0.0025, 0.0225\], ?D34)

- md:calculate(add, \[0.0025, 0.0225\], 0.025)

### md:shortest(250, 4, ?E34)

- md:shortest(250, 4, 0.025)

### md:shortest(25, 3, ?F34)

- md:shortest(25, 3, 0.025)

### md:added(\[0.7225, 1.1025\], 0.025, none, ?G34)

- md:added(\[0.7225, 1.1025\], 0.025, none, 1.85)

### md:run(sum, \[0.7225, 1.1025\], ?H34, ?I34)

No answers.

### md:number(0.7225)

Yes.

### md:exactly(0.025, 0.7225, ?J34)

- md:exactly(0.025, 0.7225, 0.7475)

### md:calculate(add, \[0.025, 0.7225\], ?K34)

- md:calculate(add, \[0.025, 0.7225\], 0.7475)

### md:shortest(7475, 4, ?L34)

- md:shortest(7475, 4, 0.7475)

### md:added(\[1.1025\], 0.7475, none, ?M34)

- md:added(\[1.1025\], 0.7475, none, 1.85)

### md:run(sum, \[1.1025\], ?N34, ?O34)

No answers.

### md:number(1.1025)

Yes.

### md:exactly(0.7475, 1.1025, ?P34)

- md:exactly(0.7475, 1.1025, 1.85)

### md:calculate(add, \[0.7475, 1.1025\], ?Q34)

- md:calculate(add, \[0.7475, 1.1025\], 1.85)

### md:added(\[0.01, 0.09, 0.49, 1.21\], 0, none, ?R34)

- md:added(\[0.01, 0.09, 0.49, 1.21\], 0, none, 1.8)

### md:run(sum, \[0.01, 0.09, 0.49, 1.21\], ?S34, ?T34)

No answers.

### md:added(\[0.09, 0.49, 1.21\], 0.01, none, ?U34)

- md:added(\[0.09, 0.49, 1.21\], 0.01, none, 1.8)

### md:run(sum, \[0.09, 0.49, 1.21\], ?V34, ?W34)

No answers.

### md:number(0.09)

Yes.

### md:exactly(0.01, 0.09, ?X34)

- md:exactly(0.01, 0.09, 0.1)

### md:calculate(add, \[0.01, 0.09\], ?Y34)

- md:calculate(add, \[0.01, 0.09\], 0.1)

### md:shortest(10, 2, ?Z34)

- md:shortest(10, 2, 0.1)

### md:added(\[0.49, 1.21\], 0.1, none, ?A35)

- md:added(\[0.49, 1.21\], 0.1, none, 1.8)

### md:run(sum, \[0.49, 1.21\], ?B35, ?C35)

No answers.

### md:number(0.49)

Yes.

### md:exactly(0.1, 0.49, ?D35)

- md:exactly(0.1, 0.49, 0.59)

### md:calculate(add, \[0.1, 0.49\], ?E35)

- md:calculate(add, \[0.1, 0.49\], 0.59)

### md:shortest(59, 2, ?F35)

- md:shortest(59, 2, 0.59)

### md:added(\[1.21\], 0.59, none, ?G35)

- md:added(\[1.21\], 0.59, none, 1.8)

### md:run(sum, \[1.21\], ?H35, ?I35)

No answers.

### md:number(1.21)

Yes.

### md:exactly(0.59, 1.21, ?J35)

- md:exactly(0.59, 1.21, 1.8)

### md:calculate(add, \[0.59, 1.21\], ?K35)

- md:calculate(add, \[0.59, 1.21\], 1.8)

### md:shortest(180, 2, ?L35)

- md:shortest(180, 2, 1.8)

### md:shortest(18, 1, ?M35)

- md:shortest(18, 1, 1.8)

### md:added("\[\]", 1.8, none, ?N35)

- md:added("\[\]", 1.8, none, 1.8)

### set(demo)

Yes.

### check 1 fails(?O35, ?P35, ?Q35, ?R35)

No answers.

### check 1 holds(demo, 0.8, 1.5, 0.64)

Yes.

### check 1 holds(declining, -2, 3, 1)

Yes.

### check 2 holds(?S35, ?T35)

- check 2 holds(single, too few points)
- check 2 holds(vertical, all above each other)
- check 2 holds(constant, all at the same height)

### fit(single, ?U35, ?V35, ?W35)

No answers.

### md:count("\[\]", ?X35)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### fit(vertical, ?U35, ?V35, ?W35)

No answers.

### fit(constant, ?U35, ?V35, ?W35)

No answers.

### check 2 fails(?Y35, ?Z35)

No answers.

### check 2 holds(single, too few points)

Yes.

### check 2 holds(vertical, all above each other)

Yes.

### check 2 holds(constant, all at the same height)

Yes.

### fit(demo, 0.8, 1.5, 0.64)

Yes.

### fit(declining, -2, 3, 1)

Yes.

### rejected(single, too few points)

Yes.

### rejected(vertical, all above each other)

Yes.

### rejected(single, all above each other)

No.

### rejected(single, all at the same height)

No.

### rejected(constant, all at the same height)

Yes.

### md:added(\[2\], 0, none, 2)

Yes.

### md:added("\[\]", 2, none, 2)

Yes.

### md:added(\[1\], 0, none, 1)

Yes.

### md:added("\[\]", 1, none, 1)

Yes.

### md:added(\[2, 2\], 0, none, 4)

Yes.

### md:added(\[2\], 2, none, 4)

Yes.

### md:added("\[\]", 4, none, 4)

Yes.

### md:added(\[0, 1\], 0, none, 1)

Yes.

### md:added(\[2, 3\], 0, none, 5)

Yes.

### md:added(\[3\], 2, none, 5)

Yes.

### md:added("\[\]", 5, none, 5)

Yes.

### md:added(\[1, 1\], 0, none, 2)

Yes.

### md:added(\[1\], 1, none, 2)

Yes.

### md:added(\[-1, 1, 3\], 0, none, 3)

Yes.

### md:added(\[1, 3\], -1, none, 3)

Yes.

### md:added(\[3\], 0, none, 3)

Yes.

### md:added("\[\]", 3, none, 3)

Yes.

### md:added(\[0, 1, 2\], 0, none, 3)

Yes.

### md:added(\[1, 2\], 0, none, 3)

Yes.

### md:added(\[2\], 1, none, 3)

Yes.

### md:added(\[2, 3, 4, 5\], 0, none, 14)

Yes.

### md:added(\[3, 4, 5\], 2, none, 14)

Yes.

### md:added(\[4, 5\], 5, none, 14)

Yes.

### md:added(\[5\], 9, none, 14)

Yes.

### md:added("\[\]", 14, none, 14)

Yes.

### md:added(\[1, 2, 3, 4\], 0, none, 10)

Yes.

### md:added(\[2, 3, 4\], 1, none, 10)

Yes.

### md:added(\[3, 4\], 3, none, 10)

Yes.

### md:added(\[4\], 6, none, 10)

Yes.

### md:added("\[\]", 10, none, 10)

Yes.

### md:added(\[0\], 0, none, 0)

Yes.

### md:added("\[\]", 0, none, 0)

Yes.

### md:added(\[0.25, 0.25\], 0, none, 0.5)

Yes.

### md:added(\[0.25\], 0.25, none, 0.5)

Yes.

### md:added("\[\]", 0.5, none, 0.5)

Yes.

### md:added(\[0, 0\], 0, none, 0)

Yes.

### md:added(\[-2, -2, 0\], 0, none, -4)

Yes.

### md:added(\[-2, 0\], -2, none, -4)

Yes.

### md:added(\[0\], -4, none, -4)

Yes.

### md:added("\[\]", -4, none, -4)

Yes.

### md:added(\[0, 4, 4\], 0, none, 8)

Yes.

### md:added(\[4, 4\], 0, none, 8)

Yes.

### md:added(\[4\], 4, none, 8)

Yes.

### md:added("\[\]", 8, none, 8)

Yes.

### md:added(\[0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[0.25, 0.75, 0.75, 2.25\], 0, none, 4)

Yes.

### md:added(\[0.75, 0.75, 2.25\], 0.25, none, 4)

Yes.

### md:added(\[0.75, 2.25\], 1, none, 4)

Yes.

### md:added(\[2.25\], 1.75, none, 4)

Yes.

### md:added(\[0.25, 0.25, 2.25, 2.25\], 0, none, 5)

Yes.

### md:added(\[0.25, 2.25, 2.25\], 0.25, none, 5)

Yes.

### md:added(\[2.25, 2.25\], 0.5, none, 5)

Yes.

### md:added(\[2.25\], 2.75, none, 5)

Yes.

### md:added(\[0, 0.01, 0.01\], 0, none, 0.02)

Yes.

### md:added(\[0.01, 0.01\], 0, none, 0.02)

Yes.

### md:added(\[0.01\], 0.01, none, 0.02)

Yes.

### md:added("\[\]", 0.02, none, 0.02)

Yes.

### md:added(\[0, 0, 0\], 0, none, 0)

Yes.

### md:added(\[0.0225, 0.2025, 0.3025, 1.3225\], 0, none, 1.85)

Yes.

### md:added(\[0.2025, 0.3025, 1.3225\], 0.0225, none, 1.85)

Yes.

### md:added(\[0.3025, 1.3225\], 0.225, none, 1.85)

Yes.

### md:added(\[1.3225\], 0.5275, none, 1.85)

Yes.

### md:added("\[\]", 1.85, none, 1.85)

Yes.

### md:added(\[0.0025, 0.0225, 0.7225, 1.1025\], 0, none, 1.85)

Yes.

### md:added(\[0.0225, 0.7225, 1.1025\], 0.0025, none, 1.85)

Yes.

### md:added(\[0.7225, 1.1025\], 0.025, none, 1.85)

Yes.

### md:added(\[1.1025\], 0.7475, none, 1.85)

Yes.

### md:added(\[0.01, 0.09, 0.49, 1.21\], 0, none, 1.8)

Yes.

### md:added(\[0.09, 0.49, 1.21\], 0.01, none, 1.8)

Yes.

### md:added(\[0.49, 1.21\], 0.1, none, 1.8)

Yes.

### md:added(\[1.21\], 0.59, none, 1.8)

Yes.

### md:added("\[\]", 1.8, none, 1.8)

Yes.
