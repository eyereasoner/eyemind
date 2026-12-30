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

- requester(?request, ?person, ?message) is [requester]
- department(?request, ?department, ?message) is [department]
- clearance(?person, ?level, ?message) is [clearance]
- sameAs(?department, ?other, ?message) is [same as]
- claimedMinimum(?department, ?level, ?message) is [required clearance]

What is known about the messages: their number, and the key of each signature
that was checked.

- payload(?envelope, ?message) is [payload]
- number(?envelope, ?number) is [number]
- signed(?message, ?key) is [verified key]

What the owner of the doors says: who holds which key, and what the
departments require.

- holder(?key, ?party) is [controller]
- requires(?department, ?level) is [required clearance]

## Facts

Nobody may state a required clearance in a message.

- mayState([badge readers], [requester])
- mayState([badge readers], [department])
- mayState([HR office], [clearance])
- mayState([security office], [same as])

## Rules

### says(?message, [requester]) if

- requester(?request, ?person, ?message)

### says(?message, [department]) if

- department(?request, ?department, ?message)

### says(?message, [clearance]) if

- clearance(?person, ?level, ?message)

### says(?message, [same as]) if

- sameAs(?department, ?other, ?message)

### says(?message, [required clearance]) if

- claimedMinimum(?department, ?level, ?message)

### accepted(?message, ?statement) if

- says(?message, ?statement)
- signed(?message, ?key)
- holder(?key, ?party)
- mayState(?party, ?statement)

### ignored(?number, ?statement) if

- says(?message, ?statement)
- not accepted(?message, ?statement)
- payload(?envelope, ?message)
- number(?envelope, ?number)

### minimum(?department, ?level) if

- requires(?department, ?level)

### minimum(?department, ?level) if

- sameAs(?department, ?other, ?message)
- accepted(?message, [same as])
- requires(?other, ?level)

### asks(?person, ?department, ?request) if

- requester(?request, ?person, ?message)
- department(?request, ?department, ?message)
- accepted(?message, [requester])
- accepted(?message, [department])

### granted(?person, ?department) if

- asks(?person, ?department, ?request)
- clearance(?person, ?level, ?message)
- accepted(?message, [clearance])
- minimum(?department, ?minimum)
- ?level >= ?minimum

### refused(?person, ?department) if

- asks(?person, ?department, ?request)
- not granted(?person, ?department)

## Questions

- granted(?person, ?department)
- refused(?person, ?department)
- ignored(?number, ?statement)

## Checks

Go straight to the signature. Whoever gets in asked for it, and has a clearance in a
message with a valid signature of the HR office.

### granted(?person, ?department) only if

- requester(?request, ?person, ?asked)
- department(?request, ?department, ?asked)
- clearance(?person, ?level, ?message)
- signed(?message, ?key)
- holder(?key, [HR office])

No accepted message says what a department requires.

### accepted(?message, ?statement) only if

- 0 = count(claimedMinimum(?department, ?level, ?message))

Every request is granted or refused, and every statement is accepted or ignored.

### requester(?request, ?person, ?message) only if

- department(?request, ?department, ?message)
- 1 = count(granted(?person, ?department)) + count(refused(?person, ?department))

### says(?message, ?statement) only if

- payload(?envelope, ?message)
- number(?envelope, ?number)
- 1 = count(accepted(?message, ?statement)) + count(ignored(?number, ?statement))

### claimedMinimum(?department, ?level, ?message) only if

- payload(?envelope, ?message)
- number(?envelope, ?number)
- ignored(?number, [required clearance])

The HR office gave whoever is refused less than the highest clearance that a
department requires, or nothing.

### refused(?person, ?department) only if

- sum(?level for clearance(?person, ?level, ?message), signed(?message, ?key), holder(?key, [HR office])) < max(?minimum for requires(?any, ?minimum))

## Expectations

- [x] granted([Alice], [payroll])
- [ ] granted([Mallory], [finance])
- [ ] granted([Bob], [finance])

[requester]: https://example.org/badges#requester
[department]: https://example.org/badges#department
[clearance]: https://example.org/badges#clearance
[same as]: http://www.w3.org/2002/07/owl#sameAs
[required clearance]: https://example.org/badges#requiredClearance
[payload]: https://eyereasoner.github.io/eyemind/vocab/message#payload
[number]: https://eyereasoner.github.io/eyemind/vocab/message#offset
[verified key]: https://eyereasoner.github.io/eyemind/vocab/message#verifiedKey
[controller]: https://w3id.org/security#controller
[badge readers]: https://example.org/badges#readers
[HR office]: https://example.org/badges#hrOffice
[security office]: https://example.org/badges#security
[Alice]: https://example.org/badges#alice
[payroll]: https://example.org/badges#payroll
[Mallory]: https://example.org/badges#mallory
[finance]: https://example.org/badges#finance
[Bob]: https://example.org/badges#bob
