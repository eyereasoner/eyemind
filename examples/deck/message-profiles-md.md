# Where a name comes from

*One page asks where a name comes from, and two message profiles, each a page of its own, say how a message tells it.*

[message-profiles-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/message-profiles-md.md) · [data/message-profiles-md-self.md](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md-self.md) · [data/message-profiles-md-digest.md](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md-digest.md) · [data/message-profiles-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md.ttl) · [data/message-profiles-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/message-profiles-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/message-profiles-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/message-profiles-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/message-profiles-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=message-profiles-md)

## The question

An address book collects names from documents on the web and keeps each document as an RDF Message. Where was a name found, and
when? One message says it itself. Another document should stay as it is, so a second message speaks about it. How
can one page read both, without knowing how each of them says it?

## Intuitive answer

By giving the page glasses for each way of telling. The page asks one question: where does this name come from? One
pair of glasses knows how a message tells it about itself, and another how a message tells it about a document. If you
meet a third way, you make another pair, and the page stays the same.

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
     both, and this page stays the same. One of them recognizes the stream that
     it is for, and you choose the other. -->

# Where a name comes from

A name counts with its origin: the document that it was found in, and the date.

## Data

A name, with the graph and the message that it is in.

- name(?person, ?name, ?graph, ?message) is [name]

## Rules

A profile concludes `retrieved(?message, ?document, ?date)`. This page only uses
it, and does not know how a message says where it comes from.

### known(?name, ?document, ?date) if

- name(?person, ?name, ?graph, ?message)
- retrieved(?message, ?document, ?date)

### traced(?message) if

- retrieved(?message, ?document, ?date)

### unknown(?name) if

- name(?person, ?name, ?graph, ?message)
- not traced(?message)

## Questions

- known(?name, ?document, ?date)
- unknown(?name)

## Checks

Two profiles may say where the same name comes from, and then they agree.

### known(?name, ?document, ?date) only if

- 1 = count(known(?name, ?anyDocument, ?anyDate))

A name of unknown origin has no document.

### unknown(?name) only if

- 0 = count(known(?name, ?document, ?date))

No name in the messages is left out.

### name(?person, ?name, ?graph, ?message) only if

- 1 = count(known(?name, ?document, ?date)) + count(unknown(?name))

[name]: http://xmlns.com/foaf/0.1/name
```

A profile is a page of its own that concludes `retrieved`. In the first one, a message speaks about itself:

```markdown
<!-- A message profile: a message says itself where it comes from, with a node of
     one fixed class in its default graph. The profile applies when the data
     announce an event stream, by its type. -->

# Profile: a message about itself

## Data

- stream(?stream) is a [event stream]
- itself(?it, ?graph, ?message) is a [this message]
- from(?it, ?document, ?graph, ?message) is [retrieved from]
- on(?it, ?date, ?graph, ?message) is [retrieved on]

## Rules

### retrieved(?message, ?document, ?date) if

- stream(?stream)
- itself(?it, "default graph", ?message)
- from(?it, ?document, "default graph", ?message)
- on(?it, ?date, "default graph", ?message)

## Checks

In an event stream, no message that speaks about itself is without origin.

### stream(?stream) only if

- count(itself(?it, "default graph", ?message)) = count(itself(?it, "default graph", ?message), retrieved(?message, ?document, ?date))

[event stream]: https://w3id.org/ldes#EventStream
[this message]: https://example.org/profile#ThisMessage
[retrieved from]: http://purl.org/pav/retrievedFrom
[retrieved on]: http://purl.org/pav/retrievedOn
```

The condition `stream(?stream)` recognizes the stream that this profile is for. The data beside the messages announce it by its type, as
[Linked Data Event Streams](https://semiceu.github.io/LinkedDataEventStreams/) does:

```turtle
ex:names a ldes:EventStream .
```

In the second one, another message speaks about it. The digest says which message is meant. This profile
recognizes nothing, so it applies whenever you give it:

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

### retrieved(?message, ?document, ?date) if

- digest(?message, ?digest)
- about(?it, ?digest, "default graph", ?report)
- from(?it, ?document, "default graph", ?report)
- on(?it, ?date, "default graph", ?report)

## Checks

Every message here that a report is about has an origin.

### about(?it, ?digest, "default graph", ?report) only if

- count(digest(?message, ?digest)) = count(digest(?message, ?digest), retrieved(?message, ?document, ?date))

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

The page also has checks, which look at the results in a second way:

```text
- [x] known(?name, ?document, ?date): holds for 2 answers, shares the rules of known and retrieved
- [x] unknown(?name): holds for 1 answer, shares the rules of retrieved
- [x] name(?person, ?name, ?graph, ?message): holds for 3 answers, shares only name
- [x] stream(?stream): holds for 1 answer, shares only stream
- [x] about(?it, ?digest, "default graph", ?report): holds for 1 answer, shares only about
```

The answer depends on the profiles that you give:

| Profiles | Known origin | Unknown origin |
| --- | --- | --- |
| both | Alice and Bob | Carol |
| only a message about itself | Alice | Bob and Carol |
| only a message about another one | Bob | Alice and Carol |
| both, without the announced stream | Bob | Alice and Carol |

Without any profile, eyemind says that it does not know the relation `retrieved`, and gives no answer.

## What the proof establishes

The proof is **checked** against the page, both profiles and the messages. It establishes that the origins of Alice and Bob follow from
what the messages say, and that these profiles give none for Carol.

It does not establish that the origins are true. No message is signed here, so anybody could have written them.
[What a message says about itself](https://eyereasoner.github.io/eyemind/examples/deck/packages-md) adds signatures.

How a stream shows that it follows a profile belongs to the profile, and is optional. Here it counts for all messages that are read
together, so the page cannot tell two streams in one run apart. The example only borrows the type of an event stream, and reads nothing else of
Linked Data Event Streams. The class `ex:ThisMessage` is a word of this example, not a standard.

## Try it

```sh
node bin/eyemind.js examples/message-profiles-md.md examples/data/message-profiles-md-self.md examples/data/message-profiles-md-digest.md examples/data/message-profiles-md.ttl examples/data/message-profiles-md.trig
node bin/eyemind.js --explain examples/message-profiles-md.md examples/data/message-profiles-md-self.md examples/data/message-profiles-md-digest.md examples/data/message-profiles-md.ttl examples/data/message-profiles-md.trig
node bin/eyemind.js --check-proof examples/proof/message-profiles-md.md --to md examples/message-profiles-md.md examples/data/message-profiles-md-self.md examples/data/message-profiles-md-digest.md examples/data/message-profiles-md.ttl examples/data/message-profiles-md.trig
```

Leave out one of the two profiles, or the file with the stream, and compare the answers with the table. Then change `"Bob"` in the messages. The digest no longer
fits, and the origin of that name becomes unknown.
