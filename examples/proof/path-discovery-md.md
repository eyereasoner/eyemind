# Proof in Logic Markdown

## Answers

### travel(?route, ?stops)

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- travel(\[Ostend, Liège, Palma, Prague\], 2)

## Check results

### travel((Ostend, Liège, ?stop, Prague), ?stops)

- [x] travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- [x] travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- [x] travel(\[Ostend, Liège, Palma, Prague\], 2)

### travel(?route, ?stops)

- [x] travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- [x] travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- [x] travel(\[Ostend, Liège, Palma, Prague\], 2)

## Steps

### question 1(\[Ostend, Liège, Heraklion, Prague\], 2)

Clause 17, line 56:

?route = \[Ostend, Liège, Heraklion, Prague\], ?stops = 2

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)

### travel(\[Ostend, Liège, Heraklion, Prague\], 2)

Clause 16, line 48:

?n = 3, ?to = Prague, ?route = \[Ostend, Liège, Heraklion, Prague\], ?from = Ostend, ?stops = 2

- route(3, Prague, \[Ostend, Liège, Heraklion, Prague\])
- trip(Ostend, Prague)
- ?n must be a number
- 2 = 3 - 1

### route(3, Prague, \[Ostend, Liège, Heraklion, Prague\])

Clause 15, line 39:

?n = 2, ?here = Heraklion, ?route = \[Ostend, Liège, Heraklion\], ?there = Prague, ?most = 3, ?next = 3, `Joined0` = \[Ostend, Liège, Heraklion, Prague\]

- route(2, Heraklion, \[Ostend, Liège, Heraklion\])
- flight(Heraklion, Prague)
- flights(3)
- ?n must be a whole number, because it counts
- Prague not in \[Ostend, Liège, Heraklion\]
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- \[Ostend, Liège, Heraklion, Prague\] = (...\[Ostend, Liège, Heraklion\], Prague)

### route(2, Heraklion, \[Ostend, Liège, Heraklion\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Heraklion, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Heraklion\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Heraklion)
- flights(3)
- ?n must be a whole number, because it counts
- Heraklion not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Heraklion\] = (...\[Ostend, Liège\], Heraklion)

### route(1, Liège, \[Ostend, Liège\])

Clause 15, line 39:

?n = 0, ?here = Ostend, ?route = \[Ostend\], ?there = Liège, ?most = 3, ?next = 1, `Joined0` = \[Ostend, Liège\]

- route(0, Ostend, \[Ostend\])
- flight(Ostend, Liège)
- flights(3)
- ?n must be a whole number, because it counts
- Liège not in \[Ostend\]
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- \[Ostend, Liège\] = (...\[Ostend\], Liège)

### route(0, Ostend, \[Ostend\])

Clause 14, line 33:

?from = Ostend, ?to = Prague

- trip(Ostend, Prague)

### question 1(\[Ostend, Liège, Rhodes, Prague\], 2)

Clause 17, line 56:

?route = \[Ostend, Liège, Rhodes, Prague\], ?stops = 2

- travel(\[Ostend, Liège, Rhodes, Prague\], 2)

### travel(\[Ostend, Liège, Rhodes, Prague\], 2)

Clause 16, line 48:

?n = 3, ?to = Prague, ?route = \[Ostend, Liège, Rhodes, Prague\], ?from = Ostend, ?stops = 2

- route(3, Prague, \[Ostend, Liège, Rhodes, Prague\])
- trip(Ostend, Prague)
- ?n must be a number
- 2 = 3 - 1

### route(3, Prague, \[Ostend, Liège, Rhodes, Prague\])

Clause 15, line 39:

?n = 2, ?here = Rhodes, ?route = \[Ostend, Liège, Rhodes\], ?there = Prague, ?most = 3, ?next = 3, `Joined0` = \[Ostend, Liège, Rhodes, Prague\]

- route(2, Rhodes, \[Ostend, Liège, Rhodes\])
- flight(Rhodes, Prague)
- flights(3)
- ?n must be a whole number, because it counts
- Prague not in \[Ostend, Liège, Rhodes\]
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- \[Ostend, Liège, Rhodes, Prague\] = (...\[Ostend, Liège, Rhodes\], Prague)

### route(2, Rhodes, \[Ostend, Liège, Rhodes\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Rhodes, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Rhodes\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Rhodes)
- flights(3)
- ?n must be a whole number, because it counts
- Rhodes not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Rhodes\] = (...\[Ostend, Liège\], Rhodes)

### question 1(\[Ostend, Liège, Palma, Prague\], 2)

Clause 17, line 56:

?route = \[Ostend, Liège, Palma, Prague\], ?stops = 2

- travel(\[Ostend, Liège, Palma, Prague\], 2)

### travel(\[Ostend, Liège, Palma, Prague\], 2)

Clause 16, line 48:

?n = 3, ?to = Prague, ?route = \[Ostend, Liège, Palma, Prague\], ?from = Ostend, ?stops = 2

- route(3, Prague, \[Ostend, Liège, Palma, Prague\])
- trip(Ostend, Prague)
- ?n must be a number
- 2 = 3 - 1

### route(3, Prague, \[Ostend, Liège, Palma, Prague\])

Clause 15, line 39:

?n = 2, ?here = Palma, ?route = \[Ostend, Liège, Palma\], ?there = Prague, ?most = 3, ?next = 3, `Joined0` = \[Ostend, Liège, Palma, Prague\]

- route(2, Palma, \[Ostend, Liège, Palma\])
- flight(Palma, Prague)
- flights(3)
- ?n must be a whole number, because it counts
- Prague not in \[Ostend, Liège, Palma\]
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- \[Ostend, Liège, Palma, Prague\] = (...\[Ostend, Liège, Palma\], Prague)

### route(2, Palma, \[Ostend, Liège, Palma\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Palma, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Palma\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Palma)
- flights(3)
- ?n must be a whole number, because it counts
- Palma not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Palma\] = (...\[Ostend, Liège\], Palma)

### route(2, Agadir, \[Ostend, Liège, Agadir\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Agadir, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Agadir\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Agadir)
- flights(3)
- ?n must be a whole number, because it counts
- Agadir not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Agadir\] = (...\[Ostend, Liège\], Agadir)

### route(2, Bastia, \[Ostend, Liège, Bastia\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Bastia, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Bastia\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Bastia)
- flights(3)
- ?n must be a whole number, because it counts
- Bastia not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Bastia\] = (...\[Ostend, Liège\], Bastia)

### route(2, Ajaccio, \[Ostend, Liège, Ajaccio\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Ajaccio, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Ajaccio\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Ajaccio)
- flights(3)
- ?n must be a whole number, because it counts
- Ajaccio not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Ajaccio\] = (...\[Ostend, Liège\], Ajaccio)

### route(2, Lille, \[Ostend, Liège, Lille\])

Clause 15, line 39:

?n = 1, ?here = Liège, ?route = \[Ostend, Liège\], ?there = Lille, ?most = 3, ?next = 2, `Joined0` = \[Ostend, Liège, Lille\]

- route(1, Liège, \[Ostend, Liège\])
- flight(Liège, Lille)
- flights(3)
- ?n must be a whole number, because it counts
- Lille not in \[Ostend, Liège\]
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- \[Ostend, Liège, Lille\] = (...\[Ostend, Liège\], Lille)

### check 1 holds(Heraklion, 2)

Clause 19, line 62:

?stop = Heraklion, ?stops = 2

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- flight(Liège, Heraklion)
- flight(Heraklion, Prague)
- 2 = 2

### check 1 holds(Rhodes, 2)

Clause 19, line 62:

?stop = Rhodes, ?stops = 2

- travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- flight(Liège, Rhodes)
- flight(Rhodes, Prague)
- 2 = 2

### check 1 holds(Palma, 2)

Clause 19, line 62:

?stop = Palma, ?stops = 2

- travel(\[Ostend, Liège, Palma, Prague\], 2)
- flight(Liège, Palma)
- flight(Palma, Prague)
- 2 = 2

### check 2 holds(\[Ostend, Liège, Heraklion, Prague\], 2)

Clause 23, line 68:

?route = \[Ostend, Liège, Heraklion, Prague\], ?stops = 2, `Length0` = 4

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- 4 = length(\[Ostend, Liège, Heraklion, Prague\])
- ?stops must be a number
- 4 = 2 + 2
- 2 \<= 2

### check 2 holds(\[Ostend, Liège, Rhodes, Prague\], 2)

Clause 23, line 68:

?route = \[Ostend, Liège, Rhodes, Prague\], ?stops = 2, `Length0` = 4

- travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- 4 = length(\[Ostend, Liège, Rhodes, Prague\])
- ?stops must be a number
- 4 = 2 + 2
- 2 \<= 2

### check 2 holds(\[Ostend, Liège, Palma, Prague\], 2)

Clause 23, line 68:

?route = \[Ostend, Liège, Palma, Prague\], ?stops = 2, `Length0` = 4

- travel(\[Ostend, Liège, Palma, Prague\], 2)
- 4 = length(\[Ostend, Liège, Palma, Prague\])
- ?stops must be a number
- 4 = 2 + 2
- 2 \<= 2

## Derived facts

### question 1(?A, ?B)

- question 1(\[Ostend, Liège, Heraklion, Prague\], 2)
- question 1(\[Ostend, Liège, Rhodes, Prague\], 2)
- question 1(\[Ostend, Liège, Palma, Prague\], 2)

### travel(?A, ?B)

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- travel(\[Ostend, Liège, Palma, Prague\], 2)

### route(?A, ?B, ?C)

- route(0, Ostend, \[Ostend\])
- route(1, Liège, \[Ostend, Liège\])
- route(2, Agadir, \[Ostend, Liège, Agadir\])
- route(2, Bastia, \[Ostend, Liège, Bastia\])
- route(2, Ajaccio, \[Ostend, Liège, Ajaccio\])
- route(2, Lille, \[Ostend, Liège, Lille\])
- route(2, Heraklion, \[Ostend, Liège, Heraklion\])
- route(2, Rhodes, \[Ostend, Liège, Rhodes\])
- route(2, Palma, \[Ostend, Liège, Palma\])
- route(3, Prague, \[Ostend, Liège, Heraklion, Prague\])
- route(3, Prague, \[Ostend, Liège, Rhodes, Prague\])
- route(3, Prague, \[Ostend, Liège, Palma, Prague\])

### check 1 holds(?A, ?B)

- check 1 holds(Heraklion, 2)
- check 1 holds(Rhodes, 2)
- check 1 holds(Palma, 2)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A, ?B)

- check 2 holds(\[Ostend, Liège, Heraklion, Prague\], 2)
- check 2 holds(\[Ostend, Liège, Rhodes, Prague\], 2)
- check 2 holds(\[Ostend, Liège, Palma, Prague\], 2)

### check 2 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[Ostend, Liège, Heraklion, Prague\], 2)
- question 1(\[Ostend, Liège, Rhodes, Prague\], 2)
- question 1(\[Ostend, Liège, Palma, Prague\], 2)

### travel(?C, ?D)

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- travel(\[Ostend, Liège, Palma, Prague\], 2)

### route(?E, ?F, ?G)

- route(0, Ostend, \[Ostend\])
- route(1, Liège, \[Ostend, Liège\])
- route(2, Agadir, \[Ostend, Liège, Agadir\])
- route(2, Bastia, \[Ostend, Liège, Bastia\])
- route(2, Ajaccio, \[Ostend, Liège, Ajaccio\])
- route(2, Lille, \[Ostend, Liège, Lille\])
- route(2, Heraklion, \[Ostend, Liège, Heraklion\])
- route(2, Rhodes, \[Ostend, Liège, Rhodes\])
- route(2, Palma, \[Ostend, Liège, Palma\])
- route(3, Prague, \[Ostend, Liège, Heraklion, Prague\])
- route(3, Prague, \[Ostend, Liège, Rhodes, Prague\])
- route(3, Prague, \[Ostend, Liège, Palma, Prague\])

### md:in(Liège, \[Ostend\])

No.

### md:list(\[Ostend\])

Yes.

### md:member(Liège, \[Ostend\])

No.

### md:member(Liège, "\[\]")

No.

### md:join(\[`all(['Ostend'])`, `one('Liège')`\], ?H)

- md:join(\[`all(['Ostend'])`, `one('Liège')`\], \[Ostend, Liège\])

### md:join(\[`one('Liège')`\], ?I)

- md:join(\[`one('Liège')`\], \[Liège\])

### md:join("\[\]", ?J)

- md:join("\[\]", "\[\]")

### md:append(\[Ostend\], \[Liège\], ?K)

- md:append(\[Ostend\], \[Liège\], \[Ostend, Liège\])

### md:append("\[\]", \[Liège\], ?L)

- md:append("\[\]", \[Liège\], \[Liège\])

### md:in(Agadir, \[Ostend, Liège\])

No.

### md:list(\[Ostend, Liège\])

Yes.

### md:member(Agadir, \[Ostend, Liège\])

No.

### md:member(Agadir, \[Liège\])

No.

### md:member(Agadir, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Agadir')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Agadir')`\], \[Ostend, Liège, Agadir\])

### md:join(\[`one('Agadir')`\], ?M)

- md:join(\[`one('Agadir')`\], \[Agadir\])

### md:append(\[Ostend, Liège\], \[Agadir\], ?N)

- md:append(\[Ostend, Liège\], \[Agadir\], \[Ostend, Liège, Agadir\])

### md:append(\[Liège\], \[Agadir\], ?O)

- md:append(\[Liège\], \[Agadir\], \[Liège, Agadir\])

### md:append("\[\]", \[Agadir\], ?P)

- md:append("\[\]", \[Agadir\], \[Agadir\])

### md:in(Bastia, \[Ostend, Liège\])

No.

### md:member(Bastia, \[Ostend, Liège\])

No.

### md:member(Bastia, \[Liège\])

No.

### md:member(Bastia, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Bastia')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Bastia')`\], \[Ostend, Liège, Bastia\])

### md:join(\[`one('Bastia')`\], ?Q)

- md:join(\[`one('Bastia')`\], \[Bastia\])

### md:append(\[Ostend, Liège\], \[Bastia\], ?R)

- md:append(\[Ostend, Liège\], \[Bastia\], \[Ostend, Liège, Bastia\])

### md:append(\[Liège\], \[Bastia\], ?S)

- md:append(\[Liège\], \[Bastia\], \[Liège, Bastia\])

### md:append("\[\]", \[Bastia\], ?T)

- md:append("\[\]", \[Bastia\], \[Bastia\])

### md:in(Ajaccio, \[Ostend, Liège\])

No.

### md:member(Ajaccio, \[Ostend, Liège\])

No.

### md:member(Ajaccio, \[Liège\])

No.

### md:member(Ajaccio, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Ajaccio')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Ajaccio')`\], \[Ostend, Liège, Ajaccio\])

### md:join(\[`one('Ajaccio')`\], ?U)

- md:join(\[`one('Ajaccio')`\], \[Ajaccio\])

### md:append(\[Ostend, Liège\], \[Ajaccio\], ?V)

- md:append(\[Ostend, Liège\], \[Ajaccio\], \[Ostend, Liège, Ajaccio\])

### md:append(\[Liège\], \[Ajaccio\], ?W)

- md:append(\[Liège\], \[Ajaccio\], \[Liège, Ajaccio\])

### md:append("\[\]", \[Ajaccio\], ?X)

- md:append("\[\]", \[Ajaccio\], \[Ajaccio\])

### md:in(Lille, \[Ostend, Liège\])

No.

### md:member(Lille, \[Ostend, Liège\])

No.

### md:member(Lille, \[Liège\])

No.

### md:member(Lille, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Lille')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Lille')`\], \[Ostend, Liège, Lille\])

### md:join(\[`one('Lille')`\], ?Y)

- md:join(\[`one('Lille')`\], \[Lille\])

### md:append(\[Ostend, Liège\], \[Lille\], ?Z)

- md:append(\[Ostend, Liège\], \[Lille\], \[Ostend, Liège, Lille\])

### md:append(\[Liège\], \[Lille\], ?A1)

- md:append(\[Liège\], \[Lille\], \[Liège, Lille\])

### md:append("\[\]", \[Lille\], ?B1)

- md:append("\[\]", \[Lille\], \[Lille\])

### md:in(Heraklion, \[Ostend, Liège\])

No.

### md:member(Heraklion, \[Ostend, Liège\])

No.

### md:member(Heraklion, \[Liège\])

No.

### md:member(Heraklion, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Heraklion')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Heraklion')`\], \[Ostend, Liège, Heraklion\])

### md:join(\[`one('Heraklion')`\], ?C1)

- md:join(\[`one('Heraklion')`\], \[Heraklion\])

### md:append(\[Ostend, Liège\], \[Heraklion\], ?D1)

- md:append(\[Ostend, Liège\], \[Heraklion\], \[Ostend, Liège, Heraklion\])

### md:append(\[Liège\], \[Heraklion\], ?E1)

- md:append(\[Liège\], \[Heraklion\], \[Liège, Heraklion\])

### md:append("\[\]", \[Heraklion\], ?F1)

- md:append("\[\]", \[Heraklion\], \[Heraklion\])

### md:in(Rhodes, \[Ostend, Liège\])

No.

### md:member(Rhodes, \[Ostend, Liège\])

No.

### md:member(Rhodes, \[Liège\])

No.

### md:member(Rhodes, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Rhodes')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Rhodes')`\], \[Ostend, Liège, Rhodes\])

### md:join(\[`one('Rhodes')`\], ?G1)

- md:join(\[`one('Rhodes')`\], \[Rhodes\])

### md:append(\[Ostend, Liège\], \[Rhodes\], ?H1)

- md:append(\[Ostend, Liège\], \[Rhodes\], \[Ostend, Liège, Rhodes\])

### md:append(\[Liège\], \[Rhodes\], ?I1)

- md:append(\[Liège\], \[Rhodes\], \[Liège, Rhodes\])

### md:append("\[\]", \[Rhodes\], ?J1)

- md:append("\[\]", \[Rhodes\], \[Rhodes\])

### md:in(Palma, \[Ostend, Liège\])

No.

### md:member(Palma, \[Ostend, Liège\])

No.

### md:member(Palma, \[Liège\])

No.

### md:member(Palma, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège'])`, `one('Palma')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège'])`, `one('Palma')`\], \[Ostend, Liège, Palma\])

### md:join(\[`one('Palma')`\], ?K1)

- md:join(\[`one('Palma')`\], \[Palma\])

### md:append(\[Ostend, Liège\], \[Palma\], ?L1)

- md:append(\[Ostend, Liège\], \[Palma\], \[Ostend, Liège, Palma\])

### md:append(\[Liège\], \[Palma\], ?M1)

- md:append(\[Liège\], \[Palma\], \[Liège, Palma\])

### md:append("\[\]", \[Palma\], ?N1)

- md:append("\[\]", \[Palma\], \[Palma\])

### md:in(Prague, \[Ostend, Liège, Heraklion\])

No.

### md:list(\[Ostend, Liège, Heraklion\])

Yes.

### md:member(Prague, \[Ostend, Liège, Heraklion\])

No.

### md:member(Prague, \[Liège, Heraklion\])

No.

### md:member(Prague, \[Heraklion\])

No.

### md:member(Prague, "\[\]")

No.

### md:join(\[`all(['Ostend', 'Liège', 'Heraklion'])`, `one('Prague')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège', 'Heraklion'])`, `one('Prague')`\], \[Ostend, Liège, Heraklion, Prague\])

### md:join(\[`one('Prague')`\], ?O1)

- md:join(\[`one('Prague')`\], \[Prague\])

### md:append(\[Ostend, Liège, Heraklion\], \[Prague\], ?P1)

- md:append(\[Ostend, Liège, Heraklion\], \[Prague\], \[Ostend, Liège, Heraklion, Prague\])

### md:append(\[Liège, Heraklion\], \[Prague\], ?Q1)

- md:append(\[Liège, Heraklion\], \[Prague\], \[Liège, Heraklion, Prague\])

### md:append(\[Heraklion\], \[Prague\], ?R1)

- md:append(\[Heraklion\], \[Prague\], \[Heraklion, Prague\])

### md:append("\[\]", \[Prague\], ?S1)

- md:append("\[\]", \[Prague\], \[Prague\])

### md:in(Prague, \[Ostend, Liège, Rhodes\])

No.

### md:list(\[Ostend, Liège, Rhodes\])

Yes.

### md:member(Prague, \[Ostend, Liège, Rhodes\])

No.

### md:member(Prague, \[Liège, Rhodes\])

No.

### md:member(Prague, \[Rhodes\])

No.

### md:join(\[`all(['Ostend', 'Liège', 'Rhodes'])`, `one('Prague')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège', 'Rhodes'])`, `one('Prague')`\], \[Ostend, Liège, Rhodes, Prague\])

### md:append(\[Ostend, Liège, Rhodes\], \[Prague\], ?T1)

- md:append(\[Ostend, Liège, Rhodes\], \[Prague\], \[Ostend, Liège, Rhodes, Prague\])

### md:append(\[Liège, Rhodes\], \[Prague\], ?U1)

- md:append(\[Liège, Rhodes\], \[Prague\], \[Liège, Rhodes, Prague\])

### md:append(\[Rhodes\], \[Prague\], ?V1)

- md:append(\[Rhodes\], \[Prague\], \[Rhodes, Prague\])

### md:in(Prague, \[Ostend, Liège, Palma\])

No.

### md:list(\[Ostend, Liège, Palma\])

Yes.

### md:member(Prague, \[Ostend, Liège, Palma\])

No.

### md:member(Prague, \[Liège, Palma\])

No.

### md:member(Prague, \[Palma\])

No.

### md:join(\[`all(['Ostend', 'Liège', 'Palma'])`, `one('Prague')`\], ?H)

- md:join(\[`all(['Ostend', 'Liège', 'Palma'])`, `one('Prague')`\], \[Ostend, Liège, Palma, Prague\])

### md:append(\[Ostend, Liège, Palma\], \[Prague\], ?W1)

- md:append(\[Ostend, Liège, Palma\], \[Prague\], \[Ostend, Liège, Palma, Prague\])

### md:append(\[Liège, Palma\], \[Prague\], ?X1)

- md:append(\[Liège, Palma\], \[Prague\], \[Liège, Palma, Prague\])

### md:append(\[Palma\], \[Prague\], ?Y1)

- md:append(\[Palma\], \[Prague\], \[Palma, Prague\])

### check 1 holds(?Z1, ?A2)

- check 1 holds(Heraklion, 2)
- check 1 holds(Rhodes, 2)
- check 1 holds(Palma, 2)

### travel(\[Ostend, Liège, ?B2, Prague\], ?C2)

- travel(\[Ostend, Liège, Heraklion, Prague\], 2)
- travel(\[Ostend, Liège, Rhodes, Prague\], 2)
- travel(\[Ostend, Liège, Palma, Prague\], 2)

### check 1 fails(?D2, ?E2)

No answers.

### check 1 holds(Heraklion, 2)

Yes.

### check 1 holds(Rhodes, 2)

Yes.

### check 1 holds(Palma, 2)

Yes.

### check 2 holds(?F2, ?G2)

- check 2 holds(\[Ostend, Liège, Heraklion, Prague\], 2)
- check 2 holds(\[Ostend, Liège, Rhodes, Prague\], 2)
- check 2 holds(\[Ostend, Liège, Palma, Prague\], 2)

### md:length(\[Ostend, Liège, Heraklion, Prague\], ?H2)

- md:length(\[Ostend, Liège, Heraklion, Prague\], 4)

### md:list(\[Ostend, Liège, Heraklion, Prague\])

Yes.

### md:length(\[Ostend, Liège, Rhodes, Prague\], ?H2)

- md:length(\[Ostend, Liège, Rhodes, Prague\], 4)

### md:list(\[Ostend, Liège, Rhodes, Prague\])

Yes.

### md:length(\[Ostend, Liège, Palma, Prague\], ?H2)

- md:length(\[Ostend, Liège, Palma, Prague\], 4)

### md:list(\[Ostend, Liège, Palma, Prague\])

Yes.

### check 2 fails(?I2, ?J2)

No answers.

### check 2 holds(\[Ostend, Liège, Heraklion, Prague\], 2)

Yes.

### check 2 holds(\[Ostend, Liège, Rhodes, Prague\], 2)

Yes.

### check 2 holds(\[Ostend, Liège, Palma, Prague\], 2)

Yes.

### travel(\[Ostend\], -1)

No.

### travel(\[Ostend, Liège, Heraklion, Prague\], 2)

Yes.

### travel(\[Ostend, Liège, Rhodes, Prague\], 2)

Yes.

### travel(\[Ostend, Liège, Palma, Prague\], 2)

Yes.
