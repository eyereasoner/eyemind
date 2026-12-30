# Proof in Logic Markdown

## Answers

### alert(?number, ?sensor, ?degrees)

- alert(2, [sensor A], 29)

## Check results

### alert(?number, ?sensor, ?degrees)

- [x] alert(2, [sensor A], 29)

## Steps

### question 1(2, [sensor A], 29)

Clause 15, line 34:

?number = 2, ?sensor = [sensor A], ?degrees = 29

- alert(2, [sensor A], 29)

### alert(2, [sensor A], 29)

Clause 14, line 23:

?message = <urn:eyemind:message-log:message-alerts-md.nt#message2>, ?number = 2, ?payload = <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>, ?reading = `bnode('message-alerts-md.nt#message2', 'reading')`, ?sensor = [sensor A], ?degrees = 29, ?limit = 25

- offset(<urn:eyemind:message-log:message-alerts-md.nt#message2>, 2)
- payload(<urn:eyemind:message-log:message-alerts-md.nt#message2>, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- sensor(`bnode('message-alerts-md.nt#message2', 'reading')`, [sensor A], <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- temperature(`bnode('message-alerts-md.nt#message2', 'reading')`, 29, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- limit(25)
- ?degrees must be a number or a date
- ?limit must be a number or a date
- 29 \> 25

### check 1 holds(2, [sensor A], 29)

Clause 17, line 41:

?number = 2, ?sensor = [sensor A], ?degrees = 29, ?message = <urn:eyemind:message-log:message-alerts-md.nt#message2>, ?payload = <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>, ?reading = `bnode('message-alerts-md.nt#message2', 'reading')`, ?limit = 25, ?any = ?A, ?value = ?B, `List0` = \[\[`bnode('message-alerts-md.nt#message2', 'reading')`, 29\]\], `Total0` = 1

- alert(2, [sensor A], 29)
- offset(<urn:eyemind:message-log:message-alerts-md.nt#message2>, 2)
- payload(<urn:eyemind:message-log:message-alerts-md.nt#message2>, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- temperature(`bnode('message-alerts-md.nt#message2', 'reading')`, 29, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- limit(25)
- every \[?A, ?B\] for temperature(?A, ?B, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>): \[\[`bnode('message-alerts-md.nt#message2', 'reading')`, 29\]\]
- 1 = count(\[\[`bnode('message-alerts-md.nt#message2', 'reading')`, 29\]\])
- 1 = 1
- ?degrees must be a number
- ?limit must be a number
- 29 - 25 \> 0

## Derived facts

### question 1(?C, ?D, ?E)

- question 1(2, [sensor A], 29)

### alert(?C, ?D, ?E)

- alert(2, [sensor A], 29)

### check 1 holds(?C, ?D, ?E)

- check 1 holds(2, [sensor A], 29)

### check 1 fails(?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(2, [sensor A], 29)

### alert(?D, ?E, ?F)

- alert(2, [sensor A], 29)

### check 1 holds(?G, ?H, ?I)

- check 1 holds(2, [sensor A], 29)

### md:count(\[\[`bnode('message-alerts-md.nt#message2', 'reading')`, 29\]\], ?J)

- md:count(\[\[`bnode('message-alerts-md.nt#message2', 'reading')`, 29\]\], 1)

### check 1 fails(?K, ?L, ?M)

No answers.

### check 1 holds(2, [sensor A], 29)

Yes.

### alert(2, [sensor A], 29)

Yes.

[sensor A]: https://example.org/alerts#sensorA
