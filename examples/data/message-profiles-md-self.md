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
