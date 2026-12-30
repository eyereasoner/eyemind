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
