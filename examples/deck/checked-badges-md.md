# Who may open the door, and who has checked it

*A message carries its purpose and its signature, and a check that somebody else signed counts for a message whose key the page does not have.*

[checked-badges-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/checked-badges-md.md) · [data/checked-badges-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/checked-badges-md.ttl) · [data/checked-badges-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/checked-badges-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/checked-badges-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/checked-badges-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/checked-badges-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=checked-badges-md)

## The question

The door of a branch office receives clearances from HR and from a partner firm. A clearance
comes with a signature, and with the purpose it may be used for. The branch has no key to check the partner's
signature. Head office has one, and says that it checked. Who gets in, and can
Mallory simply claim that a message was checked?

## Intuitive answer

Alice and Carol get in, and no, Mallory cannot. The branch cannot check the partner's signature itself, but it trusts
head office, and head office *signed* that it did. The report also names exactly which message it is about. If Mallory
writes "this was checked", it is only Mallory who says so.

## Historical background

In 1991 Butler Lampson, Martín Abadi, Michael Burrows and Edward Wobber published
[Authentication in distributed systems](https://doi.org/10.1145/121133.121160). They reason about who
says something, and about which party can speak for another. Here head office speaks for
the partner's key, because the branch lets it.

Siani Pearson and Marco Casassa Mont described
[sticky policies](https://doi.org/10.1109/MC.2011.225) in 2011: a policy that machines can read sticks to the data as it
travels between parties. The purpose in these messages is a small policy of that kind. It uses
the [Data Privacy Vocabulary](https://w3id.org/dpv).

## What we tell eyemind

The unit is the message. Everything that is known about statements is said about the message that holds them, in one of two ways.

**What the sender says** is in the message. HR gives the purpose next to the clearance, and the signature covers both:

```turtle
ex:alice ex:clearance 3 .
_:message dpv:hasPurpose dpv:EnforceAccessControl .
```

**What eyemind finds out** is not in any message. The signature in a message is only data, and proves nothing by being there. Before the
reasoning, eyemind computes whether it fits, with a key from the page's own data. The outcome is an ordinary statement again, which the rules
can use. It is stated in four words:

- `verifiedKey`: the signature is valid for this key.
- `failedKey`: there is a key to check the signature with, and the signature does not fit.
- `unknownKey`: the signature names a key that the page does not have.
- `digest`: a fingerprint of the statements of the message.

These four words belong to eyemind's own message vocabulary. They are not a standard. The signatures themselves follow one, the W3C
Recommendation [Data Integrity EdDSA Cryptosuites](https://www.w3.org/TR/vc-di-eddsa/).

Only what eyemind finds out itself needs such a protected word. Everything else, such as a purpose, uses an ordinary vocabulary, and the
page looks at who signed it. A new kind of check needs no new protected word either, when the party that does it signs a message with the result.

A message may use the same words. Head office does so in message 3, to report about message 2:

```turtle
_:checked eymsg:digest "94676fe669bf1a50587ba4ba745b7e02212a7cf82abdfae0034e715d7b047e94" ;
  eymsg:verifiedKey ex:partnerKey .
```

The page keeps the two apart by the last place, which holds the message that says it:

- `signed(?message, ?key)` has no such place, so only eyemind can state it.
- `reportedKey(?checked, ?key, ?report)` has one. It is a claim, and counts when the report is signed by a party that may check.

```markdown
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
```

## What eyemind concludes

```text
### granted(?person)

- granted([Alice])
- granted([Carol])

### refused(?person)

- refused([Bob])
- refused([Mallory])

### unused(?number, ?reason)

- unused(4, not meant for doors)
- unused(5, changed after it was signed)
- unused(7, not signed)
```

The page also has checks, which look at the results in a second way:

```text
- [x] granted(?person): holds for 2 answers, shares only clearance and purpose
- [x] accepted(?message, ?statement): holds for 4 answers, shares nothing
- [x] refused(?person): holds for 2 answers, shares the rules of asks, cleared, accepted, forDoors, signer and vouched
- [x] clearance(?person, ?level, ?message): holds for 5 answers, shares only clearance
- [x] unused(?number, ?reason): holds for 3 answers, shares only number, payload and clearance
```

Carol gets in. The branch cannot check message 2 itself, but its digest and key are those of the
report that head office signed.

Mallory tries three things, and none of them works:

- Message 5 is a clearance that was changed after HR signed it. The signature does not fit.
- Message 6 is a report by Mallory that message 5 is fine. The signature on the report is valid, but Mallory may not check messages.
- Message 7 says about itself that HR's key was verified. It is only something that a message says.

Bob's clearance is real, but HR gave it for personnel matters.

## What the proof establishes

The proof is **checked** against the page, the data and the messages. The check verifies the signatures and computes the digests
again. For Carol it establishes that head office signed the report, and not that the partner's signature
is valid. The branch takes the word of head office for that.

The page trusts its own data, such as the list of keys and who may check. eyemind refuses such data when they state
one of the four things themselves, or when they use the name that eyemind gives to a message during the reasoning. Otherwise they could add a
clearance to a message that HR signed. From outside, a message has only its digest as a name. eyemind does not look at dates, so an old message can be sent again. A digest hides nothing: somebody who guesses
a short message can compare its digest. The cryptography of eyemind is unaudited, and the keys here are made from public texts.

## When the messages are gone

A signature covers a message as a whole. Once the statements of many messages are merged in a quad store, nobody can tell
which of them were signed together, and the signature can no longer be checked. There are two ways out:

- Keep the messages apart, each with its own statements and proofs. The signature can then be checked again at any time, because it does not depend on
  the order of the statements or the names of blank nodes. It does depend on how values are written: a store that turns `03` into `3` breaks it.
- Check each message on arrival, and sign what was found, as head office does here. From then on everybody
  trusts the store, and no longer the signature of the sender.

## Try it

```sh
node bin/eyemind.js examples/checked-badges-md.md examples/data/checked-badges-md.ttl examples/data/checked-badges-md.trig
node bin/eyemind.js --explain examples/checked-badges-md.md examples/data/checked-badges-md.ttl examples/data/checked-badges-md.trig
node bin/eyemind.js --check-proof examples/proof/checked-badges-md.md --to md examples/checked-badges-md.md examples/data/checked-badges-md.ttl examples/data/checked-badges-md.trig
```

Replace `mayCheck([head office])` by `mayCheck([HR office])`. The expectation that Carol gets in then fails. Without that
expectation, the page refuses Carol and says that nobody here has checked the key. `tools/signed-badges.js` writes the signed messages, so you can change what they say.
