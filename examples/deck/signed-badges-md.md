# Who may open the door, and who may say so

*Signed messages count only when their signer may make that kind of statement, so HR cannot equate finance with HR.*

[signed-badges-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/signed-badges-md.md) · [data/signed-badges-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/signed-badges-md.ttl) · [data/signed-badges-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/signed-badges-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/signed-badges-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/signed-badges-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/signed-badges-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=signed-badges-md)

## The question

HR knows the clearances, the badge readers see the requests, and the security office
decides about the departments. Each signs its messages. Who gets in, when one
of them says something it has no say in, somebody signs in their own favour, and somebody else
changes a message on its way?

## Historical background

In 1996 Matt Blaze, Joan Feigenbaum and Jack Lacy presented PolicyMaker, a system for
[decentralized trust management](https://doi.org/10.1109/SECPRI.1996.502679). A certificate usually
binds a key to a name. In trust management a policy says what a key is
trusted for, as [RFC 2704](https://datatracker.ietf.org/doc/html/rfc2704) explains. The table `mayState`
of this page is such a policy. The signatures follow the W3C Recommendation
[Data Integrity EdDSA Cryptosuites](https://www.w3.org/TR/vc-di-eddsa/) of 15 May 2025.

## What we tell eyemind

The owner of the doors states what the departments require and who holds which key:

```turtle
ex:finance ex:requiredClearance 3 .
ex:hrKey sec:controller ex:hrOffice .
```

The log holds eight messages. The third is signed by HR, and its signature is valid:

```turtle
ex:finance owl:sameAs ex:hr .
```

eyemind checks each signature before the reasoning starts. The page then
knows with which key a message was signed, and decides what that is worth.

```markdown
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
```

## What eyemind concludes

```text
| person | department |
| --- | --- |
| [Alice](https://example.org/badges#alice) | [finance](https://example.org/badges#finance) |
| [Alice](https://example.org/badges#alice) | [payroll](https://example.org/badges#payroll) |

| person | department |
| --- | --- |
| [Bob](https://example.org/badges#bob) | [finance](https://example.org/badges#finance) |
| [Mallory](https://example.org/badges#mallory) | [finance](https://example.org/badges#finance) |
| [Mallory](https://example.org/badges#mallory) | [payroll](https://example.org/badges#payroll) |

| number | statement |
| --- | --- |
| 3 | [same as](http://www.w3.org/2002/07/owl#sameAs) |
| 4 | [clearance](https://example.org/badges#clearance) |
| 5 | [clearance](https://example.org/badges#clearance) |
| 6 | [required clearance](https://example.org/badges#requiredClearance) |
```

Four messages are ignored, each for its own reason. HR signed message 3, but may not
equate departments. Mallory signed message 4 with a known key that gives no right to state
clearances. Message 5 was changed after HR signed it, so its signature no longer fits.
Nobody signed message 6.

Message 5 was changed on purpose, and eyemind warns about it:

```
eyemind: warning: examples/data/signed-badges-md.trig: message 5: not counted as signed with https://example.org/badges#hrKey, because the signature does not fit its statements
```

A `sameAs` statement is not bad in itself. The security office may make
one, and says in message 7 that payroll is the same as finance. The rule for `minimum` uses it,
so payroll requires clearance 3 as well.

## What the proof establishes

The proof is **checked** against the page, the data and the messages. The check verifies the
signatures again from the messages themselves. It establishes that every accepted statement
was signed with a key whose holder may make it, according to this page.

It does not establish that the signer told the truth, or that a message is recent. Somebody can send
an old signed message again, and this page does not look at dates. The cryptography of eyemind is unaudited, and
the keys here are made from public texts.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/signed-badges-md.md examples/data/signed-badges-md.ttl examples/data/signed-badges-md.trig
node bin/eyemind.js --explain --owl2rl examples/signed-badges-md.md examples/data/signed-badges-md.ttl examples/data/signed-badges-md.trig
node bin/eyemind.js --check-proof examples/proof/signed-badges-md.md --to md --owl2rl examples/signed-badges-md.md examples/data/signed-badges-md.ttl examples/data/signed-badges-md.trig
```

Add a row to `mayState` that lets the HR office state `same as`. Message 3 then counts,
Mallory enters finance, and the expectation that this does not happen fails. `tools/signed-badges.js` writes the
signed messages, so you can change what they say.
