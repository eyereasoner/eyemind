# Proof in Logic Markdown

## Answers

### place(?place, ?club, ?points, ?difference)

- place(2, Harbour, 7, 2)
- place(1, Station, 7, 3)
- place(3, Mill, 3, 0)
- place(4, Castle, 0, -5)

### leader(?club)

- leader(Station)

## Check results

### place(?place, ?club, ?points, ?difference)

- [x] place(2, Harbour, 7, 2)
- [x] place(1, Station, 7, 3)
- [x] place(3, Mill, 3, 0)
- [x] place(4, Castle, 0, -5)

### leader(?club)

- [x] leader(Station)

## Steps

### question 1(2, Harbour, 7, 2)

Clause 17, line 78:

?place = 2, ?club = Harbour, ?points = 7, ?difference = 2

- place(2, Harbour, 7, 2)

### place(2, Harbour, 7, 2)

Clause 15, line 67:

?club = Harbour, ?points = 7, ?difference = 2, ?other = ?A, `List0` = \[Station\], `Total0` = 1, ?place = 2

- record(Harbour, 7, 2)
- every ?A for ahead(?A, Harbour): \[Station\]
- 1 = count(\[Station\])
- 2 = 1 + 1

### record(Harbour, 7, 2)

Clause 12, line 47:

?club = Harbour, ?any = Mill, ?x = 2, ?y = 1, ?p = ?B, ?other = ?C, `List0` = \[1, 3, 3\], ?points = 7, `Value1` = ?D, ?other_1 = ?E, ?goals = ?F, ?against = ?G, `List1` = \[0, 1, 1\], ?difference = 2

- played(Harbour, Mill, 2, 1)
- every ?B for points(Harbour, ?C, ?B), ?p must be a number: \[1, 3, 3\]
- 7 = sum(\[1, 3, 3\])
- every ?D for played(Harbour, ?E, ?F, ?G), ?goals must be a number, ?against must be a number, ?D = ?F - ?G: \[0, 1, 1\]
- 2 = sum(\[0, 1, 1\])

### played(Harbour, Mill, 2, 1)

Clause 7, line 23:

?club = Harbour, ?other = Mill, ?goals = 2, ?against = 1

- match(Harbour, Mill, 2, 1)

### 7 = sum(\[1, 3, 3\])

Clause 208:

`L` = \[1, 3, 3\], `N` = 7

- md:added(\[1, 3, 3\], 0, none, 7)

### 2 = sum(\[0, 1, 1\])

Clause 208:

`L` = \[0, 1, 1\], `N` = 2

- md:added(\[0, 1, 1\], 0, none, 2)

### question 1(1, Station, 7, 3)

Clause 17, line 78:

?place = 1, ?club = Station, ?points = 7, ?difference = 3

- place(1, Station, 7, 3)

### place(1, Station, 7, 3)

Clause 15, line 67:

?club = Station, ?points = 7, ?difference = 3, ?other = ?A, `List0` = "\[\]", `Total0` = 0, ?place = 1

- record(Station, 7, 3)
- every ?A for ahead(?A, Station): \[\]
- 0 = count(\[\])
- 1 = 1 + 0

### record(Station, 7, 3)

Clause 12, line 47:

?club = Station, ?any = Castle, ?x = 1, ?y = 0, ?p = ?B, ?other = ?C, `List0` = \[1, 3, 3\], ?points = 7, `Value1` = ?D, ?other_1 = ?E, ?goals = ?F, ?against = ?G, `List1` = \[0, 1, 2\], ?difference = 3

- played(Station, Castle, 1, 0)
- every ?B for points(Station, ?C, ?B), ?p must be a number: \[1, 3, 3\]
- 7 = sum(\[1, 3, 3\])
- every ?D for played(Station, ?E, ?F, ?G), ?goals must be a number, ?against must be a number, ?D = ?F - ?G: \[0, 1, 2\]
- 3 = sum(\[0, 1, 2\])

### played(Station, Castle, 1, 0)

Clause 7, line 23:

?club = Station, ?other = Castle, ?goals = 1, ?against = 0

- match(Station, Castle, 1, 0)

### 3 = sum(\[0, 1, 2\])

Clause 208:

`L` = \[0, 1, 2\], `N` = 3

- md:added(\[0, 1, 2\], 0, none, 3)

### question 1(3, Mill, 3, 0)

Clause 17, line 78:

?place = 3, ?club = Mill, ?points = 3, ?difference = 0

- place(3, Mill, 3, 0)

### place(3, Mill, 3, 0)

Clause 15, line 67:

?club = Mill, ?points = 3, ?difference = 0, ?other = ?A, `List0` = \[Harbour, Station\], `Total0` = 2, ?place = 3

- record(Mill, 3, 0)
- every ?A for ahead(?A, Mill): \[Harbour, Station\]
- 2 = count(\[Harbour, Station\])
- 3 = 1 + 2

### record(Mill, 3, 0)

Clause 12, line 47:

?club = Mill, ?any = Castle, ?x = 3, ?y = 0, ?p = ?B, ?other = ?C, `List0` = \[0, 0, 3\], ?points = 3, `Value1` = ?D, ?other_1 = ?E, ?goals = ?F, ?against = ?G, `List1` = \[-2, -1, 3\], ?difference = 0

- played(Mill, Castle, 3, 0)
- every ?B for points(Mill, ?C, ?B), ?p must be a number: \[0, 0, 3\]
- 3 = sum(\[0, 0, 3\])
- every ?D for played(Mill, ?E, ?F, ?G), ?goals must be a number, ?against must be a number, ?D = ?F - ?G: \[-2, -1, 3\]
- 0 = sum(\[-2, -1, 3\])

### played(Mill, Castle, 3, 0)

Clause 7, line 23:

?club = Mill, ?other = Castle, ?goals = 3, ?against = 0

- match(Mill, Castle, 3, 0)

### 3 = sum(\[0, 0, 3\])

Clause 208:

`L` = \[0, 0, 3\], `N` = 3

- md:added(\[0, 0, 3\], 0, none, 3)

### 0 = sum(\[-2, -1, 3\])

Clause 208:

`L` = \[-2, -1, 3\], `N` = 0

- md:added(\[-2, -1, 3\], 0, none, 0)

### question 1(4, Castle, 0, -5)

Clause 17, line 78:

?place = 4, ?club = Castle, ?points = 0, ?difference = -5

- place(4, Castle, 0, -5)

### place(4, Castle, 0, -5)

Clause 15, line 67:

?club = Castle, ?points = 0, ?difference = -5, ?other = ?A, `List0` = \[Harbour, Mill, Station\], `Total0` = 3, ?place = 4

- record(Castle, 0, -5)
- every ?A for ahead(?A, Castle): \[Harbour, Mill, Station\]
- 3 = count(\[Harbour, Mill, Station\])
- 4 = 1 + 3

### record(Castle, 0, -5)

Clause 12, line 47:

?club = Castle, ?any = Harbour, ?x = 1, ?y = 2, ?p = ?B, ?other = ?C, `List0` = \[0, 0, 0\], ?points = 0, `Value1` = ?D, ?other_1 = ?E, ?goals = ?F, ?against = ?G, `List1` = \[-3, -1, -1\], ?difference = -5

- played(Castle, Harbour, 1, 2)
- every ?B for points(Castle, ?C, ?B), ?p must be a number: \[0, 0, 0\]
- 0 = sum(\[0, 0, 0\])
- every ?D for played(Castle, ?E, ?F, ?G), ?goals must be a number, ?against must be a number, ?D = ?F - ?G: \[-3, -1, -1\]
- -5 = sum(\[-3, -1, -1\])

### played(Castle, Harbour, 1, 2)

Clause 7, line 23:

?club = Castle, ?other = Harbour, ?goals = 1, ?against = 2

- match(Castle, Harbour, 1, 2)

### 0 = sum(\[0, 0, 0\])

Clause 208:

`L` = \[0, 0, 0\], `N` = 0

- md:added(\[0, 0, 0\], 0, none, 0)

### -5 = sum(\[-3, -1, -1\])

Clause 208:

`L` = \[-3, -1, -1\], `N` = -5

- md:added(\[-3, -1, -1\], 0, none, -5)

### ahead(Harbour, Mill)

Clause 13, line 55:

?club = Mill, ?points = 3, ?difference = 0, ?other = Harbour, ?more = 7, ?any = 2

- record(Mill, 3, 0)
- record(Harbour, 7, 2)
- ?more must be a number or a date
- ?points must be a number or a date
- 7 \> 3

### ahead(Station, Mill)

Clause 13, line 55:

?club = Mill, ?points = 3, ?difference = 0, ?other = Station, ?more = 7, ?any = 3

- record(Mill, 3, 0)
- record(Station, 7, 3)
- ?more must be a number or a date
- ?points must be a number or a date
- 7 \> 3

### ahead(Harbour, Castle)

Clause 13, line 55:

?club = Castle, ?points = 0, ?difference = -5, ?other = Harbour, ?more = 7, ?any = 2

- record(Castle, 0, -5)
- record(Harbour, 7, 2)
- ?more must be a number or a date
- ?points must be a number or a date
- 7 \> 0

### ahead(Station, Castle)

Clause 13, line 55:

?club = Castle, ?points = 0, ?difference = -5, ?other = Station, ?more = 7, ?any = 3

- record(Castle, 0, -5)
- record(Station, 7, 3)
- ?more must be a number or a date
- ?points must be a number or a date
- 7 \> 0

### ahead(Mill, Castle)

Clause 13, line 55:

?club = Castle, ?points = 0, ?difference = -5, ?other = Mill, ?more = 3, ?any = 0

- record(Castle, 0, -5)
- record(Mill, 3, 0)
- ?more must be a number or a date
- ?points must be a number or a date
- 3 \> 0

### ahead(Station, Harbour)

Clause 14, line 61:

?club = Harbour, ?points = 7, ?difference = 2, ?other = Station, ?better = 3

- record(Harbour, 7, 2)
- record(Station, 7, 3)
- ?better must be a number or a date
- ?difference must be a number or a date
- 3 \> 2

### played(Harbour, Station, 1, 1)

Clause 7, line 23:

?club = Harbour, ?other = Station, ?goals = 1, ?against = 1

- match(Harbour, Station, 1, 1)

### played(Station, Mill, 2, 0)

Clause 7, line 23:

?club = Station, ?other = Mill, ?goals = 2, ?against = 0

- match(Station, Mill, 2, 0)

### played(Mill, Harbour, 1, 2)

Clause 8, line 27:

?other = Harbour, ?club = Mill, ?against = 2, ?goals = 1

- match(Harbour, Mill, 2, 1)

### played(Castle, Station, 0, 1)

Clause 8, line 27:

?other = Station, ?club = Castle, ?against = 1, ?goals = 0

- match(Station, Castle, 1, 0)

### played(Station, Harbour, 1, 1)

Clause 8, line 27:

?other = Harbour, ?club = Station, ?against = 1, ?goals = 1

- match(Harbour, Station, 1, 1)

### played(Castle, Mill, 0, 3)

Clause 8, line 27:

?other = Mill, ?club = Castle, ?against = 3, ?goals = 0

- match(Mill, Castle, 3, 0)

### played(Harbour, Castle, 2, 1)

Clause 8, line 27:

?other = Castle, ?club = Harbour, ?against = 1, ?goals = 2

- match(Castle, Harbour, 1, 2)

### played(Mill, Station, 0, 2)

Clause 8, line 27:

?other = Station, ?club = Mill, ?against = 2, ?goals = 0

- match(Station, Mill, 2, 0)

### points(Harbour, Station, 1)

Clause 10, line 38:

?club = Harbour, ?other = Station, ?goals = 1

- played(Harbour, Station, 1, 1)

### points(Station, Harbour, 1)

Clause 10, line 38:

?club = Station, ?other = Harbour, ?goals = 1

- played(Station, Harbour, 1, 1)

### points(Harbour, Mill, 3)

Clause 9, line 33:

?club = Harbour, ?other = Mill, ?goals = 2, ?against = 1

- played(Harbour, Mill, 2, 1)
- ?goals must be a number or a date
- ?against must be a number or a date
- 2 \> 1

### points(Station, Castle, 3)

Clause 9, line 33:

?club = Station, ?other = Castle, ?goals = 1, ?against = 0

- played(Station, Castle, 1, 0)
- ?goals must be a number or a date
- ?against must be a number or a date
- 1 \> 0

### points(Mill, Castle, 3)

Clause 9, line 33:

?club = Mill, ?other = Castle, ?goals = 3, ?against = 0

- played(Mill, Castle, 3, 0)
- ?goals must be a number or a date
- ?against must be a number or a date
- 3 \> 0

### points(Station, Mill, 3)

Clause 9, line 33:

?club = Station, ?other = Mill, ?goals = 2, ?against = 0

- played(Station, Mill, 2, 0)
- ?goals must be a number or a date
- ?against must be a number or a date
- 2 \> 0

### points(Harbour, Castle, 3)

Clause 9, line 33:

?club = Harbour, ?other = Castle, ?goals = 2, ?against = 1

- played(Harbour, Castle, 2, 1)
- ?goals must be a number or a date
- ?against must be a number or a date
- 2 \> 1

### points(Castle, Harbour, 0)

Clause 11, line 42:

?club = Castle, ?other = Harbour, ?goals = 1, ?against = 2

- played(Castle, Harbour, 1, 2)
- ?goals must be a number or a date
- ?against must be a number or a date
- 1 \< 2

### points(Mill, Harbour, 0)

Clause 11, line 42:

?club = Mill, ?other = Harbour, ?goals = 1, ?against = 2

- played(Mill, Harbour, 1, 2)
- ?goals must be a number or a date
- ?against must be a number or a date
- 1 \< 2

### points(Castle, Station, 0)

Clause 11, line 42:

?club = Castle, ?other = Station, ?goals = 0, ?against = 1

- played(Castle, Station, 0, 1)
- ?goals must be a number or a date
- ?against must be a number or a date
- 0 \< 1

### points(Castle, Mill, 0)

Clause 11, line 42:

?club = Castle, ?other = Mill, ?goals = 0, ?against = 3

- played(Castle, Mill, 0, 3)
- ?goals must be a number or a date
- ?against must be a number or a date
- 0 \< 3

### points(Mill, Station, 0)

Clause 11, line 42:

?club = Mill, ?other = Station, ?goals = 0, ?against = 2

- played(Mill, Station, 0, 2)
- ?goals must be a number or a date
- ?against must be a number or a date
- 0 \< 2

### question 2(Station)

Clause 19, line 79:

?club = Station

- leader(Station)

### leader(Station)

Clause 16, line 72:

?club = Station, ?points = 7, ?difference = 3

- place(1, Station, 7, 3)

### check 1 holds(2, Harbour, 7, 2)

Clause 21, line 85:

?place = 2, ?club = Harbour, ?points = 7, ?difference = 2, ?other = ?H, ?goals = ?I, ?against = ?J, `List0` = \[\[Castle, 2, 1\], \[Mill, 2, 1\], \[Station, 1, 1\]\], `Total0` = 3

- place(2, Harbour, 7, 2)
- every \[?H, ?I, ?J\] for played(Harbour, ?H, ?I, ?J): \[\[Castle, 2, 1\], \[Mill, 2, 1\], \[Station, 1, 1\]\]
- 3 = count(\[\[Castle, 2, 1\], \[Mill, 2, 1\], \[Station, 1, 1\]\])
- 3 = 3
- ?points must be a number or a date
- 7 \<= 9

### check 1 holds(1, Station, 7, 3)

Clause 21, line 85:

?place = 1, ?club = Station, ?points = 7, ?difference = 3, ?other = ?H, ?goals = ?I, ?against = ?J, `List0` = \[\[Castle, 1, 0\], \[Harbour, 1, 1\], \[Mill, 2, 0\]\], `Total0` = 3

- place(1, Station, 7, 3)
- every \[?H, ?I, ?J\] for played(Station, ?H, ?I, ?J): \[\[Castle, 1, 0\], \[Harbour, 1, 1\], \[Mill, 2, 0\]\]
- 3 = count(\[\[Castle, 1, 0\], \[Harbour, 1, 1\], \[Mill, 2, 0\]\])
- 3 = 3
- ?points must be a number or a date
- 7 \<= 9

### check 1 holds(3, Mill, 3, 0)

Clause 21, line 85:

?place = 3, ?club = Mill, ?points = 3, ?difference = 0, ?other = ?H, ?goals = ?I, ?against = ?J, `List0` = \[\[Castle, 3, 0\], \[Harbour, 1, 2\], \[Station, 0, 2\]\], `Total0` = 3

- place(3, Mill, 3, 0)
- every \[?H, ?I, ?J\] for played(Mill, ?H, ?I, ?J): \[\[Castle, 3, 0\], \[Harbour, 1, 2\], \[Station, 0, 2\]\]
- 3 = count(\[\[Castle, 3, 0\], \[Harbour, 1, 2\], \[Station, 0, 2\]\])
- 3 = 3
- ?points must be a number or a date
- 3 \<= 9

### check 1 holds(4, Castle, 0, -5)

Clause 21, line 85:

?place = 4, ?club = Castle, ?points = 0, ?difference = -5, ?other = ?H, ?goals = ?I, ?against = ?J, `List0` = \[\[Harbour, 1, 2\], \[Mill, 0, 3\], \[Station, 0, 1\]\], `Total0` = 3

- place(4, Castle, 0, -5)
- every \[?H, ?I, ?J\] for played(Castle, ?H, ?I, ?J): \[\[Harbour, 1, 2\], \[Mill, 0, 3\], \[Station, 0, 1\]\]
- 3 = count(\[\[Harbour, 1, 2\], \[Mill, 0, 3\], \[Station, 0, 1\]\])
- 3 = 3
- ?points must be a number or a date
- 0 \<= 9

### check 2 holds(Station)

Clause 25, line 92:

?club = Station, ?difference = ?K, ?any = ?L, ?points = ?M, `List0` = \[-5, 0, 2, 3\], `Total0` = 0

- leader(Station)
- every ?K for record(?L, ?M, ?K), ?difference must be a number: \[-5, 0, 2, 3\]
- 0 = sum(\[-5, 0, 2, 3\])
- 0 = 0

### 0 = sum(\[-5, 0, 2, 3\])

Clause 208:

`L` = \[-5, 0, 2, 3\], `N` = 0

- md:added(\[-5, 0, 2, 3\], 0, none, 0)

## Derived facts

### question 1(?N, ?O, ?P, ?Q)

- question 1(2, Harbour, 7, 2)
- question 1(1, Station, 7, 3)
- question 1(3, Mill, 3, 0)
- question 1(4, Castle, 0, -5)

### place(?N, ?O, ?P, ?Q)

- place(2, Harbour, 7, 2)
- place(1, Station, 7, 3)
- place(3, Mill, 3, 0)
- place(4, Castle, 0, -5)

### record(?N, ?O, ?P)

- record(Harbour, 7, 2)
- record(Station, 7, 3)
- record(Mill, 3, 0)
- record(Castle, 0, -5)

### ahead(?N, ?O)

- ahead(Harbour, Mill)
- ahead(Station, Mill)
- ahead(Harbour, Castle)
- ahead(Station, Castle)
- ahead(Mill, Castle)
- ahead(Station, Harbour)

### played(?N, ?O, ?P, ?Q)

- played(Harbour, Mill, 2, 1)
- played(Station, Castle, 1, 0)
- played(Harbour, Station, 1, 1)
- played(Mill, Castle, 3, 0)
- played(Castle, Harbour, 1, 2)
- played(Station, Mill, 2, 0)
- played(Mill, Harbour, 1, 2)
- played(Castle, Station, 0, 1)
- played(Station, Harbour, 1, 1)
- played(Castle, Mill, 0, 3)
- played(Harbour, Castle, 2, 1)
- played(Mill, Station, 0, 2)

### points(?N, ?O, ?P)

- points(Harbour, Station, 1)
- points(Station, Harbour, 1)
- points(Harbour, Mill, 3)
- points(Station, Castle, 3)
- points(Mill, Castle, 3)
- points(Station, Mill, 3)
- points(Harbour, Castle, 3)
- points(Castle, Harbour, 0)
- points(Mill, Harbour, 0)
- points(Castle, Station, 0)
- points(Castle, Mill, 0)
- points(Mill, Station, 0)

### question 2(?N)

- question 2(Station)

### leader(?N)

- leader(Station)

### check 1 holds(?N, ?O, ?P, ?Q)

- check 1 holds(2, Harbour, 7, 2)
- check 1 holds(1, Station, 7, 3)
- check 1 holds(3, Mill, 3, 0)
- check 1 holds(4, Castle, 0, -5)

### check 1 fails(?N, ?O, ?P, ?Q)

No answers.

### check 2 holds(?N)

- check 2 holds(Station)

### check 2 fails(?N)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(2, Harbour, 7, 2)
- question 1(1, Station, 7, 3)
- question 1(3, Mill, 3, 0)
- question 1(4, Castle, 0, -5)

### place(?E, ?F, ?G, ?H)

- place(2, Harbour, 7, 2)
- place(1, Station, 7, 3)
- place(3, Mill, 3, 0)
- place(4, Castle, 0, -5)

### record(?I, ?J, ?K)

- record(Harbour, 7, 2)
- record(Station, 7, 3)
- record(Mill, 3, 0)
- record(Castle, 0, -5)

### ahead(?L, Harbour)

- ahead(Station, Harbour)

### md:count(\[Station\], ?M)

- md:count(\[Station\], 1)

### md:is(?N, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?O)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### ahead(?L, Station)

No answers.

### md:count("\[\]", ?M)

- md:count("\[\]", 0)

### md:is(?N, md:native(`add(1, 0)`, \[0\]))

- md:is(1, md:native(`add(1, 0)`, \[0\]))

### md:eval(md:native(`add(1, 0)`, \[0\]), ?P)

- md:eval(md:native(`add(1, 0)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### ahead(?L, Mill)

- ahead(Harbour, Mill)
- ahead(Station, Mill)

### md:count(\[Harbour, Station\], ?M)

- md:count(\[Harbour, Station\], 2)

### md:is(?N, md:native(`add(1, 2)`, \[2\]))

- md:is(3, md:native(`add(1, 2)`, \[2\]))

### md:eval(md:native(`add(1, 2)`, \[2\]), ?Q)

- md:eval(md:native(`add(1, 2)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### ahead(?L, Castle)

- ahead(Harbour, Castle)
- ahead(Station, Castle)
- ahead(Mill, Castle)

### md:count(\[Harbour, Mill, Station\], ?M)

- md:count(\[Harbour, Mill, Station\], 3)

### md:is(?N, md:native(`add(1, 3)`, \[3\]))

- md:is(4, md:native(`add(1, 3)`, \[3\]))

### md:eval(md:native(`add(1, 3)`, \[3\]), ?R)

- md:eval(md:native(`add(1, 3)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### played(?S, ?T, ?U, ?V)

- played(Harbour, Mill, 2, 1)
- played(Station, Castle, 1, 0)
- played(Harbour, Station, 1, 1)
- played(Mill, Castle, 3, 0)
- played(Castle, Harbour, 1, 2)
- played(Station, Mill, 2, 0)
- played(Mill, Harbour, 1, 2)
- played(Castle, Station, 0, 1)
- played(Station, Harbour, 1, 1)
- played(Castle, Mill, 0, 3)
- played(Harbour, Castle, 2, 1)
- played(Mill, Station, 0, 2)

### points(Harbour, ?W, ?X)

- points(Harbour, Station, 1)
- points(Harbour, Mill, 3)
- points(Harbour, Castle, 3)

### md:number(1)

Yes.

### md:number(3)

Yes.

### md:sum(\[1, 3, 3\], ?Y)

- md:sum(\[1, 3, 3\], 7)

### played(Harbour, ?Z, ?A1, ?B1)

- played(Harbour, Mill, 2, 1)
- played(Harbour, Station, 1, 1)
- played(Harbour, Castle, 2, 1)

### md:number(2)

Yes.

### md:is(?C1, md:native(`sub(2, 1)`, \[2, 1\]))

- md:is(1, md:native(`sub(2, 1)`, \[2, 1\]))

### md:eval(md:native(`sub(2, 1)`, \[2, 1\]), ?D1)

- md:eval(md:native(`sub(2, 1)`, \[2, 1\]), 1)

### md:all\_native(\[2, 1\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?C1, md:native(`sub(1, 1)`, \[1, 1\]))

- md:is(0, md:native(`sub(1, 1)`, \[1, 1\]))

### md:eval(md:native(`sub(1, 1)`, \[1, 1\]), ?E1)

- md:eval(md:native(`sub(1, 1)`, \[1, 1\]), 0)

### md:all\_native(\[1, 1\])

Yes.

### md:sum(\[0, 1, 1\], ?F1)

- md:sum(\[0, 1, 1\], 2)

### points(Station, ?W, ?X)

- points(Station, Harbour, 1)
- points(Station, Castle, 3)
- points(Station, Mill, 3)

### played(Station, ?Z, ?A1, ?B1)

- played(Station, Castle, 1, 0)
- played(Station, Mill, 2, 0)
- played(Station, Harbour, 1, 1)

### md:number(0)

Yes.

### md:is(?C1, md:native(`sub(1, 0)`, \[1, 0\]))

- md:is(1, md:native(`sub(1, 0)`, \[1, 0\]))

### md:eval(md:native(`sub(1, 0)`, \[1, 0\]), ?G1)

- md:eval(md:native(`sub(1, 0)`, \[1, 0\]), 1)

### md:all\_native(\[1, 0\])

Yes.

### md:is(?C1, md:native(`sub(2, 0)`, \[2, 0\]))

- md:is(2, md:native(`sub(2, 0)`, \[2, 0\]))

### md:eval(md:native(`sub(2, 0)`, \[2, 0\]), ?H1)

- md:eval(md:native(`sub(2, 0)`, \[2, 0\]), 2)

### md:all\_native(\[2, 0\])

Yes.

### md:sum(\[0, 1, 2\], ?F1)

- md:sum(\[0, 1, 2\], 3)

### points(Mill, ?W, ?X)

- points(Mill, Castle, 3)
- points(Mill, Harbour, 0)
- points(Mill, Station, 0)

### md:sum(\[0, 0, 3\], ?Y)

- md:sum(\[0, 0, 3\], 3)

### played(Mill, ?Z, ?A1, ?B1)

- played(Mill, Castle, 3, 0)
- played(Mill, Harbour, 1, 2)
- played(Mill, Station, 0, 2)

### md:is(?C1, md:native(`sub(3, 0)`, \[3, 0\]))

- md:is(3, md:native(`sub(3, 0)`, \[3, 0\]))

### md:eval(md:native(`sub(3, 0)`, \[3, 0\]), ?I1)

- md:eval(md:native(`sub(3, 0)`, \[3, 0\]), 3)

### md:all\_native(\[3, 0\])

Yes.

### md:is(?C1, md:native(`sub(1, 2)`, \[1, 2\]))

- md:is(-1, md:native(`sub(1, 2)`, \[1, 2\]))

### md:eval(md:native(`sub(1, 2)`, \[1, 2\]), ?J1)

- md:eval(md:native(`sub(1, 2)`, \[1, 2\]), -1)

### md:all\_native(\[1, 2\])

Yes.

### md:is(?C1, md:native(`sub(0, 2)`, \[0, 2\]))

- md:is(-2, md:native(`sub(0, 2)`, \[0, 2\]))

### md:eval(md:native(`sub(0, 2)`, \[0, 2\]), ?K1)

- md:eval(md:native(`sub(0, 2)`, \[0, 2\]), -2)

### md:all\_native(\[0, 2\])

Yes.

### md:sum(\[-2, -1, 3\], ?F1)

- md:sum(\[-2, -1, 3\], 0)

### points(Castle, ?W, ?X)

- points(Castle, Harbour, 0)
- points(Castle, Station, 0)
- points(Castle, Mill, 0)

### md:sum(\[0, 0, 0\], ?Y)

- md:sum(\[0, 0, 0\], 0)

### played(Castle, ?Z, ?A1, ?B1)

- played(Castle, Harbour, 1, 2)
- played(Castle, Station, 0, 1)
- played(Castle, Mill, 0, 3)

### md:is(?C1, md:native(`sub(0, 1)`, \[0, 1\]))

- md:is(-1, md:native(`sub(0, 1)`, \[0, 1\]))

### md:eval(md:native(`sub(0, 1)`, \[0, 1\]), ?L1)

- md:eval(md:native(`sub(0, 1)`, \[0, 1\]), -1)

### md:all\_native(\[0, 1\])

Yes.

### md:is(?C1, md:native(`sub(0, 3)`, \[0, 3\]))

- md:is(-3, md:native(`sub(0, 3)`, \[0, 3\]))

### md:eval(md:native(`sub(0, 3)`, \[0, 3\]), ?M1)

- md:eval(md:native(`sub(0, 3)`, \[0, 3\]), -3)

### md:all\_native(\[0, 3\])

Yes.

### md:sum(\[-3, -1, -1\], ?F1)

- md:sum(\[-3, -1, -1\], -5)

### md:added(\[-3, -1, -1\], 0, none, ?N1)

- md:added(\[-3, -1, -1\], 0, none, -5)

### md:run(sum, \[-3, -1, -1\], ?O1, ?P1)

No answers.

### md:number(-3)

Yes.

### md:exactly(0, -3, ?Q1)

- md:exactly(0, -3, -3)

### md:added(\[-1, -1\], -3, none, ?R1)

- md:added(\[-1, -1\], -3, none, -5)

### md:run(sum, \[-1, -1\], ?S1, ?T1)

No answers.

### md:number(-1)

Yes.

### md:exactly(-3, -1, ?U1)

- md:exactly(-3, -1, -4)

### md:added(\[-1\], -4, none, ?V1)

- md:added(\[-1\], -4, none, -5)

### md:run(sum, \[-1\], ?W1, ?X1)

No answers.

### md:exactly(-4, -1, ?Y1)

- md:exactly(-4, -1, -5)

### md:added("\[\]", -5, none, ?Z1)

- md:added("\[\]", -5, none, -5)

### md:added(\[0, 0, 0\], 0, none, ?A2)

- md:added(\[0, 0, 0\], 0, none, 0)

### md:run(sum, \[0, 0, 0\], ?B2, ?C2)

No answers.

### md:exactly(0, 0, ?D2)

- md:exactly(0, 0, 0)

### md:added(\[0, 0\], 0, none, ?E2)

- md:added(\[0, 0\], 0, none, 0)

### md:run(sum, \[0, 0\], ?F2, ?G2)

No answers.

### md:added(\[0\], 0, none, ?H2)

- md:added(\[0\], 0, none, 0)

### md:run(sum, \[0\], ?I2, ?J2)

No answers.

### md:added("\[\]", 0, none, ?K2)

- md:added("\[\]", 0, none, 0)

### md:added(\[-2, -1, 3\], 0, none, ?L2)

- md:added(\[-2, -1, 3\], 0, none, 0)

### md:run(sum, \[-2, -1, 3\], ?M2, ?N2)

No answers.

### md:number(-2)

Yes.

### md:exactly(0, -2, ?O2)

- md:exactly(0, -2, -2)

### md:added(\[-1, 3\], -2, none, ?P2)

- md:added(\[-1, 3\], -2, none, 0)

### md:run(sum, \[-1, 3\], ?Q2, ?R2)

No answers.

### md:exactly(-2, -1, ?S2)

- md:exactly(-2, -1, -3)

### md:added(\[3\], -3, none, ?T2)

- md:added(\[3\], -3, none, 0)

### md:run(sum, \[3\], ?U2, ?V2)

No answers.

### md:exactly(-3, 3, ?W2)

- md:exactly(-3, 3, 0)

### md:added(\[0, 0, 3\], 0, none, ?X2)

- md:added(\[0, 0, 3\], 0, none, 3)

### md:run(sum, \[0, 0, 3\], ?Y2, ?Z2)

No answers.

### md:added(\[0, 3\], 0, none, ?A3)

- md:added(\[0, 3\], 0, none, 3)

### md:run(sum, \[0, 3\], ?B3, ?C3)

No answers.

### md:added(\[3\], 0, none, ?D3)

- md:added(\[3\], 0, none, 3)

### md:exactly(0, 3, ?E3)

- md:exactly(0, 3, 3)

### md:added("\[\]", 3, none, ?F3)

- md:added("\[\]", 3, none, 3)

### md:added(\[0, 1, 2\], 0, none, ?G3)

- md:added(\[0, 1, 2\], 0, none, 3)

### md:run(sum, \[0, 1, 2\], ?H3, ?I3)

No answers.

### md:added(\[1, 2\], 0, none, ?J3)

- md:added(\[1, 2\], 0, none, 3)

### md:run(sum, \[1, 2\], ?K3, ?L3)

No answers.

### md:exactly(0, 1, ?M3)

- md:exactly(0, 1, 1)

### md:added(\[2\], 1, none, ?N3)

- md:added(\[2\], 1, none, 3)

### md:run(sum, \[2\], ?O3, ?P3)

No answers.

### md:exactly(1, 2, ?Q3)

- md:exactly(1, 2, 3)

### md:added(\[0, 1, 1\], 0, none, ?R3)

- md:added(\[0, 1, 1\], 0, none, 2)

### md:run(sum, \[0, 1, 1\], ?S3, ?T3)

No answers.

### md:added(\[1, 1\], 0, none, ?U3)

- md:added(\[1, 1\], 0, none, 2)

### md:run(sum, \[1, 1\], ?V3, ?W3)

No answers.

### md:added(\[1\], 1, none, ?X3)

- md:added(\[1\], 1, none, 2)

### md:run(sum, \[1\], ?Y3, ?Z3)

No answers.

### md:exactly(1, 1, ?A4)

- md:exactly(1, 1, 2)

### md:added("\[\]", 2, none, ?B4)

- md:added("\[\]", 2, none, 2)

### md:added(\[1, 3, 3\], 0, none, ?C4)

- md:added(\[1, 3, 3\], 0, none, 7)

### md:run(sum, \[1, 3, 3\], ?D4, ?E4)

No answers.

### md:added(\[3, 3\], 1, none, ?F4)

- md:added(\[3, 3\], 1, none, 7)

### md:run(sum, \[3, 3\], ?G4, ?H4)

No answers.

### md:exactly(1, 3, ?I4)

- md:exactly(1, 3, 4)

### md:added(\[3\], 4, none, ?J4)

- md:added(\[3\], 4, none, 7)

### md:exactly(4, 3, ?K4)

- md:exactly(4, 3, 7)

### md:added("\[\]", 7, none, ?L4)

- md:added("\[\]", 7, none, 7)

### md:ordered(2)

Yes.

### md:ordered(1)

Yes.

### md:compare(gt, 2, 1)

Yes.

### md:order(2, 1, ?M4)

- md:order(2, 1, "\>")

### md:srl\_compare(2, 1, ?N4)

- md:srl\_compare(2, 1, "\>")

### md:ordered(0)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?O4)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?P4)

- md:srl\_compare(1, 0, "\>")

### md:compare(gt, 1, 1)

No.

### md:order(1, 1, ?Q4)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?R4)

- md:srl\_compare(1, 1, "=")

### md:ordered(3)

Yes.

### md:compare(gt, 3, 0)

Yes.

### md:order(3, 0, ?S4)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?T4)

- md:srl\_compare(3, 0, "\>")

### md:compare(gt, 1, 2)

No.

### md:order(1, 2, ?U4)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?V4)

- md:srl\_compare(1, 2, "\<")

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?W4)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?X4)

- md:srl\_compare(2, 0, "\>")

### md:compare(gt, 0, 1)

No.

### md:order(0, 1, ?Y4)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?Z4)

- md:srl\_compare(0, 1, "\<")

### md:compare(gt, 0, 3)

No.

### md:order(0, 3, ?A5)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?B5)

- md:srl\_compare(0, 3, "\<")

### md:compare(gt, 0, 2)

No.

### md:order(0, 2, ?C5)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?D5)

- md:srl\_compare(0, 2, "\<")

### played(?E5, ?F5, ?G5, ?G5)

- played(Harbour, Station, 1, 1)
- played(Station, Harbour, 1, 1)

### md:compare(lt, 2, 1)

No.

### md:compare(lt, 1, 0)

No.

### md:compare(lt, 1, 1)

No.

### md:compare(lt, 3, 0)

No.

### md:compare(lt, 1, 2)

Yes.

### md:compare(lt, 2, 0)

No.

### md:compare(lt, 0, 1)

Yes.

### md:compare(lt, 0, 3)

Yes.

### md:compare(lt, 0, 2)

Yes.

### md:ordered(7)

Yes.

### md:number(7)

Yes.

### md:compare(gt, 7, 7)

No.

### md:order(7, 7, ?H5)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?I5)

- md:srl\_compare(7, 7, "=")

### md:compare(gt, 3, 7)

No.

### md:order(3, 7, ?J5)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?K5)

- md:srl\_compare(3, 7, "\<")

### md:compare(gt, 0, 7)

No.

### md:order(0, 7, ?L5)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?M5)

- md:srl\_compare(0, 7, "\<")

### md:compare(gt, 7, 3)

Yes.

### md:order(7, 3, ?N5)

- md:order(7, 3, "\>")

### md:srl\_compare(7, 3, ?O5)

- md:srl\_compare(7, 3, "\>")

### md:compare(gt, 3, 3)

No.

### md:order(3, 3, ?P5)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?Q5)

- md:srl\_compare(3, 3, "=")

### md:compare(gt, 7, 0)

Yes.

### md:order(7, 0, ?R5)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?S5)

- md:srl\_compare(7, 0, "\>")

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?T5)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?U5)

- md:srl\_compare(0, 0, "=")

### record(?V5, 7, ?W5)

- record(Harbour, 7, 2)
- record(Station, 7, 3)

### md:compare(gt, 2, 2)

No.

### md:order(2, 2, ?X5)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?Y5)

- md:srl\_compare(2, 2, "=")

### md:compare(gt, 3, 2)

Yes.

### md:order(3, 2, ?Z5)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?A6)

- md:srl\_compare(3, 2, "\>")

### md:compare(gt, 2, 3)

No.

### md:order(2, 3, ?B6)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?C6)

- md:srl\_compare(2, 3, "\<")

### record(?V5, 3, ?W5)

- record(Mill, 3, 0)

### record(?V5, 0, ?W5)

- record(Castle, 0, -5)

### md:ordered(-5)

Yes.

### md:number(-5)

Yes.

### md:compare(gt, -5, -5)

No.

### md:order(-5, -5, ?D6)

- md:order(-5, -5, "=")

### md:srl\_compare(-5, -5, ?E6)

- md:srl\_compare(-5, -5, "=")

### question 2(?F6)

- question 2(Station)

### leader(?G6)

- leader(Station)

### place(1, ?H6, ?I6, ?J6)

- place(1, Station, 7, 3)

### check 1 holds(?K6, ?L6, ?M6, ?N6)

- check 1 holds(2, Harbour, 7, 2)
- check 1 holds(1, Station, 7, 3)
- check 1 holds(3, Mill, 3, 0)
- check 1 holds(4, Castle, 0, -5)

### md:count(\[\[Castle, 2, 1\], \[Mill, 2, 1\], \[Station, 1, 1\]\], ?O6)

- md:count(\[\[Castle, 2, 1\], \[Mill, 2, 1\], \[Station, 1, 1\]\], 3)

### md:compare(eq, 3, 3)

Yes.

### md:compare(le, 7, 9)

Yes.

### md:order(7, 9, ?P6)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?Q6)

- md:srl\_compare(7, 9, "\<")

### md:count(\[\[Castle, 1, 0\], \[Harbour, 1, 1\], \[Mill, 2, 0\]\], ?O6)

- md:count(\[\[Castle, 1, 0\], \[Harbour, 1, 1\], \[Mill, 2, 0\]\], 3)

### md:count(\[\[Castle, 3, 0\], \[Harbour, 1, 2\], \[Station, 0, 2\]\], ?O6)

- md:count(\[\[Castle, 3, 0\], \[Harbour, 1, 2\], \[Station, 0, 2\]\], 3)

### md:compare(le, 3, 9)

Yes.

### md:order(3, 9, ?R6)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?S6)

- md:srl\_compare(3, 9, "\<")

### md:count(\[\[Harbour, 1, 2\], \[Mill, 0, 3\], \[Station, 0, 1\]\], ?O6)

- md:count(\[\[Harbour, 1, 2\], \[Mill, 0, 3\], \[Station, 0, 1\]\], 3)

### md:compare(le, 0, 9)

Yes.

### md:order(0, 9, ?T6)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?U6)

- md:srl\_compare(0, 9, "\<")

### check 1 fails(?V6, ?W6, ?X6, ?Y6)

No answers.

### check 1 holds(2, Harbour, 7, 2)

Yes.

### check 1 holds(1, Station, 7, 3)

Yes.

### check 1 holds(3, Mill, 3, 0)

Yes.

### check 1 holds(4, Castle, 0, -5)

Yes.

### check 2 holds(?Z6)

- check 2 holds(Station)

### md:sum(\[-5, 0, 2, 3\], ?A7)

- md:sum(\[-5, 0, 2, 3\], 0)

### md:compare(eq, 0, 0)

Yes.

### md:added(\[-5, 0, 2, 3\], 0, none, ?B7)

- md:added(\[-5, 0, 2, 3\], 0, none, 0)

### md:run(sum, \[-5, 0, 2, 3\], ?C7, ?D7)

No answers.

### md:exactly(0, -5, ?E7)

- md:exactly(0, -5, -5)

### md:added(\[0, 2, 3\], -5, none, ?F7)

- md:added(\[0, 2, 3\], -5, none, 0)

### md:run(sum, \[0, 2, 3\], ?G7, ?H7)

No answers.

### md:exactly(-5, 0, ?I7)

- md:exactly(-5, 0, -5)

### md:added(\[2, 3\], -5, none, ?J7)

- md:added(\[2, 3\], -5, none, 0)

### md:run(sum, \[2, 3\], ?K7, ?L7)

No answers.

### md:exactly(-5, 2, ?M7)

- md:exactly(-5, 2, -3)

### check 2 fails(?N7)

No answers.

### check 2 holds(Station)

Yes.

### leader(Station)

Yes.

### place(1, Station, 7, 3)

Yes.

### place(2, Harbour, 7, 2)

Yes.

### place(3, Mill, 3, 0)

Yes.

### place(4, Castle, 0, -5)

Yes.

### md:added(\[-3, -1, -1\], 0, none, -5)

Yes.

### md:added(\[-1, -1\], -3, none, -5)

Yes.

### md:added(\[-1\], -4, none, -5)

Yes.

### md:added("\[\]", -5, none, -5)

Yes.

### md:added(\[0, 0, 0\], 0, none, 0)

Yes.

### md:added(\[0, 0\], 0, none, 0)

Yes.

### md:added(\[0\], 0, none, 0)

Yes.

### md:added("\[\]", 0, none, 0)

Yes.

### md:added(\[-2, -1, 3\], 0, none, 0)

Yes.

### md:added(\[-1, 3\], -2, none, 0)

Yes.

### md:added(\[3\], -3, none, 0)

Yes.

### md:added(\[0, 0, 3\], 0, none, 3)

Yes.

### md:added(\[0, 3\], 0, none, 3)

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

### md:added(\[0, 1, 1\], 0, none, 2)

Yes.

### md:added(\[1, 1\], 0, none, 2)

Yes.

### md:added(\[1\], 1, none, 2)

Yes.

### md:added("\[\]", 2, none, 2)

Yes.

### md:added(\[1, 3, 3\], 0, none, 7)

Yes.

### md:added(\[3, 3\], 1, none, 7)

Yes.

### md:added(\[3\], 4, none, 7)

Yes.

### md:added("\[\]", 7, none, 7)

Yes.

### md:added(\[-5, 0, 2, 3\], 0, none, 0)

Yes.

### md:added(\[0, 2, 3\], -5, none, 0)

Yes.

### md:added(\[2, 3\], -5, none, 0)

Yes.
