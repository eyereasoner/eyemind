# Proof in Logic Markdown

## Answers

### messages(?total)

- messages(3)

### observation(?number, ?reading, ?degrees)

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### heartbeat(?number)

- heartbeat(2)

### mixed(?one, ?other)

No answers.

## Check results

### messages(?total)

- [x] messages(3)

### observation(?number, ?reading, ?degrees)

- [x] observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- [x] observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

## Steps

### question 1(3)

Clause 15, line 42:

?total = 3

- messages(3)

### messages(3)

Clause 13, line 28:

?message = ?A, ?number = ?B, `List0` = \[\[<urn:eyemind:message-log:message-boundaries-md.trig#message1>, 1\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message2>, 2\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message3>, 3\]\], ?total = 3

- every \[?A, ?B\] for offset(?A, ?B): \[\[<urn:eyemind:message-log:message-boundaries-md.trig#message1>, 1\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message2>, 2\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message3>, 3\]\]
- 3 = count(\[\[<urn:eyemind:message-log:message-boundaries-md.trig#message1>, 1\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message2>, 2\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message3>, 3\]\])

### question 2(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

Clause 17, line 43:

?number = 1, ?reading = `bnode('message-boundaries-md.trig#message1', 'reading')`, ?degrees = 22

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

### observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

Clause 11, line 17:

?message = <urn:eyemind:message-log:message-boundaries-md.trig#message1>, ?number = 1, ?payload = <urn:eyemind:message-log:message-boundaries-md.trig#message1/payload>, ?reading = `bnode('message-boundaries-md.trig#message1', 'reading')`, ?degrees = 22

- offset(<urn:eyemind:message-log:message-boundaries-md.trig#message1>, 1)
- payload(<urn:eyemind:message-log:message-boundaries-md.trig#message1>, <urn:eyemind:message-log:message-boundaries-md.trig#message1/payload>)
- temperature(`bnode('message-boundaries-md.trig#message1', 'reading')`, 22, <urn:eyemind:message-log:message-boundaries-md.trig#message1/payload>)

### question 2(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

Clause 17, line 43:

?number = 3, ?reading = `bnode('message-boundaries-md.trig#message3', 'reading')`, ?degrees = 23

- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

Clause 11, line 17:

?message = <urn:eyemind:message-log:message-boundaries-md.trig#message3>, ?number = 3, ?payload = <urn:eyemind:message-log:message-boundaries-md.trig#message3/payload>, ?reading = `bnode('message-boundaries-md.trig#message3', 'reading')`, ?degrees = 23

- offset(<urn:eyemind:message-log:message-boundaries-md.trig#message3>, 3)
- payload(<urn:eyemind:message-log:message-boundaries-md.trig#message3>, <urn:eyemind:message-log:message-boundaries-md.trig#message3/payload>)
- temperature(`bnode('message-boundaries-md.trig#message3', 'reading')`, 23, <urn:eyemind:message-log:message-boundaries-md.trig#message3/payload>)

### question 3(2)

Clause 19, line 44:

?number = 2

- heartbeat(2)

### heartbeat(2)

Clause 12, line 23:

?message = <urn:eyemind:message-log:message-boundaries-md.trig#message2>, ?number = 2

- offset(<urn:eyemind:message-log:message-boundaries-md.trig#message2>, 2)
- kind(<urn:eyemind:message-log:message-boundaries-md.trig#message2>, [empty])

### check 1 holds(3)

Clause 23, line 51:

?total = 3, ?a = ?C, ?b = ?D, ?c = ?E, `List0` = \[\[1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22\], \[3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\], `Total0` = 2, ?d = ?F, `List1` = \[2\], `Total1` = 1

- messages(3)
- every \[?C, ?D, ?E\] for observation(?C, ?D, ?E): \[\[1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22\], \[3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\]
- 2 = count(\[\[1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22\], \[3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\])
- every ?F for heartbeat(?F): \[2\]
- 1 = count(\[2\])
- ?total must be a number
- 3 = 2 + 1

### check 2 holds(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

Clause 27, line 55:

?number = 1, ?reading = `bnode('message-boundaries-md.trig#message1', 'reading')`, ?degrees = 22, ?any = ?G, ?other = ?H, `List0` = \[\[`bnode('message-boundaries-md.trig#message1', 'reading')`, 22\]\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- ?degrees must be a number or a date
- 22 \> 21
- 22 \< 24
- every \[?G, ?H\] for observation(1, ?G, ?H): \[\[`bnode('message-boundaries-md.trig#message1', 'reading')`, 22\]\]
- 1 = count(\[\[`bnode('message-boundaries-md.trig#message1', 'reading')`, 22\]\])
- 1 = 1
- every "\[\]" for heartbeat(1): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

Clause 27, line 55:

?number = 3, ?reading = `bnode('message-boundaries-md.trig#message3', 'reading')`, ?degrees = 23, ?any = ?G, ?other = ?H, `List0` = \[\[`bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\], `Total0` = 1, `List1` = "\[\]", `Total1` = 0

- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)
- ?degrees must be a number or a date
- 23 \> 21
- 23 \< 24
- every \[?G, ?H\] for observation(3, ?G, ?H): \[\[`bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\]
- 1 = count(\[\[`bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\])
- 1 = 1
- every "\[\]" for heartbeat(3): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?I)

- question 1(3)

### messages(?I)

- messages(3)

### question 2(?I, ?J, ?K)

- question 2(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- question 2(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### observation(?I, ?J, ?K)

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### question 3(?I)

- question 3(2)

### heartbeat(?I)

- heartbeat(2)

### question 4(?I, ?J)

No answers.

### mixed(?I, ?J)

No answers.

### check 1 holds(?I)

- check 1 holds(3)

### check 1 fails(?I)

No answers.

### check 2 holds(?I, ?J, ?K)

- check 2 holds(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- check 2 holds(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### check 2 fails(?I, ?J, ?K)

No answers.

## Calls

### question 1(?A)

- question 1(3)

### messages(?B)

- messages(3)

### md:count(\[\[<urn:eyemind:message-log:message-boundaries-md.trig#message1>, 1\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message2>, 2\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message3>, 3\]\], ?C)

- md:count(\[\[<urn:eyemind:message-log:message-boundaries-md.trig#message1>, 1\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message2>, 2\], \[<urn:eyemind:message-log:message-boundaries-md.trig#message3>, 3\]\], 3)

### question 2(?D, ?E, ?F)

- question 2(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- question 2(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### observation(?G, ?H, ?I)

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### question 3(?J)

- question 3(2)

### heartbeat(?K)

- heartbeat(2)

### question 4(?L, ?M)

No answers.

### mixed(?N, ?O)

No answers.

### observation(?P, `bnode('message-boundaries-md.trig#message1', 'reading')`, ?Q)

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

### observation(?P, `bnode('message-boundaries-md.trig#message3', 'reading')`, ?Q)

- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### check 1 holds(?R)

- check 1 holds(3)

### md:count(\[\[1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22\], \[3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\], ?S)

- md:count(\[\[1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22\], \[3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\], 2)

### md:count(\[2\], ?T)

- md:count(\[2\], 1)

### check 1 fails(?U)

No answers.

### check 1 holds(3)

Yes.

### check 2 holds(?V, ?W, ?X)

- check 2 holds(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)
- check 2 holds(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### observation(1, ?Y, ?Z)

- observation(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

### md:count(\[\[`bnode('message-boundaries-md.trig#message1', 'reading')`, 22\]\], ?A1)

- md:count(\[\[`bnode('message-boundaries-md.trig#message1', 'reading')`, 22\]\], 1)

### heartbeat(1)

No.

### md:count("\[\]", ?B1)

- md:count("\[\]", 0)

### observation(3, ?Y, ?Z)

- observation(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

### md:count(\[\[`bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\], ?A1)

- md:count(\[\[`bnode('message-boundaries-md.trig#message3', 'reading')`, 23\]\], 1)

### heartbeat(3)

No.

### check 2 fails(?C1, ?D1, ?E1)

No answers.

### check 2 holds(1, `bnode('message-boundaries-md.trig#message1', 'reading')`, 22)

Yes.

### check 2 holds(3, `bnode('message-boundaries-md.trig#message3', 'reading')`, 23)

Yes.

### mixed(1, 1)

No.

### messages(3)

Yes.

### heartbeat(2)

Yes.

### mixed(1, 3)

No.

[empty]: https://eyereasoner.github.io/eyemind/vocab/message#empty
