# Where a name comes from

*One page asks where a name comes from, and two message profiles, each a page of its own, say how a message tells it.*

[message-profiles-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/message-profiles-md.md) · [data/message-profiles-md-self.md](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md-self.md) · [data/message-profiles-md-digest.md](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md-digest.md) · [data/message-profiles-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-profiles-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-profiles-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-profiles-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-profiles-md)

## The question

An address book collects names from documents on the web and keeps each document as an RDF Message. Where was a name found, and
when? One message says it itself. Another document should stay as it is, so a second message speaks about it. How
can one page read both, without knowing how each of them says it?

## Historical background

Communities have long shared a common vocabulary and still used it in their own way. In 2000 Rachel Heery and Manjula Patel described
[application profiles](https://www.ariadne.ac.uk/issue/25/app-profiles/): schemas that combine elements of one or more
namespaces for a particular application. A W3C working group note of 2019, the
[Profiles Vocabulary](https://www.w3.org/TR/dx-prof/), describes a profile as a specification that constrains, extends or combines other
specifications, or explains how to use them.

[RDF Messages](https://w3c-cg.github.io/rsp/spec/messages) uses the same idea for streams. A message stream profile says how the messages of
a stream are to be read for one use, for example how to find the time of a message, or its provenance. A stream can follow more than one
profile.

## What we tell eyemind

The page takes the names from the messages, and leaves their origin to a relation that it does not define, `retrieved`:

```markdown
<!-- An address book collects names from documents on the web, each kept as an
     RDF Message. It wants to know where and when it found a name, and leaves
     to a profile how a message says so.
     With both profiles it concludes where Alice and Bob come from, and that
     nothing is known about the origin of Carol.
     It shows message profiles as pages of their own: give one, the other or
     both, and this page stays the same. -->

# Where a name comes from

A name counts with its origin: the document that it was found in, and the date.

## Data

A name, with the graph and the message that it is in.

- name(?person, ?name, ?graph, ?message) is [name]

## Rules

A profile concludes `retrieved(?message, ?document, ?date)`. This page only uses
it, and does not know how a message says where it comes from.

### known(?name, ?document, ?date)

- name(?person, ?name, ?graph, ?message)
- retrieved(?message, ?document, ?date)

### traced(?message)

- retrieved(?message, ?document, ?date)

### unknown(?name)

- name(?person, ?name, ?graph, ?message)
- not traced(?message)

## Questions

- known(?name, ?document, ?date)
- unknown(?name)

[name]: http://xmlns.com/foaf/0.1/name
```

A profile is a page of its own that concludes `retrieved`. In the first one, a message speaks about itself:

```markdown
<!-- A message profile: a message says itself where it comes from, with a node of
     one fixed class in its default graph. -->

# Profile: a message about itself

## Data

- itself(?it, ?graph, ?message) is a [this message]
- from(?it, ?document, ?graph, ?message) is [retrieved from]
- on(?it, ?date, ?graph, ?message) is [retrieved on]

## Rules

### retrieved(?message, ?document, ?date)

- itself(?it, "default graph", ?message)
- from(?it, ?document, "default graph", ?message)
- on(?it, ?date, "default graph", ?message)

[this message]: https://example.org/profile#ThisMessage
[retrieved from]: http://purl.org/pav/retrievedFrom
[retrieved on]: http://purl.org/pav/retrievedOn
```

In the second one, another message speaks about it. The digest says which message is meant:

```markdown
<!-- A message profile: another message says where a message comes from, and
     refers to it by the digest of its content, which eyemind computes. -->

# Profile: a message about another one

## Data

- digest(?message, ?digest) is [digest]
- about(?it, ?digest, ?graph, ?report) is [digest]
- from(?it, ?document, ?graph, ?report) is [retrieved from]
- on(?it, ?date, ?graph, ?report) is [retrieved on]

## Rules

### retrieved(?message, ?document, ?date)

- digest(?message, ?digest)
- about(?it, ?digest, "default graph", ?report)
- from(?it, ?document, "default graph", ?report)
- on(?it, ?date, "default graph", ?report)

[digest]: https://eyereasoner.github.io/eyemind/vocab/message#digest
[retrieved from]: http://purl.org/pav/retrievedFrom
[retrieved on]: http://purl.org/pav/retrievedOn
```

So Alice's message holds its own origin:

```turtle
_:message a ex:ThisMessage ;
  pav:retrievedFrom <https://alice.example/profile> ;
  pav:retrievedOn "2026-12-30"^^xsd:date .
```

Alice's name is in a named graph, and the origin is in the default graph of the same message. The place `?message` holds them together.

## What eyemind concludes

```text
### known(?name, ?document, ?date)

- known(Alice, <https://alice.example/profile>, 2026-12-30)
- known(Bob, <https://bob.example/>, 2026-12-29)

### unknown(?name)

- unknown(Carol)
```

The answer depends on the profiles that you give:

| Profiles | Known origin | Unknown origin |
| --- | --- | --- |
| both | Alice and Bob | Carol |
| only a message about itself | Alice | Bob and Carol |
| only a message about another one | Bob | Alice and Carol |

Without any profile, eyemind says that it does not know the relation `retrieved`, and gives no answer.

## What the proof establishes

The proof is **checked** against the page, both profiles and the messages. It establishes that the origins of Alice and Bob follow from
what the messages say, and that these profiles give none for Carol.

It does not establish that the origins are true. No message is signed here, so anybody could have written them.
[What a message says about itself](https://eyereasoner.github.io/eyemind/examples/deck/packages-md) adds signatures.

RDF Messages does not say yet how a stream names its profiles, so eyemind does not look for that. You choose the profiles by the
pages that you give, and they count for all messages. The class `ex:ThisMessage` is a word of this example, not a standard.

## Try it

```sh
node bin/eyemind.js examples/message-profiles-md.md examples/data/message-profiles-md-self.md examples/data/message-profiles-md-digest.md examples/data/message-profiles-md.trig
node bin/eyemind.js --explain examples/message-profiles-md.md examples/data/message-profiles-md-self.md examples/data/message-profiles-md-digest.md examples/data/message-profiles-md.trig
node bin/eyemind.js --check-proof examples/proof/message-profiles-md.md --to md examples/message-profiles-md.md examples/data/message-profiles-md-self.md examples/data/message-profiles-md-digest.md examples/data/message-profiles-md.trig
```

Leave out one of the two profiles, and compare the answers with the table. Then change `"Bob"` in the messages. The digest no longer
fits, and the origin of that name becomes unknown.
