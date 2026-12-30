<!-- A branch office gets signed RDF Messages about clearances. This page keeps
     everything that is known about a message in one place: who signed it,
     what the sender allows it to be used for, and what others say they have
     checked about it.
     It concludes that Alice and Carol may come in and that Bob and Mallory may
     not, and says for each message that does not count why.
     It shows statements about a message that only eyemind can make, a purpose
     that travels with the message, and a check that somebody else signs. -->

# Who may open the door, and who has checked it

A door opens for clearance 3. A message about a clearance counts when a party
with that right signed it, and when its sender allows its use for doors. The
branch office has no key of the partner firm. It believes head office, which
does have one, when that says it has checked a message.

## Data

What the messages say. The last place holds the message.

- requester(?request, ?person, ?message) is [requester]
- clearance(?person, ?level, ?message) is [clearance]
- purpose(?it, ?purpose, ?message) is [purpose]

What eyemind has found out about the messages. These relations have no place for
a message, so no message can state them.

- payload(?envelope, ?message) is [payload]
- number(?envelope, ?number) is [number]
- signed(?message, ?key) is [verified key]
- broken(?message, ?key) is [failed key]
- unchecked(?message, ?key) is [unknown key]
- digest(?message, ?digest) is [digest]

What a message says that somebody else has found out. The words are the same,
and the last place says which message uses them.

- reportedDigest(?checked, ?digest, ?report) is [digest]
- reportedKey(?checked, ?key, ?report) is [verified key]

What the branch office knows itself.

- holder(?key, ?party) is [controller]

## Facts

- mayState([badge readers], [requester])
- mayState([HR office], [clearance])
- mayState([partner firm], [clearance])
- mayCheck([head office])

## Rules

A party signed a message when eyemind verified the signature, or when a party
that may check messages signed a report that it did.

### signer(?message, ?party) if

- signed(?message, ?key)
- holder(?key, ?party)

### signer(?message, ?party) if

- unchecked(?message, ?key)
- vouched(?message, ?key, ?checker)
- holder(?key, ?party)

### vouched(?message, ?key, ?checker) if

- digest(?message, ?digest)
- reportedDigest(?checked, ?digest, ?report)
- reportedKey(?checked, ?key, ?report)
- signed(?report, ?own)
- holder(?own, ?checker)
- mayCheck(?checker)

### accepted(?message, ?statement) if

- signer(?message, ?party)
- mayState(?party, ?statement)

### cleared(?person) if

- clearance(?person, ?level, ?message)
- ?level >= 3
- accepted(?message, [clearance])
- forDoors(?message)

### forDoors(?message) if

- purpose(?it, [access control], ?message)

### asks(?person) if

- requester(?request, ?person, ?message)
- accepted(?message, [requester])

### granted(?person) if

- asks(?person)
- cleared(?person)

### refused(?person) if

- asks(?person)
- not cleared(?person)

Why a message about a clearance does not count.

### unused(?number, "changed after it was signed") if

- about(?message, ?number)
- broken(?message, ?key)
- not accepted(?message, [clearance])

### unused(?number, "not signed") if

- about(?message, ?number)
- not carriesSignature(?message)

### unused(?number, "signed with a key that nobody here has checked") if

- about(?message, ?number)
- unchecked(?message, ?key)
- not signedByParty(?message)

### unused(?number, "signed by a party that may not say this") if

- about(?message, ?number)
- signer(?message, ?party)
- not accepted(?message, [clearance])

### unused(?number, "not meant for doors") if

- about(?message, ?number)
- accepted(?message, [clearance])
- not forDoors(?message)

### signedByParty(?message) if

- signer(?message, ?party)

### about(?message, ?number) if

- clearance(?person, ?level, ?message)
- payload(?envelope, ?message)
- number(?envelope, ?number)

### carriesSignature(?message) if

- signed(?message, ?key)

### carriesSignature(?message) if

- broken(?message, ?key)

### carriesSignature(?message) if

- unchecked(?message, ?key)

## Questions

- granted(?person)
- refused(?person)
- unused(?number, ?reason)

## Checks

Go straight to the messages. Whoever gets in has a clearance of 3 or more in a
message that says it is meant for doors.

### granted(?person) only if

- clearance(?person, ?level, ?message)
- ?level >= 3
- purpose(?it, [access control], ?message)

No message counts when it was changed after somebody signed it.

### accepted(?message, ?statement) only if

- 0 = count(broken(?message, ?key))

Whoever is refused asked for something, and does not get in elsewhere.

### refused(?person) only if

- requester(?request, ?person, ?message)
- 0 = count(granted(?person))

A message about a clearance is accepted for doors, or there is one reason why not.

### clearance(?person, ?level, ?message) only if

- payload(?envelope, ?message)
- number(?envelope, ?number)
- count(accepted(?message, [clearance])) * count(purpose(?it, [access control], ?message)) + count(unused(?number, ?reason)) = 1

### unused(?number, ?reason) only if

- number(?envelope, ?number)
- payload(?envelope, ?message)
- clearance(?person, ?level, ?message)

## Expectations

- [x] granted([Alice])
- [x] granted([Carol])
- [ ] granted([Bob])
- [ ] granted([Mallory])

[requester]: https://example.org/badges#requester
[clearance]: https://example.org/badges#clearance
[purpose]: https://w3id.org/dpv#hasPurpose
[access control]: https://w3id.org/dpv#EnforceAccessControl
[payload]: https://eyereasoner.github.io/eyemind/vocab/message#payload
[number]: https://eyereasoner.github.io/eyemind/vocab/message#offset
[verified key]: https://eyereasoner.github.io/eyemind/vocab/message#verifiedKey
[failed key]: https://eyereasoner.github.io/eyemind/vocab/message#failedKey
[unknown key]: https://eyereasoner.github.io/eyemind/vocab/message#unknownKey
[digest]: https://eyereasoner.github.io/eyemind/vocab/message#digest
[controller]: https://w3id.org/security#controller
[badge readers]: https://example.org/badges#readers
[HR office]: https://example.org/badges#hrOffice
[partner firm]: https://example.org/badges#partnerFirm
[head office]: https://example.org/badges#headOffice
[Alice]: https://example.org/badges#alice
[Bob]: https://example.org/badges#bob
[Carol]: https://example.org/badges#carol
[Mallory]: https://example.org/badges#mallory
