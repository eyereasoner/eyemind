# Proof in Logic Markdown

## Answers

### alert(?number, ?sensor, ?degrees)

- alert(2, [sensor A], 29)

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

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(2, [sensor A], 29)

### alert(?A, ?B, ?C)

- alert(2, [sensor A], 29)

## Calls

### question 1(?A, ?B, ?C)

- question 1(2, [sensor A], 29)

### alert(?D, ?E, ?F)

- alert(2, [sensor A], 29)

### alert(2, [sensor A], 29)

Yes.

[sensor A]: https://example.org/alerts#sensorA
