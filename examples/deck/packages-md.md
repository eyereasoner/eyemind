# What a message says about itself

*Signed messages stay apart and are reasoned over together; each speaks about itself with one fixed class, and one that vouches for itself gains nothing.*

[packages-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/packages-md.md) · [data/packages-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/packages-md.ttl) · [data/packages-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/packages-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/packages-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/packages-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/packages-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=packages-md)

## The question

An open workshop lets somebody use the laser cutter after a course and with a booking. Who took
the course comes in signed messages from different parties, and the bookings come in another one.
How do you keep these messages apart, reason over them together, and say things about a message without giving it a
name that others can misuse? And what happens when a message says that it is fine itself?

## Intuitive answer

Alice and Carol may use the laser cutter. Keep each message in its own envelope, and let the rules look through all
envelopes at once. Who took the course is in one, and who booked is in another. A message speaks about itself as "this
message", a phrase that nobody else can use about it. And if it says that it is fine itself, that counts for nothing.
A letter of recommendation has to come from somebody else.

## Historical background

The sentence "This sentence is true" is known as the
[truth-teller](https://plato.stanford.edu/entries/self-reference/). It is no paradox like the liar, but nothing
decides it either: it rests only on itself. In 1975 Saul Kripke published
[Outline of a theory of truth](https://doi.org/10.2307/2024634), which builds up the true sentences in stages, from
sentences that do not speak about truth. A sentence that gets a value this way is called
[grounded](https://plato.stanford.edu/entries/liar-paradox/). The truth-teller never is.

A message that says "this message was checked" is such a sentence. Rules that build up their conclusions in stages treat it the same way.

## What we tell eyemind

There are four ways to refer to a message, and none of them is a name:

| From where | How |
| --- | --- |
| In a rule | A variable, `?message`. Used twice, it is the same message. |
| In the message itself | A blank node of the class `ex:ThisMessage`. |
| In another message | The digest of its content. |
| From the background data | Not at all. eyemind refuses data that use its internal name for a message. |

A message carries its statements, its purpose and its signature together:

```turtle
ex:alice ex:trainedOn ex:laserCutter .
_:message a ex:ThisMessage ; ex:purpose ex:machineAccess .
_:message sec:proof _:proof .
```

The class is a word of this example, not a standard. It makes a difference in Bob's message, where a poster is about access and the message is not:

```turtle
ex:poster ex:purpose ex:machineAccess .
_:message a ex:ThisMessage ; ex:purpose ex:statistics .
```

The manager checked Carol's message, for which the workshop has no key, and reports about it by its content:

```turtle
_:checked eymsg:digest "2b6a5ac0642b03c815fe1f086f734d820a83b44d3ccedec095a0360e65e8a04e" ;
  eymsg:verifiedKey ex:schoolKey .
```

Erin's message names an old key of the manager that the workshop threw away, and says about itself that it was checked with that key:

```turtle
_:message a ex:ThisMessage ; ex:purpose ex:machineAccess .
_:message eymsg:verifiedKey ex:oldManagerKey .
```

The page even lets a message report about itself. So the manager signed Erin's message if there is a report signed by the manager, and that
report is Erin's message.

```markdown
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

The page also has checks, which look at the results in a second way:

```text
- [x] mayUse(?person, ?machine): holds for 2 answers, shares the rules of accepted, meantFor, signer and about
- [x] accepted(?message, ?statement): holds for 5 answers, shares nothing
- [x] mayNotUse(?person, ?machine): holds for 3 answers, shares the rules of mayUse, accepted, meantFor, signer and about
- [x] trainedOn(?person, ?machine, ?message): holds for 5 answers, shares only trainedOn
- [x] unused(?number, ?reason): holds for 3 answers, shares only number, payload and trainedOn
```

- **Alice** has a course and a booking, from two messages that one rule combines.
- **Carol** has them too, and a third message vouches for the course.
- **Bob** took the course, but the message is for statistics.
- **Dave** took another course, and somebody changed the message after it was signed.
- **Erin** has only a circle. eyemind looks for a first reason to believe the message, finds none, and stops.

Such a circle needs no special protection. A rule that uses its own result only adds what follows from facts already
found, and there are finitely many of those here. Logic Markdown refuses a circle that could go on for ever, because it calculates new
values, and one through `not`. A message cannot make a circle with digests either: it would have to contain its own digest.

## What the proof establishes

The proof is **checked** against the page, the data and the messages, all of them at once. The check computes the signatures and digests
again. It establishes that Alice and Carol may use the machine for the reasons above, and that nothing in the messages
gives Erin that right.

The page trusts its own data and the word of the manager. It does not look at dates, so an old message can be sent
again. Three limits concern the names: a rule could still write the internal name of a message, `--explain` and the proof show it, and a digest
only finds a message whose content is complete. The cryptography of eyemind is unaudited, and the keys here are made from public texts.

## Try it

```sh
node bin/eyemind.js examples/packages-md.md examples/data/packages-md.ttl examples/data/packages-md.trig
node bin/eyemind.js --explain examples/packages-md.md examples/data/packages-md.ttl examples/data/packages-md.trig
node bin/eyemind.js --check-proof examples/proof/packages-md.md --to md examples/packages-md.md examples/data/packages-md.ttl examples/data/packages-md.trig
```

Replace `mayCheck([manager])` by `mayCheck([training office])`. The expectation that Carol may use the laser cutter then fails, because
the report of the manager no longer counts. `tools/signed-badges.js` writes the signed messages, so you can change what they say.
