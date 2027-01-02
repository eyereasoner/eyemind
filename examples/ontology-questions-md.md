<!-- An ontology in RDF says which kinds of things a research catalog has. Shows classes and properties read from RDF data, and rules that
     make a question out of each statement. For competency questions, see Michael Grüninger and Mark S. Fox, Methodology for the Design and
     Evaluation of Ontologies (1995). -->

# Do we mean the same thing?

Each statement of an ontology can become **a question**. If nobody can answer it, something is not clear.

## Data

- class(?class) is a [Class]
- property(?property) is a [ObjectProperty]
- narrower(?class, ?wider) is [subClassOf]
- domain(?property, ?class) is [domain]
- range(?property, ?class) is [range]
- opposite(?property, ?other) is [inverseOf]

## Rules

### ask(("give examples of", ?class), "a list of things") if

- class(?class)

### ask(("what makes", ?class, "different from", ?wider), "a definition") if

- narrower(?class, ?wider)

### ask(("which", ?from, "is linked by", ?property, "to which", ?to), "a list of pairs") if

- property(?property)
- domain(?property, ?from)
- range(?property, ?to)

### ask(("does", ?other, "turn around every link of", ?property), "the same pairs") if

- opposite(?property, ?other)

## Questions

- ask(?question, ?answer)

## Checks

There is a question about every class.

### class(?class) only if

- ask(("give examples of", ?class), ?answer)

### ask(?question, ?answer) only if

- length(?question) >= 2
- count(ask(?any, ?some)) = 6

## Expectations

- [x] ask(("what makes", [Replication], "different from", [Study]), "a definition")
- [x] ask(("which", [Study], "is linked by", [uses], "to which", [Dataset]), "a list of pairs")
- [x] ask(("does", [usedBy], "turn around every link of", [uses]), "the same pairs")
- [ ] ask(("give examples of", [uses]), "a list of things")

[Class]: http://www.w3.org/2002/07/owl#Class
[ObjectProperty]: http://www.w3.org/2002/07/owl#ObjectProperty
[inverseOf]: http://www.w3.org/2002/07/owl#inverseOf
[subClassOf]: http://www.w3.org/2000/01/rdf-schema#subClassOf
[domain]: http://www.w3.org/2000/01/rdf-schema#domain
[range]: http://www.w3.org/2000/01/rdf-schema#range
[Study]: https://example.org/research-catalog#Study
[Replication]: https://example.org/research-catalog#Replication
[Dataset]: https://example.org/research-catalog#Dataset
[uses]: https://example.org/research-catalog#uses
[usedBy]: https://example.org/research-catalog#usedBy
