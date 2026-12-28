# Proof in Logic Markdown

## Answers

### alert(?number, ?sensor, ?degrees)

| number | sensor | degrees |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |

## Steps

### question 1(2, [sensor A](https://example.org/alerts#sensorA), 29)

Clause 15, line 38:

| ?number | ?sensor | ?degrees |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |

- alert(2, [sensor A](https://example.org/alerts#sensorA), 29)

### alert(2, [sensor A](https://example.org/alerts#sensorA), 29)

Clause 14, line 27:

| ?message | ?number | ?payload | ?reading | ?sensor | ?degrees | ?limit |
| --- | --- | --- | --- | --- | --- | --- |
| <urn:eyemind:message-log:message-alerts-md.nt#message2> | 2 | <urn:eyemind:message-log:message-alerts-md.nt#message2/payload> | `bnode('message-alerts-md.nt#message2', 'reading')` | [sensor A](https://example.org/alerts#sensorA) | 29 | 25 |

- offset(<urn:eyemind:message-log:message-alerts-md.nt#message2>, 2)
- payload(<urn:eyemind:message-log:message-alerts-md.nt#message2>, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- sensor(`bnode('message-alerts-md.nt#message2', 'reading')`, [sensor A](https://example.org/alerts#sensorA), <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- temperature(`bnode('message-alerts-md.nt#message2', 'reading')`, 29, <urn:eyemind:message-log:message-alerts-md.nt#message2/payload>)
- limit(25)
- ?degrees must be a number or a date
- ?limit must be a number or a date
- 29 \> 25

## Derived facts

### question 1(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |

### alert(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |

## Calls

### question 1(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |

### alert(?D, ?E, ?F)

| ?D | ?E | ?F |
| --- | --- | --- |
| 2 | [sensor A](https://example.org/alerts#sensorA) | 29 |

### alert(2, [sensor A](https://example.org/alerts#sensorA), 29)

Yes.
