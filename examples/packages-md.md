<!-- An open workshop gets signed packages of statements as RDF Messages. The
     page keeps each package apart, and still reasons over all of them
     together. No rule names a package: a variable stands for it, a package
     speaks about itself with one fixed class, and others refer to it by its
     content.
     It concludes that Alice and Carol may use the laser cutter. Bob, Dave and
     Erin may not, and the page says why their packages do not count.
     It shows a purpose that belongs to its own package, a check that somebody
     else signs, and a package that vouches for itself without effect. -->

# What a package says about itself

Somebody may use a machine after a course on it and with a booking for it. The
course and the booking come in different packages. A package about a course
counts when a party with that right signed it, and when it says that it is meant
for access to machines.

## Data

What the packages say. The last place holds the package.

- trainedOn(?person, ?machine, ?package) is [trained on]
- booked(?person, ?machine, ?package) is [booked]
- purpose(?it, ?purpose, ?package) is [purpose]

The one fixed word with which a package speaks about itself.

- itself(?it, ?package) is a [this package]

What eyemind has found out about the packages. Without a last place for the
package, no package can state it.

- payload(?envelope, ?package) is [payload]
- number(?envelope, ?number) is [number]
- signed(?package, ?key) is [verified key]
- broken(?package, ?key) is [failed key]
- unchecked(?package, ?key) is [unknown key]
- digest(?package, ?digest) is [digest]

What a package claims that somebody has found out.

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

A report is about the package with the digest it gives, or about itself.

### about(?report, ?it, ?package)

- reportedDigest(?it, ?digest, ?report)
- digest(?package, ?digest)

### about(?report, ?it, ?report)

- itself(?it, ?report)

A party signed a package when eyemind verified the signature, or when a report
says so that a party with the right to check has signed. That second rule uses its own
result. For a package that reports about itself, this is a circle.

### signer(?package, ?party)

- signed(?package, ?key)
- holder(?key, ?party)

### signer(?package, ?party)

- unchecked(?package, ?key)
- holder(?key, ?party)
- about(?report, ?it, ?package)
- reportedKey(?it, ?key, ?report)
- signer(?report, ?checker)
- mayCheck(?checker)

### accepted(?package, ?statement)

- signer(?package, ?party)
- mayState(?party, ?statement)

### meantFor(?package, ?purpose)

- itself(?it, ?package)
- purpose(?it, ?purpose, ?package)

### mayUse(?person, ?machine)

- booked(?person, ?machine, ?booking)
- accepted(?booking, [booked])
- trainedOn(?person, ?machine, ?course)
- accepted(?course, [trained on])
- meantFor(?course, [machine access])

### mayNotUse(?person, ?machine)

- booked(?person, ?machine, ?booking)
- accepted(?booking, [booked])
- not mayUse(?person, ?machine)

Why a package about a course does not count.

### course(?package, ?number)

- trainedOn(?person, ?machine, ?package)
- payload(?envelope, ?package)
- number(?envelope, ?number)

### unused(?number, "changed after it was signed")

- course(?package, ?number)
- broken(?package, ?key)
- not accepted(?package, [trained on])

### unused(?number, "signed with a key that nobody else has checked")

- course(?package, ?number)
- unchecked(?package, ?key)
- not accepted(?package, [trained on])

### unused(?number, "not meant for access to machines")

- course(?package, ?number)
- accepted(?package, [trained on])
- not meantFor(?package, [machine access])

## Questions

- mayUse(?person, ?machine)
- mayNotUse(?person, ?machine)
- unused(?number, ?reason)

## Expectations

- [x] mayUse([Alice], [laser cutter])
- [x] mayUse([Carol], [laser cutter])
- [ ] mayUse([Bob], [laser cutter])
- [ ] mayUse([Dave], [laser cutter])
- [ ] mayUse([Erin], [laser cutter])

[trained on]: https://example.org/workshop#trainedOn
[booked]: https://example.org/workshop#booked
[purpose]: https://example.org/workshop#purpose
[this package]: https://example.org/workshop#ThisPackage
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
