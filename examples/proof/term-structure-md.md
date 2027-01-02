# Proof in Logic Markdown

## Answers

### shape(?record, ?kind, ?boxes)

- shape(\[temperature, room, 21\], temperature, 2)
- shape(\[location, sensor, north, 3\], location, 3)
- shape(\[location, sensor, north\], location, 2)
- shape(\[unexpected, on\], unexpected, 1)

### rejected(?record, ?kind, ?boxes)

- rejected(\[location, sensor, north\], location, 2)
- rejected(\[unexpected, on\], unexpected, 1)

### receipt(?record, ?receipt)

- receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

## Check results

### receipt((?kind, ...?values), (accepted, ?kind, ?values))

- [x] receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- [x] receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### rejected(?record, ?kind, ?boxes)

- [x] rejected(\[location, sensor, north\], location, 2)
- [x] rejected(\[unexpected, on\], unexpected, 1)

## Steps

### question 1(\[temperature, room, 21\], temperature, 2)

Clause 11, line 41:

?record = \[temperature, room, 21\], ?kind = temperature, ?boxes = 2

- shape(\[temperature, room, 21\], temperature, 2)

### shape(\[temperature, room, 21\], temperature, 2)

Clause 7, line 20:

?kind = temperature, ?values = \[room, 21\], ?boxes = 2

- record(\[temperature, room, 21\])
- 2 = length(\[room, 21\])

### question 1(\[location, sensor, north, 3\], location, 3)

Clause 11, line 41:

?record = \[location, sensor, north, 3\], ?kind = location, ?boxes = 3

- shape(\[location, sensor, north, 3\], location, 3)

### shape(\[location, sensor, north, 3\], location, 3)

Clause 7, line 20:

?kind = location, ?values = \[sensor, north, 3\], ?boxes = 3

- record(\[location, sensor, north, 3\])
- 3 = length(\[sensor, north, 3\])

### question 1(\[location, sensor, north\], location, 2)

Clause 11, line 41:

?record = \[location, sensor, north\], ?kind = location, ?boxes = 2

- shape(\[location, sensor, north\], location, 2)

### shape(\[location, sensor, north\], location, 2)

Clause 7, line 20:

?kind = location, ?values = \[sensor, north\], ?boxes = 2

- record(\[location, sensor, north\])
- 2 = length(\[sensor, north\])

### question 1(\[unexpected, on\], unexpected, 1)

Clause 11, line 41:

?record = \[unexpected, on\], ?kind = unexpected, ?boxes = 1

- shape(\[unexpected, on\], unexpected, 1)

### shape(\[unexpected, on\], unexpected, 1)

Clause 7, line 20:

?kind = unexpected, ?values = \[on\], ?boxes = 1

- record(\[unexpected, on\])
- 1 = length(\[on\])

### question 2(\[location, sensor, north\], location, 2)

Clause 13, line 42:

?record = \[location, sensor, north\], ?kind = location, ?boxes = 2

- rejected(\[location, sensor, north\], location, 2)

### rejected(\[location, sensor, north\], location, 2)

Clause 9, line 30:

?record = \[location, sensor, north\], ?kind = location, ?boxes = 2

- shape(\[location, sensor, north\], location, 2)
- not schema(location, 2)

### question 2(\[unexpected, on\], unexpected, 1)

Clause 13, line 42:

?record = \[unexpected, on\], ?kind = unexpected, ?boxes = 1

- rejected(\[unexpected, on\], unexpected, 1)

### rejected(\[unexpected, on\], unexpected, 1)

Clause 9, line 30:

?record = \[unexpected, on\], ?kind = unexpected, ?boxes = 1

- shape(\[unexpected, on\], unexpected, 1)
- not schema(unexpected, 1)

### question 3(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])

Clause 15, line 43:

?record = \[temperature, room, 21\], ?receipt = \[accepted, temperature, \[room, 21\]\]

- receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])

### receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])

Clause 10, line 35:

?kind = temperature, ?values = \[room, 21\]

- accepted(\[temperature, room, 21\])

### accepted(\[temperature, room, 21\])

Clause 8, line 25:

?record = \[temperature, room, 21\], ?kind = temperature, ?boxes = 2

- shape(\[temperature, room, 21\], temperature, 2)
- schema(temperature, 2)

### question 3(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

Clause 15, line 43:

?record = \[location, sensor, north, 3\], ?receipt = \[accepted, location, \[sensor, north, 3\]\]

- receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

Clause 10, line 35:

?kind = location, ?values = \[sensor, north, 3\]

- accepted(\[location, sensor, north, 3\])

### accepted(\[location, sensor, north, 3\])

Clause 8, line 25:

?record = \[location, sensor, north, 3\], ?kind = location, ?boxes = 3

- shape(\[location, sensor, north, 3\], location, 3)
- schema(location, 3)

### check 1 holds(temperature, \[room, 21\])

Clause 17, line 49:

?kind = temperature, ?values = \[room, 21\], ?boxes = 2, `Length0` = 2

- receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- record(\[temperature, room, 21\])
- schema(temperature, 2)
- 2 = length(\[room, 21\])
- ?boxes must be a number
- 2 = 2

### check 1 holds(location, \[sensor, north, 3\])

Clause 17, line 49:

?kind = location, ?values = \[sensor, north, 3\], ?boxes = 3, `Length0` = 3

- receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])
- record(\[location, sensor, north, 3\])
- schema(location, 3)
- 3 = length(\[sensor, north, 3\])
- ?boxes must be a number
- 3 = 3

### check 2 holds(\[location, sensor, north\], location, 2)

Clause 21, line 55:

?record = \[location, sensor, north\], ?kind = location, ?boxes = 2, ?receipt = ?A, `List0` = "\[\]", `Total0` = 0

- rejected(\[location, sensor, north\], location, 2)
- record(\[location, sensor, north\])
- location in \[location, sensor, north\]
- every ?A for receipt(\[location, sensor, north\], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(\[unexpected, on\], unexpected, 1)

Clause 21, line 55:

?record = \[unexpected, on\], ?kind = unexpected, ?boxes = 1, ?receipt = ?A, `List0` = "\[\]", `Total0` = 0

- rejected(\[unexpected, on\], unexpected, 1)
- record(\[unexpected, on\])
- unexpected in \[unexpected, on\]
- every ?A for receipt(\[unexpected, on\], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B, ?C, ?D)

- question 1(\[temperature, room, 21\], temperature, 2)
- question 1(\[location, sensor, north, 3\], location, 3)
- question 1(\[location, sensor, north\], location, 2)
- question 1(\[unexpected, on\], unexpected, 1)

### shape(?B, ?C, ?D)

- shape(\[temperature, room, 21\], temperature, 2)
- shape(\[location, sensor, north, 3\], location, 3)
- shape(\[location, sensor, north\], location, 2)
- shape(\[unexpected, on\], unexpected, 1)

### question 2(?B, ?C, ?D)

- question 2(\[location, sensor, north\], location, 2)
- question 2(\[unexpected, on\], unexpected, 1)

### rejected(?B, ?C, ?D)

- rejected(\[location, sensor, north\], location, 2)
- rejected(\[unexpected, on\], unexpected, 1)

### question 3(?B, ?C)

- question 3(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- question 3(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### receipt(?B, ?C)

- receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### accepted(?B)

- accepted(\[temperature, room, 21\])
- accepted(\[location, sensor, north, 3\])

### check 1 holds(?B, ?C)

- check 1 holds(temperature, \[room, 21\])
- check 1 holds(location, \[sensor, north, 3\])

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C, ?D)

- check 2 holds(\[location, sensor, north\], location, 2)
- check 2 holds(\[unexpected, on\], unexpected, 1)

### check 2 fails(?B, ?C, ?D)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(\[temperature, room, 21\], temperature, 2)
- question 1(\[location, sensor, north, 3\], location, 3)
- question 1(\[location, sensor, north\], location, 2)
- question 1(\[unexpected, on\], unexpected, 1)

### shape(?D, ?E, ?F)

- shape(\[temperature, room, 21\], temperature, 2)
- shape(\[location, sensor, north, 3\], location, 3)
- shape(\[location, sensor, north\], location, 2)
- shape(\[unexpected, on\], unexpected, 1)

### md:length(\[room, 21\], ?G)

- md:length(\[room, 21\], 2)

### md:list(\[room, 21\])

Yes.

### md:length(\[sensor, north, 3\], ?G)

- md:length(\[sensor, north, 3\], 3)

### md:list(\[sensor, north, 3\])

Yes.

### md:length(\[sensor, north\], ?G)

- md:length(\[sensor, north\], 2)

### md:list(\[sensor, north\])

Yes.

### md:length(\[on\], ?G)

- md:length(\[on\], 1)

### md:list(\[on\])

Yes.

### question 2(?H, ?I, ?J)

- question 2(\[location, sensor, north\], location, 2)
- question 2(\[unexpected, on\], unexpected, 1)

### rejected(?K, ?L, ?M)

- rejected(\[location, sensor, north\], location, 2)
- rejected(\[unexpected, on\], unexpected, 1)

### question 3(?N, ?O)

- question 3(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- question 3(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### receipt(?P, ?Q)

- receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### accepted(`[R, ...S]`)

- accepted(\[temperature, room, 21\])
- accepted(\[location, sensor, north, 3\])

### check 1 holds(?T, ?U)

- check 1 holds(temperature, \[room, 21\])
- check 1 holds(location, \[sensor, north, 3\])

### receipt(`[V, ...W]`, \[accepted, ?V, ?W\])

- receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])
- receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

### check 1 fails(?X, ?Y)

No answers.

### check 1 holds(temperature, \[room, 21\])

Yes.

### check 1 holds(location, \[sensor, north, 3\])

Yes.

### check 2 holds(?Z, ?A1, ?B1)

- check 2 holds(\[location, sensor, north\], location, 2)
- check 2 holds(\[unexpected, on\], unexpected, 1)

### md:in(location, \[location, sensor, north\])

Yes.

### md:list(\[location, sensor, north\])

Yes.

### md:member(location, \[location, sensor, north\])

Yes.

### md:member(location, \[sensor, north\])

No.

### md:member(location, \[north\])

No.

### md:member(location, "\[\]")

No.

### receipt(\[location, sensor, north\], ?C1)

No answers.

### md:count("\[\]", ?D1)

- md:count("\[\]", 0)

### md:in(unexpected, \[unexpected, on\])

Yes.

### md:list(\[unexpected, on\])

Yes.

### md:member(unexpected, \[unexpected, on\])

Yes.

### md:member(unexpected, \[on\])

No.

### md:member(unexpected, "\[\]")

No.

### receipt(\[unexpected, on\], ?C1)

No answers.

### check 2 fails(?E1, ?F1, ?G1)

No answers.

### check 2 holds(\[location, sensor, north\], location, 2)

Yes.

### check 2 holds(\[unexpected, on\], unexpected, 1)

Yes.

### shape(\[location, sensor, north\], location, 2)

Yes.

### rejected(\[location, sensor, north\], location, 2)

Yes.

### rejected(\[unexpected, on\], unexpected, 1)

Yes.

### rejected(\[temperature, room, 21\], temperature, 2)

No.

### receipt(\[temperature, room, 21\], \[accepted, temperature, \[room, 21\]\])

Yes.

### receipt(\[location, sensor, north, 3\], \[accepted, location, \[sensor, north, 3\]\])

Yes.
