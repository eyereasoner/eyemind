# Proof in Logic Markdown

## Answers

### walk(?network)

- walk(six)

### problem(?network, ?what)

- problem(chain, odd point)
- problem(triangles, not connected)

### lines(?network, ?a, ?number)

- lines(six, 1, 4)
- lines(six, 2, 4)
- lines(six, 3, 4)
- lines(six, 4, 4)
- lines(chain, 1, 1)
- lines(chain, 2, 2)
- lines(triangles, 1, 2)
- lines(triangles, 2, 2)
- lines(triangles, 3, 2)
- lines(triangles, 4, 2)
- lines(triangles, 5, 2)
- lines(triangles, 6, 2)
- lines(six, 5, 2)
- lines(six, 6, 4)
- lines(chain, 3, 1)

## Check results

### walk(?network)

- [x] walk(six)

### start(?network, ?a)

- [x] start(six, 1)
- [x] start(chain, 1)
- [x] start(triangles, 1)

## Steps

### question 1(six)

Clause 33, line 93:

?network = six

- walk(six)

### walk(six)

Clause 31, line 78:

?network = six, ?a = 1, ?b = 2, ?what = ?A, `List0` = "\[\]", `Total0` = 0

- start(six, 1)
- joined(six, 1, 2)
- every ?A for problem(six, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### joined(six, 1, 2)

Clause 23, line 40:

?network = six, ?a = 1, ?b = 2

- line(six, 1, 2)

### joined(six, 1, 3)

Clause 23, line 40:

?network = six, ?a = 1, ?b = 3

- line(six, 1, 3)

### joined(six, 1, 5)

Clause 23, line 40:

?network = six, ?a = 1, ?b = 5

- line(six, 1, 5)

### joined(six, 1, 6)

Clause 23, line 40:

?network = six, ?a = 1, ?b = 6

- line(six, 1, 6)

### joined(six, 2, 3)

Clause 23, line 40:

?network = six, ?a = 2, ?b = 3

- line(six, 2, 3)

### joined(six, 2, 4)

Clause 23, line 40:

?network = six, ?a = 2, ?b = 4

- line(six, 2, 4)

### joined(six, 2, 6)

Clause 23, line 40:

?network = six, ?a = 2, ?b = 6

- line(six, 2, 6)

### joined(six, 3, 4)

Clause 23, line 40:

?network = six, ?a = 3, ?b = 4

- line(six, 3, 4)

### joined(six, 3, 6)

Clause 23, line 40:

?network = six, ?a = 3, ?b = 6

- line(six, 3, 6)

### joined(six, 4, 5)

Clause 23, line 40:

?network = six, ?a = 4, ?b = 5

- line(six, 4, 5)

### joined(six, 4, 6)

Clause 23, line 40:

?network = six, ?a = 4, ?b = 6

- line(six, 4, 6)

### joined(chain, 1, 2)

Clause 23, line 40:

?network = chain, ?a = 1, ?b = 2

- line(chain, 1, 2)

### joined(chain, 2, 3)

Clause 23, line 40:

?network = chain, ?a = 2, ?b = 3

- line(chain, 2, 3)

### joined(triangles, 1, 2)

Clause 23, line 40:

?network = triangles, ?a = 1, ?b = 2

- line(triangles, 1, 2)

### joined(triangles, 2, 3)

Clause 23, line 40:

?network = triangles, ?a = 2, ?b = 3

- line(triangles, 2, 3)

### joined(triangles, 3, 1)

Clause 23, line 40:

?network = triangles, ?a = 3, ?b = 1

- line(triangles, 3, 1)

### joined(triangles, 4, 5)

Clause 23, line 40:

?network = triangles, ?a = 4, ?b = 5

- line(triangles, 4, 5)

### joined(triangles, 5, 6)

Clause 23, line 40:

?network = triangles, ?a = 5, ?b = 6

- line(triangles, 5, 6)

### joined(triangles, 6, 4)

Clause 23, line 40:

?network = triangles, ?a = 6, ?b = 4

- line(triangles, 6, 4)

### joined(six, 2, 1)

Clause 24, line 44:

?network = six, ?a = 1, ?b = 2

- line(six, 1, 2)

### joined(six, 3, 1)

Clause 24, line 44:

?network = six, ?a = 1, ?b = 3

- line(six, 1, 3)

### joined(six, 5, 1)

Clause 24, line 44:

?network = six, ?a = 1, ?b = 5

- line(six, 1, 5)

### joined(six, 6, 1)

Clause 24, line 44:

?network = six, ?a = 1, ?b = 6

- line(six, 1, 6)

### joined(six, 3, 2)

Clause 24, line 44:

?network = six, ?a = 2, ?b = 3

- line(six, 2, 3)

### joined(six, 4, 2)

Clause 24, line 44:

?network = six, ?a = 2, ?b = 4

- line(six, 2, 4)

### joined(six, 6, 2)

Clause 24, line 44:

?network = six, ?a = 2, ?b = 6

- line(six, 2, 6)

### joined(six, 4, 3)

Clause 24, line 44:

?network = six, ?a = 3, ?b = 4

- line(six, 3, 4)

### joined(six, 6, 3)

Clause 24, line 44:

?network = six, ?a = 3, ?b = 6

- line(six, 3, 6)

### joined(six, 5, 4)

Clause 24, line 44:

?network = six, ?a = 4, ?b = 5

- line(six, 4, 5)

### joined(six, 6, 4)

Clause 24, line 44:

?network = six, ?a = 4, ?b = 6

- line(six, 4, 6)

### joined(chain, 2, 1)

Clause 24, line 44:

?network = chain, ?a = 1, ?b = 2

- line(chain, 1, 2)

### joined(chain, 3, 2)

Clause 24, line 44:

?network = chain, ?a = 2, ?b = 3

- line(chain, 2, 3)

### joined(triangles, 2, 1)

Clause 24, line 44:

?network = triangles, ?a = 1, ?b = 2

- line(triangles, 1, 2)

### joined(triangles, 3, 2)

Clause 24, line 44:

?network = triangles, ?a = 2, ?b = 3

- line(triangles, 2, 3)

### joined(triangles, 1, 3)

Clause 24, line 44:

?network = triangles, ?a = 3, ?b = 1

- line(triangles, 3, 1)

### joined(triangles, 5, 4)

Clause 24, line 44:

?network = triangles, ?a = 4, ?b = 5

- line(triangles, 4, 5)

### joined(triangles, 6, 5)

Clause 24, line 44:

?network = triangles, ?a = 5, ?b = 6

- line(triangles, 5, 6)

### joined(triangles, 4, 6)

Clause 24, line 44:

?network = triangles, ?a = 6, ?b = 4

- line(triangles, 6, 4)

### problem(chain, odd point)

Clause 29, line 68:

?network = chain, ?a = 1, ?number = 1

- lines(chain, 1, 1)
- ?number must be a number
- mod(1, 2) = 1

### lines(chain, 1, 1)

Clause 28, line 61:

?network = chain, ?a = 1, ?b = ?B, `List0` = \[2\], ?number = 1

- point(chain, 1)
- every ?B for joined(chain, 1, ?B): \[2\]
- 1 = count(\[2\])

### point(chain, 1)

Clause 25, line 48:

?network = chain, ?a = 1, ?b = 2

- joined(chain, 1, 2)

### problem(triangles, not connected)

Clause 30, line 73:

?network = triangles, ?a = 4

- point(triangles, 4)
- not reached(triangles, 4)

### point(triangles, 4)

Clause 25, line 48:

?network = triangles, ?a = 4, ?b = 5

- joined(triangles, 4, 5)

### lines(six, 1, 4)

Clause 28, line 61:

?network = six, ?a = 1, ?b = ?B, `List0` = \[2, 3, 5, 6\], ?number = 4

- point(six, 1)
- every ?B for joined(six, 1, ?B): \[2, 3, 5, 6\]
- 4 = count(\[2, 3, 5, 6\])

### point(six, 1)

Clause 25, line 48:

?network = six, ?a = 1, ?b = 2

- joined(six, 1, 2)

### lines(six, 2, 4)

Clause 28, line 61:

?network = six, ?a = 2, ?b = ?B, `List0` = \[1, 3, 4, 6\], ?number = 4

- point(six, 2)
- every ?B for joined(six, 2, ?B): \[1, 3, 4, 6\]
- 4 = count(\[1, 3, 4, 6\])

### point(six, 2)

Clause 25, line 48:

?network = six, ?a = 2, ?b = 3

- joined(six, 2, 3)

### lines(six, 3, 4)

Clause 28, line 61:

?network = six, ?a = 3, ?b = ?B, `List0` = \[1, 2, 4, 6\], ?number = 4

- point(six, 3)
- every ?B for joined(six, 3, ?B): \[1, 2, 4, 6\]
- 4 = count(\[1, 2, 4, 6\])

### point(six, 3)

Clause 25, line 48:

?network = six, ?a = 3, ?b = 4

- joined(six, 3, 4)

### lines(six, 4, 4)

Clause 28, line 61:

?network = six, ?a = 4, ?b = ?B, `List0` = \[2, 3, 5, 6\], ?number = 4

- point(six, 4)
- every ?B for joined(six, 4, ?B): \[2, 3, 5, 6\]
- 4 = count(\[2, 3, 5, 6\])

### point(six, 4)

Clause 25, line 48:

?network = six, ?a = 4, ?b = 5

- joined(six, 4, 5)

### lines(chain, 2, 2)

Clause 28, line 61:

?network = chain, ?a = 2, ?b = ?B, `List0` = \[1, 3\], ?number = 2

- point(chain, 2)
- every ?B for joined(chain, 2, ?B): \[1, 3\]
- 2 = count(\[1, 3\])

### point(chain, 2)

Clause 25, line 48:

?network = chain, ?a = 2, ?b = 3

- joined(chain, 2, 3)

### lines(triangles, 1, 2)

Clause 28, line 61:

?network = triangles, ?a = 1, ?b = ?B, `List0` = \[2, 3\], ?number = 2

- point(triangles, 1)
- every ?B for joined(triangles, 1, ?B): \[2, 3\]
- 2 = count(\[2, 3\])

### point(triangles, 1)

Clause 25, line 48:

?network = triangles, ?a = 1, ?b = 2

- joined(triangles, 1, 2)

### lines(triangles, 2, 2)

Clause 28, line 61:

?network = triangles, ?a = 2, ?b = ?B, `List0` = \[1, 3\], ?number = 2

- point(triangles, 2)
- every ?B for joined(triangles, 2, ?B): \[1, 3\]
- 2 = count(\[1, 3\])

### point(triangles, 2)

Clause 25, line 48:

?network = triangles, ?a = 2, ?b = 3

- joined(triangles, 2, 3)

### lines(triangles, 3, 2)

Clause 28, line 61:

?network = triangles, ?a = 3, ?b = ?B, `List0` = \[1, 2\], ?number = 2

- point(triangles, 3)
- every ?B for joined(triangles, 3, ?B): \[1, 2\]
- 2 = count(\[1, 2\])

### point(triangles, 3)

Clause 25, line 48:

?network = triangles, ?a = 3, ?b = 1

- joined(triangles, 3, 1)

### lines(triangles, 4, 2)

Clause 28, line 61:

?network = triangles, ?a = 4, ?b = ?B, `List0` = \[5, 6\], ?number = 2

- point(triangles, 4)
- every ?B for joined(triangles, 4, ?B): \[5, 6\]
- 2 = count(\[5, 6\])

### lines(triangles, 5, 2)

Clause 28, line 61:

?network = triangles, ?a = 5, ?b = ?B, `List0` = \[4, 6\], ?number = 2

- point(triangles, 5)
- every ?B for joined(triangles, 5, ?B): \[4, 6\]
- 2 = count(\[4, 6\])

### point(triangles, 5)

Clause 25, line 48:

?network = triangles, ?a = 5, ?b = 6

- joined(triangles, 5, 6)

### lines(triangles, 6, 2)

Clause 28, line 61:

?network = triangles, ?a = 6, ?b = ?B, `List0` = \[4, 5\], ?number = 2

- point(triangles, 6)
- every ?B for joined(triangles, 6, ?B): \[4, 5\]
- 2 = count(\[4, 5\])

### point(triangles, 6)

Clause 25, line 48:

?network = triangles, ?a = 6, ?b = 4

- joined(triangles, 6, 4)

### lines(six, 5, 2)

Clause 28, line 61:

?network = six, ?a = 5, ?b = ?B, `List0` = \[1, 4\], ?number = 2

- point(six, 5)
- every ?B for joined(six, 5, ?B): \[1, 4\]
- 2 = count(\[1, 4\])

### point(six, 5)

Clause 25, line 48:

?network = six, ?a = 5, ?b = 1

- joined(six, 5, 1)

### lines(six, 6, 4)

Clause 28, line 61:

?network = six, ?a = 6, ?b = ?B, `List0` = \[1, 2, 3, 4\], ?number = 4

- point(six, 6)
- every ?B for joined(six, 6, ?B): \[1, 2, 3, 4\]
- 4 = count(\[1, 2, 3, 4\])

### point(six, 6)

Clause 25, line 48:

?network = six, ?a = 6, ?b = 1

- joined(six, 6, 1)

### lines(chain, 3, 1)

Clause 28, line 61:

?network = chain, ?a = 3, ?b = ?B, `List0` = \[2\], ?number = 1

- point(chain, 3)
- every ?B for joined(chain, 3, ?B): \[2\]
- 1 = count(\[2\])

### point(chain, 3)

Clause 25, line 48:

?network = chain, ?a = 3, ?b = 2

- joined(chain, 3, 2)

### reached(six, 1)

Clause 26, line 52:

?network = six, ?a = 1

- start(six, 1)

### reached(chain, 1)

Clause 26, line 52:

?network = chain, ?a = 1

- start(chain, 1)

### reached(triangles, 1)

Clause 26, line 52:

?network = triangles, ?a = 1

- start(triangles, 1)

### reached(six, 2)

Clause 27, line 56:

?network = six, ?a = 1, ?b = 2

- reached(six, 1)
- joined(six, 1, 2)

### reached(six, 3)

Clause 27, line 56:

?network = six, ?a = 1, ?b = 3

- reached(six, 1)
- joined(six, 1, 3)

### reached(six, 5)

Clause 27, line 56:

?network = six, ?a = 1, ?b = 5

- reached(six, 1)
- joined(six, 1, 5)

### reached(six, 6)

Clause 27, line 56:

?network = six, ?a = 1, ?b = 6

- reached(six, 1)
- joined(six, 1, 6)

### reached(chain, 2)

Clause 27, line 56:

?network = chain, ?a = 1, ?b = 2

- reached(chain, 1)
- joined(chain, 1, 2)

### reached(triangles, 2)

Clause 27, line 56:

?network = triangles, ?a = 1, ?b = 2

- reached(triangles, 1)
- joined(triangles, 1, 2)

### reached(triangles, 3)

Clause 27, line 56:

?network = triangles, ?a = 1, ?b = 3

- reached(triangles, 1)
- joined(triangles, 1, 3)

### reached(six, 4)

Clause 27, line 56:

?network = six, ?a = 2, ?b = 4

- reached(six, 2)
- joined(six, 2, 4)

### reached(chain, 3)

Clause 27, line 56:

?network = chain, ?a = 2, ?b = 3

- reached(chain, 2)
- joined(chain, 2, 3)

### question 2(chain, odd point)

Clause 35, line 94:

?network = chain, ?what = odd point

- problem(chain, odd point)

### question 2(triangles, not connected)

Clause 35, line 94:

?network = triangles, ?what = not connected

- problem(triangles, not connected)

### question 3(six, 1, 4)

Clause 37, line 95:

?network = six, ?a = 1, ?number = 4

- lines(six, 1, 4)

### question 3(six, 2, 4)

Clause 37, line 95:

?network = six, ?a = 2, ?number = 4

- lines(six, 2, 4)

### question 3(six, 3, 4)

Clause 37, line 95:

?network = six, ?a = 3, ?number = 4

- lines(six, 3, 4)

### question 3(six, 4, 4)

Clause 37, line 95:

?network = six, ?a = 4, ?number = 4

- lines(six, 4, 4)

### question 3(chain, 1, 1)

Clause 37, line 95:

?network = chain, ?a = 1, ?number = 1

- lines(chain, 1, 1)

### question 3(chain, 2, 2)

Clause 37, line 95:

?network = chain, ?a = 2, ?number = 2

- lines(chain, 2, 2)

### question 3(triangles, 1, 2)

Clause 37, line 95:

?network = triangles, ?a = 1, ?number = 2

- lines(triangles, 1, 2)

### question 3(triangles, 2, 2)

Clause 37, line 95:

?network = triangles, ?a = 2, ?number = 2

- lines(triangles, 2, 2)

### question 3(triangles, 3, 2)

Clause 37, line 95:

?network = triangles, ?a = 3, ?number = 2

- lines(triangles, 3, 2)

### question 3(triangles, 4, 2)

Clause 37, line 95:

?network = triangles, ?a = 4, ?number = 2

- lines(triangles, 4, 2)

### question 3(triangles, 5, 2)

Clause 37, line 95:

?network = triangles, ?a = 5, ?number = 2

- lines(triangles, 5, 2)

### question 3(triangles, 6, 2)

Clause 37, line 95:

?network = triangles, ?a = 6, ?number = 2

- lines(triangles, 6, 2)

### question 3(six, 5, 2)

Clause 37, line 95:

?network = six, ?a = 5, ?number = 2

- lines(six, 5, 2)

### question 3(six, 6, 4)

Clause 37, line 95:

?network = six, ?a = 6, ?number = 4

- lines(six, 6, 4)

### question 3(chain, 3, 1)

Clause 37, line 95:

?network = chain, ?a = 3, ?number = 1

- lines(chain, 3, 1)

### check 1 holds(six)

Clause 39, line 101:

?network = six, ?a = ?C, `List0` = "\[\]", `Total0` = 0

- walk(six)
- every ?C for odd(six, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

### odd(chain, 1)

Clause 32, line 86:

?network = chain, ?a = 1, ?b = ?D, `List0` = \[2\], `Total0` = 1

- point(chain, 1)
- every ?D for joined(chain, 1, ?D): \[2\]
- 1 = count(\[2\])
- mod(1, 2) = 1

### odd(chain, 3)

Clause 32, line 86:

?network = chain, ?a = 3, ?b = ?D, `List0` = \[2\], `Total0` = 1

- point(chain, 3)
- every ?D for joined(chain, 3, ?D): \[2\]
- 1 = count(\[2\])
- mod(1, 2) = 1

### check 2 holds(six, 1)

Clause 43, line 107:

?network = six, ?a = 1, ?b = ?E, ?c = ?F, `List0` = \[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 1\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 1\], \[3, 2\], \[3, 4\], \[3, 6\], \[4, 2\], \[4, 3\], \[4, 5\], \[4, 6\], \[5, 1\], \[5, 4\], \[6, 1\], \[6, 2\], \[6, 3\], \[6, 4\]\], `Total0` = 22, ?b_1 = ?G, ?c_1 = ?H, `List1` = \[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 4\], \[3, 6\], \[4, 5\], \[4, 6\]\], `Total1` = 11

- start(six, 1)
- every \[?E, ?F\] for joined(six, ?E, ?F): \[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 1\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 1\], \[3, 2\], \[3, 4\], \[3, 6\], \[4, 2\], \[4, 3\], \[4, 5\], \[4, 6\], \[5, 1\], \[5, 4\], \[6, 1\], \[6, 2\], \[6, 3\], \[6, 4\]\]
- 22 = count(\[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 1\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 1\], \[3, 2\], \[3, 4\], \[3, 6\], \[4, 2\], \[4, 3\], \[4, 5\], \[4, 6\], \[5, 1\], \[5, 4\], \[6, 1\], \[6, 2\], \[6, 3\], \[6, 4\]\])
- every \[?G, ?H\] for line(six, ?G, ?H): \[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 4\], \[3, 6\], \[4, 5\], \[4, 6\]\]
- 11 = count(\[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 4\], \[3, 6\], \[4, 5\], \[4, 6\]\])
- 22 = 2 \* 11

### check 2 holds(chain, 1)

Clause 43, line 107:

?network = chain, ?a = 1, ?b = ?E, ?c = ?F, `List0` = \[\[1, 2\], \[2, 1\], \[2, 3\], \[3, 2\]\], `Total0` = 4, ?b_1 = ?G, ?c_1 = ?H, `List1` = \[\[1, 2\], \[2, 3\]\], `Total1` = 2

- start(chain, 1)
- every \[?E, ?F\] for joined(chain, ?E, ?F): \[\[1, 2\], \[2, 1\], \[2, 3\], \[3, 2\]\]
- 4 = count(\[\[1, 2\], \[2, 1\], \[2, 3\], \[3, 2\]\])
- every \[?G, ?H\] for line(chain, ?G, ?H): \[\[1, 2\], \[2, 3\]\]
- 2 = count(\[\[1, 2\], \[2, 3\]\])
- 4 = 2 \* 2

### check 2 holds(triangles, 1)

Clause 43, line 107:

?network = triangles, ?a = 1, ?b = ?E, ?c = ?F, `List0` = \[\[1, 2\], \[1, 3\], \[2, 1\], \[2, 3\], \[3, 1\], \[3, 2\], \[4, 5\], \[4, 6\], \[5, 4\], \[5, 6\], \[6, 4\], \[6, 5\]\], `Total0` = 12, ?b_1 = ?G, ?c_1 = ?H, `List1` = \[\[1, 2\], \[2, 3\], \[3, 1\], \[4, 5\], \[5, 6\], \[6, 4\]\], `Total1` = 6

- start(triangles, 1)
- every \[?E, ?F\] for joined(triangles, ?E, ?F): \[\[1, 2\], \[1, 3\], \[2, 1\], \[2, 3\], \[3, 1\], \[3, 2\], \[4, 5\], \[4, 6\], \[5, 4\], \[5, 6\], \[6, 4\], \[6, 5\]\]
- 12 = count(\[\[1, 2\], \[1, 3\], \[2, 1\], \[2, 3\], \[3, 1\], \[3, 2\], \[4, 5\], \[4, 6\], \[5, 4\], \[5, 6\], \[6, 4\], \[6, 5\]\])
- every \[?G, ?H\] for line(triangles, ?G, ?H): \[\[1, 2\], \[2, 3\], \[3, 1\], \[4, 5\], \[5, 6\], \[6, 4\]\]
- 6 = count(\[\[1, 2\], \[2, 3\], \[3, 1\], \[4, 5\], \[5, 6\], \[6, 4\]\])
- 12 = 2 \* 6

## Derived facts

### question 1(?I)

- question 1(six)

### walk(?I)

- walk(six)

### joined(?I, ?J, ?K)

- joined(six, 1, 2)
- joined(six, 1, 3)
- joined(six, 1, 5)
- joined(six, 1, 6)
- joined(six, 2, 3)
- joined(six, 2, 4)
- joined(six, 2, 6)
- joined(six, 3, 4)
- joined(six, 3, 6)
- joined(six, 4, 5)
- joined(six, 4, 6)
- joined(chain, 1, 2)
- joined(chain, 2, 3)
- joined(triangles, 1, 2)
- joined(triangles, 2, 3)
- joined(triangles, 3, 1)
- joined(triangles, 4, 5)
- joined(triangles, 5, 6)
- joined(triangles, 6, 4)
- joined(six, 2, 1)
- joined(six, 3, 1)
- joined(six, 5, 1)
- joined(six, 6, 1)
- joined(six, 3, 2)
- joined(six, 4, 2)
- joined(six, 6, 2)
- joined(six, 4, 3)
- joined(six, 6, 3)
- joined(six, 5, 4)
- joined(six, 6, 4)
- joined(chain, 2, 1)
- joined(chain, 3, 2)
- joined(triangles, 2, 1)
- joined(triangles, 3, 2)
- joined(triangles, 1, 3)
- joined(triangles, 5, 4)
- joined(triangles, 6, 5)
- joined(triangles, 4, 6)

### problem(?I, ?J)

- problem(chain, odd point)
- problem(triangles, not connected)

### lines(?I, ?J, ?K)

- lines(six, 1, 4)
- lines(six, 2, 4)
- lines(six, 3, 4)
- lines(six, 4, 4)
- lines(chain, 1, 1)
- lines(chain, 2, 2)
- lines(triangles, 1, 2)
- lines(triangles, 2, 2)
- lines(triangles, 3, 2)
- lines(triangles, 4, 2)
- lines(triangles, 5, 2)
- lines(triangles, 6, 2)
- lines(six, 5, 2)
- lines(six, 6, 4)
- lines(chain, 3, 1)

### point(?I, ?J)

- point(six, 1)
- point(six, 2)
- point(six, 3)
- point(six, 4)
- point(chain, 1)
- point(chain, 2)
- point(triangles, 1)
- point(triangles, 2)
- point(triangles, 3)
- point(triangles, 4)
- point(triangles, 5)
- point(triangles, 6)
- point(six, 5)
- point(six, 6)
- point(chain, 3)

### reached(?I, ?J)

- reached(six, 1)
- reached(chain, 1)
- reached(triangles, 1)
- reached(six, 2)
- reached(six, 3)
- reached(six, 5)
- reached(six, 6)
- reached(chain, 2)
- reached(triangles, 2)
- reached(triangles, 3)
- reached(six, 4)
- reached(chain, 3)

### question 2(?I, ?J)

- question 2(chain, odd point)
- question 2(triangles, not connected)

### question 3(?I, ?J, ?K)

- question 3(six, 1, 4)
- question 3(six, 2, 4)
- question 3(six, 3, 4)
- question 3(six, 4, 4)
- question 3(chain, 1, 1)
- question 3(chain, 2, 2)
- question 3(triangles, 1, 2)
- question 3(triangles, 2, 2)
- question 3(triangles, 3, 2)
- question 3(triangles, 4, 2)
- question 3(triangles, 5, 2)
- question 3(triangles, 6, 2)
- question 3(six, 5, 2)
- question 3(six, 6, 4)
- question 3(chain, 3, 1)

### check 1 holds(?I)

- check 1 holds(six)

### odd(?I, ?J)

- odd(chain, 1)
- odd(chain, 3)

### check 1 fails(?I)

No answers.

### check 2 holds(?I, ?J)

- check 2 holds(six, 1)
- check 2 holds(chain, 1)
- check 2 holds(triangles, 1)

### check 2 fails(?I, ?J)

No answers.

## Calls

### question 1(?A)

- question 1(six)

### walk(?B)

- walk(six)

### joined(six, 1, ?C)

- joined(six, 1, 2)
- joined(six, 1, 3)
- joined(six, 1, 5)
- joined(six, 1, 6)

### problem(six, ?D)

No answers.

### md:count("\[\]", ?E)

- md:count("\[\]", 0)

### joined(chain, 1, ?C)

- joined(chain, 1, 2)

### problem(chain, ?D)

- problem(chain, odd point)

### md:count(\[odd point\], ?E)

- md:count(\[odd point\], 1)

### joined(triangles, 1, ?C)

- joined(triangles, 1, 2)
- joined(triangles, 1, 3)

### problem(triangles, ?D)

- problem(triangles, not connected)

### md:count(\[not connected\], ?E)

- md:count(\[not connected\], 1)

### lines(?F, ?G, ?H)

- lines(six, 1, 4)
- lines(six, 2, 4)
- lines(six, 3, 4)
- lines(six, 4, 4)
- lines(chain, 1, 1)
- lines(chain, 2, 2)
- lines(triangles, 1, 2)
- lines(triangles, 2, 2)
- lines(triangles, 3, 2)
- lines(triangles, 4, 2)
- lines(triangles, 5, 2)
- lines(triangles, 6, 2)
- lines(six, 5, 2)
- lines(six, 6, 4)
- lines(chain, 3, 1)

### point(?I, ?J)

- point(six, 1)
- point(six, 2)
- point(six, 3)
- point(six, 4)
- point(chain, 1)
- point(chain, 2)
- point(triangles, 1)
- point(triangles, 2)
- point(triangles, 3)
- point(triangles, 4)
- point(triangles, 5)
- point(triangles, 6)
- point(six, 5)
- point(six, 6)
- point(chain, 3)

### reached(six, 1)

Yes.

### reached(six, 2)

Yes.

### reached(six, 3)

Yes.

### reached(six, 4)

Yes.

### reached(chain, 1)

Yes.

### reached(chain, 2)

Yes.

### reached(triangles, 1)

Yes.

### reached(triangles, 2)

Yes.

### reached(triangles, 3)

Yes.

### reached(triangles, 4)

No.

### reached(triangles, 5)

No.

### reached(triangles, 6)

No.

### reached(six, 5)

Yes.

### reached(six, 6)

Yes.

### reached(chain, 3)

Yes.

### md:count(\[2, 3, 5, 6\], ?K)

- md:count(\[2, 3, 5, 6\], 4)

### joined(six, 2, ?L)

- joined(six, 2, 3)
- joined(six, 2, 4)
- joined(six, 2, 6)
- joined(six, 2, 1)

### md:count(\[1, 3, 4, 6\], ?K)

- md:count(\[1, 3, 4, 6\], 4)

### joined(six, 3, ?L)

- joined(six, 3, 4)
- joined(six, 3, 6)
- joined(six, 3, 1)
- joined(six, 3, 2)

### md:count(\[1, 2, 4, 6\], ?K)

- md:count(\[1, 2, 4, 6\], 4)

### joined(six, 4, ?L)

- joined(six, 4, 5)
- joined(six, 4, 6)
- joined(six, 4, 2)
- joined(six, 4, 3)

### md:count(\[2\], ?K)

- md:count(\[2\], 1)

### joined(chain, 2, ?L)

- joined(chain, 2, 3)
- joined(chain, 2, 1)

### md:count(\[1, 3\], ?K)

- md:count(\[1, 3\], 2)

### md:count(\[2, 3\], ?K)

- md:count(\[2, 3\], 2)

### joined(triangles, 2, ?L)

- joined(triangles, 2, 3)
- joined(triangles, 2, 1)

### joined(triangles, 3, ?L)

- joined(triangles, 3, 1)
- joined(triangles, 3, 2)

### md:count(\[1, 2\], ?K)

- md:count(\[1, 2\], 2)

### joined(triangles, 4, ?L)

- joined(triangles, 4, 5)
- joined(triangles, 4, 6)

### md:count(\[5, 6\], ?K)

- md:count(\[5, 6\], 2)

### joined(triangles, 5, ?L)

- joined(triangles, 5, 6)
- joined(triangles, 5, 4)

### md:count(\[4, 6\], ?K)

- md:count(\[4, 6\], 2)

### joined(triangles, 6, ?L)

- joined(triangles, 6, 4)
- joined(triangles, 6, 5)

### md:count(\[4, 5\], ?K)

- md:count(\[4, 5\], 2)

### joined(six, 5, ?L)

- joined(six, 5, 1)
- joined(six, 5, 4)

### md:count(\[1, 4\], ?K)

- md:count(\[1, 4\], 2)

### joined(six, 6, ?L)

- joined(six, 6, 1)
- joined(six, 6, 2)
- joined(six, 6, 3)
- joined(six, 6, 4)

### md:count(\[1, 2, 3, 4\], ?K)

- md:count(\[1, 2, 3, 4\], 4)

### joined(chain, 3, ?L)

- joined(chain, 3, 2)

### joined(?M, ?N, ?O)

- joined(six, 1, 2)
- joined(six, 1, 3)
- joined(six, 1, 5)
- joined(six, 1, 6)
- joined(six, 2, 3)
- joined(six, 2, 4)
- joined(six, 2, 6)
- joined(six, 3, 4)
- joined(six, 3, 6)
- joined(six, 4, 5)
- joined(six, 4, 6)
- joined(chain, 1, 2)
- joined(chain, 2, 3)
- joined(triangles, 1, 2)
- joined(triangles, 2, 3)
- joined(triangles, 3, 1)
- joined(triangles, 4, 5)
- joined(triangles, 5, 6)
- joined(triangles, 6, 4)
- joined(six, 2, 1)
- joined(six, 3, 1)
- joined(six, 5, 1)
- joined(six, 6, 1)
- joined(six, 3, 2)
- joined(six, 4, 2)
- joined(six, 6, 2)
- joined(six, 4, 3)
- joined(six, 6, 3)
- joined(six, 5, 4)
- joined(six, 6, 4)
- joined(chain, 2, 1)
- joined(chain, 3, 2)
- joined(triangles, 2, 1)
- joined(triangles, 3, 2)
- joined(triangles, 1, 3)
- joined(triangles, 5, 4)
- joined(triangles, 6, 5)
- joined(triangles, 4, 6)

### reached(?P, ?Q)

- reached(six, 1)
- reached(chain, 1)
- reached(triangles, 1)
- reached(six, 2)
- reached(six, 3)
- reached(six, 5)
- reached(six, 6)
- reached(chain, 2)
- reached(triangles, 2)
- reached(triangles, 3)
- reached(six, 4)
- reached(chain, 3)

### question 2(?R, ?S)

- question 2(chain, odd point)
- question 2(triangles, not connected)

### problem(?T, ?U)

- problem(chain, odd point)
- problem(triangles, not connected)

### question 3(?V, ?W, ?X)

- question 3(six, 1, 4)
- question 3(six, 2, 4)
- question 3(six, 3, 4)
- question 3(six, 4, 4)
- question 3(chain, 1, 1)
- question 3(chain, 2, 2)
- question 3(triangles, 1, 2)
- question 3(triangles, 2, 2)
- question 3(triangles, 3, 2)
- question 3(triangles, 4, 2)
- question 3(triangles, 5, 2)
- question 3(triangles, 6, 2)
- question 3(six, 5, 2)
- question 3(six, 6, 4)
- question 3(chain, 3, 1)

### check 1 holds(?Y)

- check 1 holds(six)

### odd(six, ?Z)

No answers.

### check 1 fails(?A1)

No answers.

### check 1 holds(six)

Yes.

### check 2 holds(?B1, ?C1)

- check 2 holds(six, 1)
- check 2 holds(chain, 1)
- check 2 holds(triangles, 1)

### joined(six, ?D1, ?E1)

- joined(six, 1, 2)
- joined(six, 1, 3)
- joined(six, 1, 5)
- joined(six, 1, 6)
- joined(six, 2, 3)
- joined(six, 2, 4)
- joined(six, 2, 6)
- joined(six, 3, 4)
- joined(six, 3, 6)
- joined(six, 4, 5)
- joined(six, 4, 6)
- joined(six, 2, 1)
- joined(six, 3, 1)
- joined(six, 5, 1)
- joined(six, 6, 1)
- joined(six, 3, 2)
- joined(six, 4, 2)
- joined(six, 6, 2)
- joined(six, 4, 3)
- joined(six, 6, 3)
- joined(six, 5, 4)
- joined(six, 6, 4)

### md:count(\[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 1\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 1\], \[3, 2\], \[3, 4\], \[3, 6\], \[4, 2\], \[4, 3\], \[4, 5\], \[4, 6\], \[5, 1\], \[5, 4\], \[6, 1\], \[6, 2\], \[6, 3\], \[6, 4\]\], ?F1)

- md:count(\[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 1\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 1\], \[3, 2\], \[3, 4\], \[3, 6\], \[4, 2\], \[4, 3\], \[4, 5\], \[4, 6\], \[5, 1\], \[5, 4\], \[6, 1\], \[6, 2\], \[6, 3\], \[6, 4\]\], 22)

### md:count(\[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 4\], \[3, 6\], \[4, 5\], \[4, 6\]\], ?G1)

- md:count(\[\[1, 2\], \[1, 3\], \[1, 5\], \[1, 6\], \[2, 3\], \[2, 4\], \[2, 6\], \[3, 4\], \[3, 6\], \[4, 5\], \[4, 6\]\], 11)

### joined(chain, ?D1, ?E1)

- joined(chain, 1, 2)
- joined(chain, 2, 3)
- joined(chain, 2, 1)
- joined(chain, 3, 2)

### md:count(\[\[1, 2\], \[2, 1\], \[2, 3\], \[3, 2\]\], ?F1)

- md:count(\[\[1, 2\], \[2, 1\], \[2, 3\], \[3, 2\]\], 4)

### md:count(\[\[1, 2\], \[2, 3\]\], ?G1)

- md:count(\[\[1, 2\], \[2, 3\]\], 2)

### joined(triangles, ?D1, ?E1)

- joined(triangles, 1, 2)
- joined(triangles, 2, 3)
- joined(triangles, 3, 1)
- joined(triangles, 4, 5)
- joined(triangles, 5, 6)
- joined(triangles, 6, 4)
- joined(triangles, 2, 1)
- joined(triangles, 3, 2)
- joined(triangles, 1, 3)
- joined(triangles, 5, 4)
- joined(triangles, 6, 5)
- joined(triangles, 4, 6)

### md:count(\[\[1, 2\], \[1, 3\], \[2, 1\], \[2, 3\], \[3, 1\], \[3, 2\], \[4, 5\], \[4, 6\], \[5, 4\], \[5, 6\], \[6, 4\], \[6, 5\]\], ?F1)

- md:count(\[\[1, 2\], \[1, 3\], \[2, 1\], \[2, 3\], \[3, 1\], \[3, 2\], \[4, 5\], \[4, 6\], \[5, 4\], \[5, 6\], \[6, 4\], \[6, 5\]\], 12)

### md:count(\[\[1, 2\], \[2, 3\], \[3, 1\], \[4, 5\], \[5, 6\], \[6, 4\]\], ?G1)

- md:count(\[\[1, 2\], \[2, 3\], \[3, 1\], \[4, 5\], \[5, 6\], \[6, 4\]\], 6)

### check 2 fails(?H1, ?I1)

No answers.

### check 2 holds(six, 1)

Yes.

### check 2 holds(chain, 1)

Yes.

### check 2 holds(triangles, 1)

Yes.

### walk(six)

Yes.

### problem(chain, odd point)

Yes.

### problem(triangles, not connected)

Yes.

### problem(chain, not connected)

No.

### lines(six, 5, 2)

Yes.
