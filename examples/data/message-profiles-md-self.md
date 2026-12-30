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
