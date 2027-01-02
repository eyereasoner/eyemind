# Proof in Logic Markdown

## Answers

### report(?number, ?station, ?graph, ?degrees)

- report(1, [station A], [readings], 24)
- report(2, [station B], [readings], 27)

### warmest(?station, ?degrees)

- warmest([station B], 27)

## Check results

### report(?number, ?station, ?graph, ?degrees)

- [x] report(1, [station A], [readings], 24)
- [x] report(2, [station B], [readings], 27)

### warmest(?station, ?degrees)

- [x] warmest([station B], 27)

## Steps

### question 1(1, [station A], [readings], 24)

Clause 11, line 33:

?number = 1, ?station = [station A], ?graph = [readings], ?degrees = 24

- report(1, [station A], [readings], 24)

### report(1, [station A], [readings], 24)

Clause 9, line 19:

?message = <urn:eyemind:message-log:message-provenance-md.trig#message1>, ?number = 1, ?payload = <urn:eyemind:message-log:message-provenance-md.trig#message1/payload>, ?dataset = <https://example.org/provenance#dataset>, ?station = [station A], ?reading = `bnode('message-provenance-md.trig#message1', 'reading')`, ?degrees = 24, ?graph = [readings]

- offset(<urn:eyemind:message-log:message-provenance-md.trig#message1>, 1)
- payload(<urn:eyemind:message-log:message-provenance-md.trig#message1>, <urn:eyemind:message-log:message-provenance-md.trig#message1/payload>)
- sender(<https://example.org/provenance#dataset>, [station A], default graph, <urn:eyemind:message-log:message-provenance-md.trig#message1/payload>)
- temperature(`bnode('message-provenance-md.trig#message1', 'reading')`, 24, [readings], <urn:eyemind:message-log:message-provenance-md.trig#message1/payload>)

### question 1(2, [station B], [readings], 27)

Clause 11, line 33:

?number = 2, ?station = [station B], ?graph = [readings], ?degrees = 27

- report(2, [station B], [readings], 27)

### report(2, [station B], [readings], 27)

Clause 9, line 19:

?message = <urn:eyemind:message-log:message-provenance-md.trig#message2>, ?number = 2, ?payload = <urn:eyemind:message-log:message-provenance-md.trig#message2/payload>, ?dataset = <https://example.org/provenance#dataset>, ?station = [station B], ?reading = `bnode('message-provenance-md.trig#message2', 'reading')`, ?degrees = 27, ?graph = [readings]

- offset(<urn:eyemind:message-log:message-provenance-md.trig#message2>, 2)
- payload(<urn:eyemind:message-log:message-provenance-md.trig#message2>, <urn:eyemind:message-log:message-provenance-md.trig#message2/payload>)
- sender(<https://example.org/provenance#dataset>, [station B], default graph, <urn:eyemind:message-log:message-provenance-md.trig#message2/payload>)
- temperature(`bnode('message-provenance-md.trig#message2', 'reading')`, 27, [readings], <urn:eyemind:message-log:message-provenance-md.trig#message2/payload>)

### question 2([station B], 27)

Clause 13, line 34:

?station = [station B], ?degrees = 27

- warmest([station B], 27)

### warmest([station B], 27)

Clause 10, line 26:

?number = 2, ?station = [station B], ?graph = [readings], ?degrees = 27, ?d = ?A, ?n = ?B, ?s = ?C, ?g = ?D, `List0` = \[24, 27\], `Total0` = 27

- report(2, [station B], [readings], 27)
- every ?A for report(?B, ?C, ?D, ?A), ?d must be a number or a date: \[24, 27\]
- 27 = max(\[24, 27\])
- ?degrees must be a number
- 27 = 27

### 27 = max(\[24, 27\])

Clause 209:

`A` = 24, `As` = \[27\], `V` = 27

- md:furthest(max, \[27\], 24, 27)

### check 1 holds(1, [station A], [readings], 24)

Clause 15, line 40:

?number = 1, ?station = [station A], ?graph = [readings], ?degrees = 24, ?any = ?E, ?other = ?F, ?value = ?G, `List0` = \[\[[station A], [readings], 24\]\], `Total0` = 1, ?n = ?H, ?g = ?I, ?d = ?J, `List1` = \[\[1, [readings], 24\]\], `Total1` = 1

- report(1, [station A], [readings], 24)
- every \[?E, ?F, ?G\] for report(1, ?E, ?F, ?G): \[\[[station A], [readings], 24\]\]
- 1 = count(\[\[[station A], [readings], 24\]\])
- 1 = 1
- every \[?H, ?I, ?J\] for report(?H, [station A], ?I, ?J): \[\[1, [readings], 24\]\]
- 1 = count(\[\[1, [readings], 24\]\])
- 1 = 1

### check 1 holds(2, [station B], [readings], 27)

Clause 15, line 40:

?number = 2, ?station = [station B], ?graph = [readings], ?degrees = 27, ?any = ?E, ?other = ?F, ?value = ?G, `List0` = \[\[[station B], [readings], 27\]\], `Total0` = 1, ?n = ?H, ?g = ?I, ?d = ?J, `List1` = \[\[2, [readings], 27\]\], `Total1` = 1

- report(2, [station B], [readings], 27)
- every \[?E, ?F, ?G\] for report(2, ?E, ?F, ?G): \[\[[station B], [readings], 27\]\]
- 1 = count(\[\[[station B], [readings], 27\]\])
- 1 = 1
- every \[?H, ?I, ?J\] for report(?H, [station B], ?I, ?J): \[\[2, [readings], 27\]\]
- 1 = count(\[\[2, [readings], 27\]\])
- 1 = 1

### check 2 holds([station B], 27)

Clause 19, line 45:

?station = [station B], ?degrees = 27, ?number = ?K, ?any = ?L, ?graph = ?M, ?value = ?N, `List0` = \[\[1, [station A], [readings], 24\], \[2, [station B], [readings], 27\]\], `Total0` = 2

- warmest([station B], 27)
- every \[?K, ?L, ?M, ?N\] for report(?K, ?L, ?M, ?N): \[\[1, [station A], [readings], 24\], \[2, [station B], [readings], 27\]\]
- 2 = count(\[\[1, [station A], [readings], 24\], \[2, [station B], [readings], 27\]\])
- 2 = 2

## Derived facts

### question 1(?O, ?P, ?Q, ?R)

- question 1(1, [station A], [readings], 24)
- question 1(2, [station B], [readings], 27)

### report(?O, ?P, ?Q, ?R)

- report(1, [station A], [readings], 24)
- report(2, [station B], [readings], 27)

### question 2(?O, ?P)

- question 2([station B], 27)

### warmest(?O, ?P)

- warmest([station B], 27)

### check 1 holds(?O, ?P, ?Q, ?R)

- check 1 holds(1, [station A], [readings], 24)
- check 1 holds(2, [station B], [readings], 27)

### check 1 fails(?O, ?P, ?Q, ?R)

No answers.

### check 2 holds(?O, ?P)

- check 2 holds([station B], 27)

### check 2 fails(?O, ?P)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(1, [station A], [readings], 24)
- question 1(2, [station B], [readings], 27)

### report(?E, ?F, ?G, ?H)

- report(1, [station A], [readings], 24)
- report(2, [station B], [readings], 27)

### question 2(?I, ?J)

- question 2([station B], 27)

### warmest(?K, ?L)

- warmest([station B], 27)

### md:ordered(24)

Yes.

### md:number(24)

Yes.

### md:ordered(27)

Yes.

### md:number(27)

Yes.

### md:max(\[24, 27\], ?M)

- md:max(\[24, 27\], 27)

### md:compare(eq, 24, 27)

No.

### md:order(24, 27, ?N)

- md:order(24, 27, "\<")

### md:srl\_compare(24, 27, ?O)

- md:srl\_compare(24, 27, "\<")

### md:compare(eq, 27, 27)

Yes.

### md:order(27, 27, ?P)

- md:order(27, 27, "=")

### md:srl\_compare(27, 27, ?Q)

- md:srl\_compare(27, 27, "=")

### md:furthest(max, \[27\], 24, ?R)

- md:furthest(max, \[27\], 24, 27)

### md:run(max, \[27\], ?S, ?T)

No answers.

### md:further(max, 27, 24, ?U)

- md:further(max, 27, 24, 27)

### md:apply(max, \[27, 24\], ?V)

- md:apply(max, \[27, 24\], 27)

### md:calculate(max, \[27, 24\], ?W)

- md:calculate(max, \[27, 24\], 27)

### md:order(27, 24, ?X)

- md:order(27, 24, "\>")

### md:srl\_compare(27, 24, ?Y)

- md:srl\_compare(27, 24, "\>")

### md:furthest(max, "\[\]", 27, ?Z)

- md:furthest(max, "\[\]", 27, 27)

### check 1 holds(?A1, ?B1, ?C1, ?D1)

- check 1 holds(1, [station A], [readings], 24)
- check 1 holds(2, [station B], [readings], 27)

### report(1, ?E1, ?F1, ?G1)

- report(1, [station A], [readings], 24)

### md:count(\[\[[station A], [readings], 24\]\], ?H1)

- md:count(\[\[[station A], [readings], 24\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?I1)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?J1)

- md:srl\_compare(1, 1, "=")

### report(?K1, [station A], ?L1, ?M1)

- report(1, [station A], [readings], 24)

### md:count(\[\[1, [readings], 24\]\], ?N1)

- md:count(\[\[1, [readings], 24\]\], 1)

### report(2, ?E1, ?F1, ?G1)

- report(2, [station B], [readings], 27)

### md:count(\[\[[station B], [readings], 27\]\], ?H1)

- md:count(\[\[[station B], [readings], 27\]\], 1)

### report(?K1, [station B], ?L1, ?M1)

- report(2, [station B], [readings], 27)

### md:count(\[\[2, [readings], 27\]\], ?N1)

- md:count(\[\[2, [readings], 27\]\], 1)

### check 1 fails(?O1, ?P1, ?Q1, ?R1)

No answers.

### check 1 holds(1, [station A], [readings], 24)

Yes.

### check 1 holds(2, [station B], [readings], 27)

Yes.

### check 2 holds(?S1, ?T1)

- check 2 holds([station B], 27)

### md:count(\[\[1, [station A], [readings], 24\], \[2, [station B], [readings], 27\]\], ?U1)

- md:count(\[\[1, [station A], [readings], 24\], \[2, [station B], [readings], 27\]\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?V1)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?W1)

- md:srl\_compare(2, 2, "=")

### check 2 fails(?X1, ?Y1)

No answers.

### check 2 holds([station B], 27)

Yes.

### warmest([station B], 27)

Yes.

### report(1, [station A], [readings], 24)

Yes.

### report(2, [station B], [readings], 27)

Yes.

### report(1, [station A], [readings], 27)

No.

### warmest([station A], 24)

No.

### md:furthest(max, \[27\], 24, 27)

Yes.

### md:furthest(max, "\[\]", 27, 27)

Yes.

[station A]: https://example.org/provenance#stationA
[readings]: https://example.org/provenance#readings
[station B]: https://example.org/provenance#stationB
