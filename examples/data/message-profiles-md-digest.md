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
