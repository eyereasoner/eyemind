<!-- An open workshop gets signed RDF Messages from several parties. The
     page keeps each message apart, and still reasons over all of them
     together. No rule names a message: a variable stands for it, a message
     speaks about itself with one fixed class, and others refer to it by its
     content.
     It concludes that Alice and Carol may use the laser cutter. Bob, Dave and
     Erin may not, and the page says why their messages do not count.
     It shows a purpose that belongs to its own message, a check that somebody
     else signs, and a message that vouches for itself without effect. -->

# What a message says about itself

Somebody may use a machine after a course on it and with a booking for it. The
course and the booking come in different messages. A message about a course
counts when a party with that right signed it, and when it says that it is meant
for access to machines.

## Data

What the messages say. The last place holds the message.

- trainedOn(?person, ?machine, ?message) is [trained on]
- booked(?person, ?machine, ?message) is [booked]
- purpose(?it, ?purpose, ?message) is [purpose]

The one fixed word with which a message speaks about itself.

- itself(?it, ?message) is a [this message]

What eyemind has found out about the messages. Without a last place for the
message, no message can state it.

- payload(?envelope, ?message) is [payload]
- number(?envelope, ?number) is [number]
- signed(?message, ?key) is [verified key]
- broken(?message, ?key) is [failed key]
- unchecked(?message, ?key) is [unknown key]
- digest(?message, ?digest) is [digest]

What a message claims that somebody has found out.

- reportedDigest(?it, ?digest, ?report) is [digest]
- reportedKey(?it, ?key, ?report) is [verified key]

What the workshop knows itself.

- holder(?key, ?party) is [controller]

## Facts

- mayState([training office], [trained on])
- mayState([partner school], [trained on])
- mayState([manager], [trained on])
- mayState([desk], [booked])
- mayCheck([manager])

## Rules

A report is about the message with the digest it gives, or about itself.

### about(?report, ?it, ?message) if

- reportedDigest(?it, ?digest, ?report)
- digest(?message, ?digest)

### about(?report, ?it, ?report) if

- itself(?it, ?report)

A party signed a message when eyemind verified the signature, or when a report
says so that a party with the right to check has signed. That second rule uses its own
result. For a message that reports about itself, this is a circle.

### signer(?message, ?party) if

- signed(?message, ?key)
- holder(?key, ?party)

### signer(?message, ?party) if

- unchecked(?message, ?key)
- holder(?key, ?party)
- about(?report, ?it, ?message)
- reportedKey(?it, ?key, ?report)
- signer(?report, ?checker)
- mayCheck(?checker)

### accepted(?message, ?statement) if

- signer(?message, ?party)
- mayState(?party, ?statement)

### meantFor(?message, ?purpose) if

- itself(?it, ?message)
- purpose(?it, ?purpose, ?message)

### mayUse(?person, ?machine) if

- booked(?person, ?machine, ?booking)
- accepted(?booking, [booked])
- trainedOn(?person, ?machine, ?course)
- accepted(?course, [trained on])
- meantFor(?course, [machine access])

### mayNotUse(?person, ?machine) if

- booked(?person, ?machine, ?booking)
- accepted(?booking, [booked])
- not mayUse(?person, ?machine)

Why a message about a course does not count.

### course(?message, ?number) if

- trainedOn(?person, ?machine, ?message)
- payload(?envelope, ?message)
- number(?envelope, ?number)

### unused(?number, "changed after it was signed") if

- course(?message, ?number)
- broken(?message, ?key)
- not accepted(?message, [trained on])

### unused(?number, "signed with a key that nobody else has checked") if

- course(?message, ?number)
- unchecked(?message, ?key)
- not accepted(?message, [trained on])

### unused(?number, "not meant for access to machines") if

- course(?message, ?number)
- accepted(?message, [trained on])
- not meantFor(?message, [machine access])

## Questions

- mayUse(?person, ?machine)
- mayNotUse(?person, ?machine)
- unused(?number, ?reason)

## Checks

Whoever may use a machine has a course whose message the page does not reject.

### mayUse(?person, ?machine) only if

- trainedOn(?person, ?machine, ?message)
- course(?message, ?number)
- 0 = count(unused(?number, ?reason))

No message counts when it was changed after somebody signed it.

### accepted(?message, ?statement) only if

- 0 = count(broken(?message, ?key))

A booking gives access or it does not.

### mayNotUse(?person, ?machine) only if

- booked(?person, ?machine, ?message)
- 0 = count(mayUse(?person, ?machine))

A message about a course counts, or there is one reason why not.

### trainedOn(?person, ?machine, ?message) only if

- payload(?envelope, ?message)
- number(?envelope, ?number)
- count(accepted(?message, [trained on])) * count(itself(?it, ?message), purpose(?it, [machine access], ?message)) + count(unused(?number, ?reason)) = 1

### unused(?number, ?reason) only if

- number(?envelope, ?number)
- payload(?envelope, ?message)
- trainedOn(?person, ?machine, ?message)

## Expectations

- [x] mayUse([Alice], [laser cutter])
- [x] mayUse([Carol], [laser cutter])
- [ ] mayUse([Bob], [laser cutter])
- [ ] mayUse([Dave], [laser cutter])
- [ ] mayUse([Erin], [laser cutter])

[trained on]: https://example.org/workshop#trainedOn
[booked]: https://example.org/workshop#booked
[purpose]: https://example.org/workshop#purpose
[this message]: https://example.org/workshop#ThisMessage
[machine access]: https://example.org/workshop#machineAccess
[payload]: https://eyereasoner.github.io/eyemind/vocab/message#payload
[number]: https://eyereasoner.github.io/eyemind/vocab/message#offset
[verified key]: https://eyereasoner.github.io/eyemind/vocab/message#verifiedKey
[failed key]: https://eyereasoner.github.io/eyemind/vocab/message#failedKey
[unknown key]: https://eyereasoner.github.io/eyemind/vocab/message#unknownKey
[digest]: https://eyereasoner.github.io/eyemind/vocab/message#digest
[controller]: https://w3id.org/security#controller
[training office]: https://example.org/workshop#trainingOffice
[partner school]: https://example.org/workshop#partnerSchool
[manager]: https://example.org/workshop#manager
[desk]: https://example.org/workshop#desk
[laser cutter]: https://example.org/workshop#laserCutter
[Alice]: https://example.org/workshop#alice
[Bob]: https://example.org/workshop#bob
[Carol]: https://example.org/workshop#carol
[Dave]: https://example.org/workshop#dave
[Erin]: https://example.org/workshop#erin
