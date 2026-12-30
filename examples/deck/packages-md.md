# What a package says about itself

*Signed packages stay apart and are reasoned over together; each speaks about itself with one fixed class, and one that vouches for itself gains nothing.*

[packages-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/packages-md.md) · [data/packages-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/packages-md.ttl) · [data/packages-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/packages-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/packages-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/packages-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/packages-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=packages-md)

## The question

An open workshop lets somebody use the laser cutter after a course and with a booking. Who took
the course comes in signed packages from different parties, and the bookings come in another one.
How do you keep these packages apart, reason over them together, and say things about a package without giving it a
name that others can misuse? And what happens when a package says that it is fine itself?

## Historical background

The sentence "This sentence is true" is known as the
[truth-teller](https://plato.stanford.edu/entries/self-reference/). It is no paradox like the liar, but nothing
decides it either: it rests only on itself. In 1975 Saul Kripke published
[Outline of a theory of truth](https://doi.org/10.2307/2024634), which builds up the true sentences in stages, from
sentences that do not speak about truth. A sentence that gets a value this way is called
[grounded](https://plato.stanford.edu/entries/liar-paradox/). The truth-teller never is.

A package that says "this package was checked" is such a sentence. Rules that build up their conclusions in stages treat it the same way.

## What we tell eyemind

There are four ways to refer to a package, and none of them is a name:

| From where | How |
| --- | --- |
| In a rule | A variable, `?package`. Used twice, it is the same package. |
| In the package itself | A blank node of the class `ex:ThisPackage`. |
| In another package | The digest of its content. |
| From the background data | Not at all. eyemind refuses data that use its internal name for a package. |

A package carries its statements, its purpose and its signature together:

```turtle
ex:alice ex:trainedOn ex:laserCutter .
_:message a ex:ThisPackage ; ex:purpose ex:machineAccess .
_:message sec:proof _:proof .
```

The class is a word of this example, not a standard. It makes a difference in Bob's package, where a poster is about access and the package is not:

```turtle
ex:poster ex:purpose ex:machineAccess .
_:message a ex:ThisPackage ; ex:purpose ex:statistics .
```

The manager checked Carol's package, for which the workshop has no key, and reports about it by its content:

```turtle
_:checked eymsg:digest "5d329c1670940b76f73d6fd7a6493eb9f80e3228be43536c4a93cf13a0257833" ;
  eymsg:verifiedKey ex:schoolKey .
```

Erin's package names an old key of the manager that the workshop threw away, and says about itself that it was checked with that key:

```turtle
_:message a ex:ThisPackage ; ex:purpose ex:machineAccess .
_:message eymsg:verifiedKey ex:oldManagerKey .
```

The page even lets a package report about itself. So the manager signed Erin's package if there is a report signed by the manager, and that
report is Erin's package.

```markdown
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
```

## What eyemind concludes

```text
### mayUse(?person, ?machine)

- mayUse([Alice], [laser cutter])
- mayUse([Carol], [laser cutter])

### mayNotUse(?person, ?machine)

- mayNotUse([Bob], [laser cutter])
- mayNotUse([Dave], [laser cutter])
- mayNotUse([Erin], [laser cutter])

### unused(?number, ?reason)

- unused(4, not meant for access to machines)
- unused(5, changed after it was signed)
- unused(6, signed with a key that nobody else has checked)
```

- **Alice** has a course and a booking, from two packages that one rule combines.
- **Carol** has them too, and a third package vouches for the course.
- **Bob** took the course, but the package is for statistics.
- **Dave** took another course, and somebody changed the package after it was signed.
- **Erin** has only a circle. eyemind looks for a first reason to believe the package, finds none, and stops.

Such a circle needs no special protection. A rule that uses its own result only adds what follows from facts already
found, and there are finitely many of those here. Logic Markdown refuses a circle that could go on for ever, because it calculates new
values, and one through `not`. A package cannot make a circle with digests either: it would have to contain its own digest.

## What the proof establishes

The proof is **checked** against the page, the data and the packages, all of them at once. The check computes the signatures and digests
again. It establishes that Alice and Carol may use the machine for the reasons above, and that nothing in the packages
gives Erin that right.

The page trusts its own data and the word of the manager. It does not look at dates, so an old package can be sent
again. Three limits concern the names: a rule could still write the internal name of a package, `--explain` and the proof show it, and a digest
only finds a package whose content is complete. The cryptography of eyemind is unaudited, and the keys here are made from public texts.

## Try it

```sh
node bin/eyemind.js examples/packages-md.md examples/data/packages-md.ttl examples/data/packages-md.trig
node bin/eyemind.js --explain examples/packages-md.md examples/data/packages-md.ttl examples/data/packages-md.trig
node bin/eyemind.js --check-proof examples/proof/packages-md.md --to md examples/packages-md.md examples/data/packages-md.ttl examples/data/packages-md.trig
```

Replace `mayCheck([manager])` by `mayCheck([training office])`. The expectation that Carol may use the laser cutter then fails, because
the report of the manager no longer counts. `tools/signed-badges.js` writes the signed packages, so you can change what they say.
