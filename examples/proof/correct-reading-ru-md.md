# Proof in Logic Markdown

## Answers

### current(?station, ?reading)

- current([north], 18)
- current([south], 21)

### history(?station, ?reading)

- history([north], 19)

### replaced(?station)

- replaced([north])

## Check results

### current(?station, ?reading)

- [x] current([north], 18)
- [x] current([south], 21)

### history(?station, ?reading)

- [x] history([north], 19)

## Steps

### question 1([north], 18)

Clause 9, line 42:

?station = [north], ?reading = 18

- current([north], 18)

### current([north], 18)

Clause 6, line 27:

?station = [north], ?old = 19, ?new = 18

- changed([north], 19, 18)

### changed([north], 19, 18)

Clause 4, line 15:

?station = [north], ?old = 19, ?graph = <https://example.org/stations/current>, ?new = 18, ?notice = <https://example.org/stations/corrections>

- published([north], 19, <https://example.org/stations/current>)
- corrected([north], 18, <https://example.org/stations/corrections>)
- 19 \!= 18

### question 1([south], 21)

Clause 9, line 42:

?station = [south], ?reading = 21

- current([south], 21)

### current([south], 21)

Clause 7, line 31:

?station = [south], ?reading = 21, ?graph = <https://example.org/stations/current>

- published([south], 21, <https://example.org/stations/current>)
- not replaced([south])

### replaced([north])

Clause 5, line 21:

?station = [north], ?old = 19, ?new = 18

- changed([north], 19, 18)

### question 2([north], 19)

Clause 11, line 43:

?station = [north], ?reading = 19

- history([north], 19)

### history([north], 19)

Clause 8, line 36:

?station = [north], ?old = 19, ?new = 18

- changed([north], 19, 18)

### question 3([north])

Clause 13, line 44:

?station = [north]

- replaced([north])

### check 1 holds([north], 18)

Clause 15, line 50:

?station = [north], ?reading = 18, ?any = ?A, `List0` = \[18\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- current([north], 18)
- every ?A for current([north], ?A): \[18\]
- 1 = count(\[18\])
- 1 = 1
- every "\[\]" for history([north], 18): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([south], 21)

Clause 15, line 50:

?station = [south], ?reading = 21, ?any = ?A, `List0` = \[21\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- current([south], 21)
- every ?A for current([south], ?A): \[21\]
- 1 = count(\[21\])
- 1 = 1
- every "\[\]" for history([south], 21): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([north], 19)

Clause 19, line 55:

?station = [north], ?reading = 19, ?graph = <https://example.org/stations/current>, ?now = 18

- history([north], 19)
- published([north], 19, <https://example.org/stations/current>)
- current([north], 18)

## Derived facts

### question 1(?B, ?C)

- question 1([north], 18)
- question 1([south], 21)

### current(?B, ?C)

- current([north], 18)
- current([south], 21)

### changed(?B, ?C, ?D)

- changed([north], 19, 18)

### replaced(?B)

- replaced([north])

### question 2(?B, ?C)

- question 2([north], 19)

### history(?B, ?C)

- history([north], 19)

### question 3(?B)

- question 3([north])

### check 1 holds(?B, ?C)

- check 1 holds([north], 18)
- check 1 holds([south], 21)

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds([north], 19)

### check 2 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([north], 18)
- question 1([south], 21)

### current(?C, ?D)

- current([north], 18)
- current([south], 21)

### changed(?E, ?F, ?G)

- changed([north], 19, 18)

### replaced([north])

Yes.

### replaced([south])

No.

### question 2(?H, ?I)

- question 2([north], 19)

### history(?J, ?K)

- history([north], 19)

### question 3(?L)

- question 3([north])

### replaced(?M)

- replaced([north])

### check 1 holds(?N, ?O)

- check 1 holds([north], 18)
- check 1 holds([south], 21)

### current([north], ?P)

- current([north], 18)

### md:count(\[18\], ?Q)

- md:count(\[18\], 1)

### history([north], 18)

No.

### md:count("\[\]", ?R)

- md:count("\[\]", 0)

### current([south], ?P)

- current([south], 21)

### md:count(\[21\], ?Q)

- md:count(\[21\], 1)

### history([south], 21)

No.

### check 1 fails(?S, ?T)

No answers.

### check 1 holds([north], 18)

Yes.

### check 1 holds([south], 21)

Yes.

### check 2 holds(?U, ?V)

- check 2 holds([north], 19)

### check 2 fails(?W, ?X)

No answers.

### check 2 holds([north], 19)

Yes.

### current([north], 18)

Yes.

### current([south], 21)

Yes.

### history([north], 19)

Yes.

[north]: https://example.org/stations/north
[south]: https://example.org/stations/south
