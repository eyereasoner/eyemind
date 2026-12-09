# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> JSON-LD Rules specification

```text
Title:      JSON-LD Rules (JRL)
Version:    eyemind 0.9.90
```

JSON-LD Rules describes positive rules and construct-style queries over an
RDF dataset. eyemind reads rule descriptions from `.jrl` documents, compiles
them to Logic Script (LS), and can produce an LS proof of the result.
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
[JSON-LD Rules guide](https://eyereasoner.github.io/eyemind/guides/jsonld-rules)

## Table of Contents

- [1. Scope](#1-scope)
- [2. Rule Documents](#2-rule-documents)
- [3. Patterns and Variables](#3-patterns-and-variables)
- [4. Evaluation](#4-evaluation)
  - [4.1 Rules](#41-rules)
  - [4.2 Queries](#42-queries)
- [5. Compilation and Proofs](#5-compilation-and-proofs)
- [6. Conclusions](#6-conclusions)
- [Appendix A. Example](#appendix-a-example)

---

## 1. Scope

JRL is an RDF vocabulary defined by this specification. JSON-LD supplies the
serialization, context expansion and conversion to RDF. A rule file is
processed as data before its rule descriptions are interpreted. Ordinary
`.jsonld` input supplies RDF facts even when it uses this vocabulary.
[JSON-LD Processing Algorithms and API](https://www.w3.org/TR/json-ld11-api/)

The uppercase requirement terms follow [BCP 14](https://www.rfc-editor.org/info/bcp14)
(RFC 2119 and RFC 8174). An error requires the processor to stop and report
it before returning any result. Wording and presentation of errors are
implementation choices.

JRL supports conjunction, recursion, and projection over default and named
graphs. Rules have only positive quad patterns. They can copy existing RDF
terms and use constant terms in their heads. The language has no operators
for negation, arithmetic, fresh witnesses, or external goals.

## 2. Rule Documents

`jrl:` denotes `https://eyereasoner.github.io/eyemind/jsonld-rules#` and
`rdf:` denotes `http://www.w3.org/1999/02/22-rdf-syntax-ns#`. These are
prefixes in this specification. A JSON-LD document can use any context that
expands to the same RDF graph. Relative IRIs resolve under the JSON-LD
processing options for the document.

A run takes one or more rule documents and a dataset supplied separately.
Each rule document MUST expand to RDF quads in the default graph. It MUST
have exactly one subject with `rdf:type jrl:Program`. That subject MUST have
exactly one `jrl:statements` value, the head of a nonempty RDF list.

Every member of `jrl:statements` MUST have exactly one `rdf:type`, either
`jrl:Rule` or `jrl:Query`. It MUST also have exactly one `jrl:where` value
and one `jrl:then` value, each the head of a nonempty RDF list of patterns.
Each list cell MUST have exactly one `rdf:first` and one `rdf:rest`. The
chain MUST end at `rdf:nil` without revisiting a cell. In JSON-LD, `@list`
or a context definition with `"@container": "@list"` can express these
lists directly.

Cardinality applies to distinct RDF values. Only statements in the program's
list and the fields this specification assigns to their nodes influence
compilation. Other properties can annotate a program, statement or pattern,
for example with `rdfs:comment`.

## 3. Patterns and Variables

A pattern is an RDF node with these fields.

| Field | Cardinality | Values |
| --- | --- | --- |
| `jrl:subject` | Exactly one | IRI or variable |
| `jrl:predicate` | Exactly one | IRI or variable |
| `jrl:object` | Exactly one | IRI, literal or variable |
| `jrl:graph` | Zero or one | IRI or variable |

An absent `jrl:graph` denotes the default graph. An IRI constant in that
field denotes the named graph with that IRI. A variable in the graph field
can bind to any graph label, including the default graph marker. Blank
nodes from the input dataset can bind to variables. Blank nodes in rule
descriptions can identify syntax nodes such as patterns and list cells.

An IRI beginning with `https://eyereasoner.github.io/eyemind/jsonld-rules#var/`
in a pattern field denotes a variable. Its suffix MUST match
`[A-Za-z][A-Za-z0-9_]*`. The same suffix in one statement denotes the same
variable in every pattern of that statement. Each statement has its own
variable scope. Every variable in `then` MUST also occur in `where`.

Constants and repeated variables match by RDF term identity. Use explicit
JSON-LD value objects to specify the lexical form of a typed literal, a
language tag, or a string in a field coerced to `@id` by the context.

## 4. Evaluation

A match of a `where` list is a single substitution under which every
pattern is a quad in the working dataset. Each `then` pattern is
instantiated separately under that substitution. An instantiated head is
eligible when its subject is an IRI or blank node, its predicate is an
IRI, and its graph is the default graph or has an IRI or blank node as
its name. For example, a variable bound to a literal in the object of a
premise can be copied into an object position in the head. If it is also
used as the subject of another head pattern, that other quad is skipped.

### 4.1 Rules

The working dataset starts with the supplied data. Rules repeatedly add
their eligible instantiated heads until no new quads can be added. The
result is the least dataset that contains the supplied quads and is closed
under all rules. Rules can be recursive across statements and documents.

### 4.2 Queries

Queries match against the completed working dataset. Each query contributes
its eligible instantiated heads to one answer dataset. These quads are
answers only. Rules and other queries have access to the working dataset
through their `where` patterns.

## 5. Compilation and Proofs

In eyemind, RDF input quads become `rdf(S, P, O, G)` facts. IRIs use
`iri(Iri)`, input blank nodes use `bnode(Scope, Label)`, and absent graph
labels use the atom `'default_graph'`. Canonical `xsd:integer` values use
LS integers. Other typed and language-tagged literals use `literal/2`.

After the facts, rule files compile in input order. For each file, list
order determines statement order, premise order and head order. A
`jrl:Rule` generates an `implies` clause for each head. A `jrl:Query`
generates an `implied_by` clause for each head with the predicate
`result_rdf/4`. Both use `rdf/4` premises followed by the head's position
checks where a variable is projected into the subject, predicate or graph
position. If a program contains any query, a final
`query(result_rdf(S, P, O, G))` asks for the projected results.

Proofs cite clauses of the compiled LS program. The LS checker verifies
them against that program, including the queries and the rule firings
needed to establish the reported claims. `--program` prints the compiled
LS source, and `--check-proof` checks a proof using the original inputs
or the associated compiled LS source.
[LS proof documents and checking](https://eyereasoner.github.io/eyemind/LS-SPEC#10-proof-documents)

## 6. Conclusions

If the program contains a query, the result consists of exactly the quads
in the answer dataset. Otherwise, it consists of the quads added by rules.
Both forms use set semantics. RDF serialization order has no effect on a
conclusion. eyemind writes expanded JSON-LD by default, and `--all` adds the
given data to the serialized result.

## Appendix A. Example

The Socrates rule joins a person's `rdf:type` with an `rdfs:subClassOf` link
and produces one new type, `Mortal`, from the supplied data. The family
program adds recursive rules and a query whose output uses a different
predicate from the ancestry rules it reads.
[Socrates rule](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-jrl.jrl) ·
[Socrates data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/socrates-jrl.jsonld) ·
[Family ancestry](https://eyereasoner.github.io/eyemind/examples/deck/family-jrl)
