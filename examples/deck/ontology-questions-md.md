# Questions to ask an ontology in Logic Markdown

*What an ontology declares turns into questions for the people who made it.*

[ontology-questions-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-md.md) · [data/ontology-questions-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-md)

## The question

What questions could help review the schema of a research catalog?
The ontology declares studies, replications, datasets and properties
that link them.

## Intuitive answer

There are six, such as: what makes a replication different from a study? An ontology says which kinds of things there
are and how they are linked. Each of these statements can be turned into a question. If you cannot answer one,
something is missing or not clear. A good teacher does the same with a lesson.

## Historical background

In 1995 Michael Grüninger and Mark Fox used competency questions to express
what an ontology should enable users to ask. Here the schema is the input
and the rules derive candidate questions for review. [Grüninger and Fox,
*Methodology for the Design and Evaluation of
Ontologies*](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## What we tell eyemind

The part `## Data` picks six kinds of statements from the ontology. Each rule makes one kind of question, as a list of words and names.

```markdown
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
```

## What eyemind concludes

```text
### ask(?question, ?answer)

- ask((does, [usedBy], turn around every link of, [uses]), the same pairs)
- ask((give examples of, [Dataset]), a list of things)
- ask((give examples of, [Replication]), a list of things)
- ask((give examples of, [Study]), a list of things)
- ask((what makes, [Replication], different from, [Study]), a definition)
- ask((which, [Study], is linked by, [uses], to which, [Dataset]), a list of pairs)
```

There are six questions: three about classes, one about a narrower class, one about a link, and one about its opposite.

## What the proof establishes

The verdict is **checked**. Every question leads back to a statement in the data. The answers are for people to give.

## Try it

```sh
node bin/eyemind.js examples/ontology-questions-md.md examples/data/ontology-questions-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/ontology-questions-md.md examples/data/ontology-questions-md.ttl
```

Make a file with the line `<https://example.org/research-catalog#Dataset> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <https://example.org/research-catalog#Study> .` and give it as one more input. There is a seventh question,
and a strange one. The check that counts six then fails, so the page tells you that the ontology changed.
