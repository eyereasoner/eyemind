<!-- HR, the badge readers and the security office sign what they say about
     people, doors and departments as RDF Messages. This page states which
     party may say what, and believes a signed message only within that right.
     It concludes that Alice enters finance and payroll and that Mallory and
     Bob do not, although HR signs that finance is the same as HR, Mallory
     signs a better clearance and somebody changes what HR signed about Bob.
     That message, number 5, was changed on purpose, so eyemind warns that
     its signature does not fit.
     It shows signatures that are checked before the reasoning, with OWL 2 RL
     switched on, and rules about who may state what. -->

# Who may open the door, and who may say so

A request is granted when the clearance of the person is at least what the
department requires. Every statement counts only when its message carries a
valid signature of a party that may make that kind of statement.

## Data

What the messages say. The last place holds the message.

- requester(?request, ?person, ?message) is [requester](https://example.org/badges#requester)
- department(?request, ?department, ?message) is [department](https://example.org/badges#department)
- clearance(?person, ?level, ?message) is [clearance](https://example.org/badges#clearance)
- sameAs(?department, ?other, ?message) is [same as](http://www.w3.org/2002/07/owl#sameAs)
- claimedMinimum(?department, ?level, ?message) is [required clearance](https://example.org/badges#requiredClearance)

What is known about the messages: their number, and the key of each signature
that was checked.

- payload(?envelope, ?message) is [payload](https://eyereasoner.github.io/eyemind/vocab/message#payload)
- number(?envelope, ?number) is [number](https://eyereasoner.github.io/eyemind/vocab/message#offset)
- signed(?message, ?key) is [verified key](https://eyereasoner.github.io/eyemind/vocab/message#verifiedKey)

What the owner of the doors says: who holds which key, and what the
departments require.

- holder(?key, ?party) is [controller](https://w3id.org/security#controller)
- requires(?department, ?level) is [required clearance](https://example.org/badges#requiredClearance)

## Facts

### mayState

Nobody may state a required clearance in a message.

| Party                                                     | Statement                                              |
| --------------------------------------------------------- | ------------------------------------------------------ |
| [badge readers](https://example.org/badges#readers)       | [requester](https://example.org/badges#requester)      |
| [badge readers](https://example.org/badges#readers)       | [department](https://example.org/badges#department)    |
| [HR office](https://example.org/badges#hrOffice)          | [clearance](https://example.org/badges#clearance)      |
| [security office](https://example.org/badges#security)    | [same as](http://www.w3.org/2002/07/owl#sameAs)        |

## Rules

### says(?message, [requester](https://example.org/badges#requester))

- requester(?request, ?person, ?message)

### says(?message, [department](https://example.org/badges#department))

- department(?request, ?department, ?message)

### says(?message, [clearance](https://example.org/badges#clearance))

- clearance(?person, ?level, ?message)

### says(?message, [same as](http://www.w3.org/2002/07/owl#sameAs))

- sameAs(?department, ?other, ?message)

### says(?message, [required clearance](https://example.org/badges#requiredClearance))

- claimedMinimum(?department, ?level, ?message)

### accepted(?message, ?statement)

- says(?message, ?statement)
- signed(?message, ?key)
- holder(?key, ?party)
- mayState(?party, ?statement)

### ignored(?number, ?statement)

- says(?message, ?statement)
- not accepted(?message, ?statement)
- payload(?envelope, ?message)
- number(?envelope, ?number)

### minimum(?department, ?level)

- requires(?department, ?level)

### minimum(?department, ?level)

- sameAs(?department, ?other, ?message)
- accepted(?message, [same as](http://www.w3.org/2002/07/owl#sameAs))
- requires(?other, ?level)

### asks(?person, ?department, ?request)

- requester(?request, ?person, ?message)
- department(?request, ?department, ?message)
- accepted(?message, [requester](https://example.org/badges#requester))
- accepted(?message, [department](https://example.org/badges#department))

### granted(?person, ?department)

- asks(?person, ?department, ?request)
- clearance(?person, ?level, ?message)
- accepted(?message, [clearance](https://example.org/badges#clearance))
- minimum(?department, ?minimum)
- ?level >= ?minimum

### refused(?person, ?department)

- asks(?person, ?department, ?request)
- not granted(?person, ?department)

## Questions

- granted(?person, ?department)
- refused(?person, ?department)
- ignored(?number, ?statement)

## Expectations

- [x] granted([Alice](https://example.org/badges#alice), [payroll](https://example.org/badges#payroll))
- [ ] granted([Mallory](https://example.org/badges#mallory), [finance](https://example.org/badges#finance))
- [ ] granted([Bob](https://example.org/badges#bob), [finance](https://example.org/badges#finance))
