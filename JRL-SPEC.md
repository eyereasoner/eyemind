# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> JSON-LD Rules (JRL) specification

```text
Title:      JSON-LD Rules (JRL)
Version:    eyemind 0.9.106
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

JSON-LD Rules lets you write rules and questions about linked data in the
same JSON format as the data itself. A rule says "when the data looks like
this, it also says that", and both halves are written as ordinary JSON-LD.
Rules can build on each other, call themselves, count, compare and test what
is absent, and they can talk about statements themselves, such as what
someone claims, through graph terms. eyemind compiles `.jrl` documents to
Logic Script (LS) and can produce independently checkable proofs for
results that the LS proof format can establish.
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
[JSON-LD Rules guide](https://eyereasoner.github.io/eyemind/guides/jsonld-rules)

**How to read this specification.** Each section opens with what it is
about in plain words, usually with a small example, and then gives the
precise rules. The precise rules are what a program must follow and what
an implementation must do; the plain words and examples explain them.
[Appendix C](#appendix-c-glossary) explains the terms the sections use,
such as *triple*, *blank node* and *graph term*. You need no background in
logic to follow Sections 1–4; Section 5 says exactly what a program means,
and its formal parts are marked as such.

## Table of Contents

- [1. Scope](#1-scope)
- [2. Rule Documents](#2-rule-documents)
  - [2.1 The context](#21-the-context)
  - [2.2 Programs and statements](#22-programs-and-statements)
- [3. Patterns](#3-patterns)
  - [3.1 Graph patterns](#31-graph-patterns)
  - [3.2 Variables and blank nodes](#32-variables-and-blank-nodes)
  - [3.3 Named graphs](#33-named-graphs)
  - [3.4 Goals](#34-goals)
  - [3.5 Logical terms](#35-logical-terms)
  - [3.6 Graph terms](#36-graph-terms)
- [4. Evaluation](#4-evaluation)
  - [4.1 Rules and queries](#41-rules-and-queries)
  - [4.2 Controls and primitives](#42-controls-and-primitives)
  - [4.3 RDF functions](#43-rdf-functions)
- [5. Semantics](#5-semantics)
  - [5.1 Documents and their datasets](#51-documents-and-their-datasets)
  - [5.2 Terms and interpretations](#52-terms-and-interpretations)
  - [5.3 Solutions](#53-solutions)
  - [5.4 Statements as sentences](#54-statements-as-sentences)
  - [5.5 Models](#55-models)
  - [5.6 Answers and conclusions](#56-answers-and-conclusions)
  - [5.7 Relation to other languages](#57-relation-to-other-languages)
- [6. Compilation and Proofs](#6-compilation-and-proofs)
- [7. Exporting a Program as JSON-LD Rules](#7-exporting-a-program-as-json-ld-rules)
- [8. Conclusions](#8-conclusions)
- [Appendix A. Examples](#appendix-a-examples)
- [Appendix B. Design notes](#appendix-b-design-notes)
- [Appendix C. Glossary](#appendix-c-glossary)

---

## 1. Scope

A JRL document is JSON-LD: any JSON-LD tool can read it, and what it means
depends only on the RDF it stands for, not on how the JSON is laid out.

JRL is an RDF vocabulary defined by this specification. JSON-LD supplies the
serialization, context expansion and conversion to RDF. A rule document is
processed as JSON-LD data before its statements are interpreted, so any
document that expands to the same RDF dataset describes the same program.
Ordinary `.jsonld` input supplies RDF facts even when it uses this
vocabulary.
[JSON-LD 1.1](https://www.w3.org/TR/json-ld11/) ·
[JSON-LD 1.1 Processing Algorithms and API](https://www.w3.org/TR/json-ld11-api/)

The uppercase requirement terms follow [BCP 14](https://www.rfc-editor.org/info/bcp14)
(RFC 2119 and RFC 8174). An error requires the processor to stop and report
it before returning any result. Wording and presentation of errors are
implementation choices.

## 2. Rule Documents

A rule document is a JSON-LD file whose single program lists its
statements in order: facts, rules, queries, constraints and table
declarations.

`jrl:` denotes `https://eyereasoner.github.io/eyemind/jsonld-rules#`,
`var:` denotes `https://eyereasoner.github.io/eyemind/jsonld-rules#var/` and
`rdf:` denotes `http://www.w3.org/1999/02/22-rdf-syntax-ns#`. These are
prefixes in this specification. Relative IRIs resolve under the JSON-LD
processing options for the document.

A rule document is a JSON-LD document with the file extension `.jrl`. Its
media type is `application/ld+json`. A run takes one or more rule documents
and any companion RDF datasets.

### 2.1 The context

The published context gives short names, such as `Rule`, `if` and `then`,
to the vocabulary, so a document can write them as plain JSON keys.

The context published at
`https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld` defines the
terms this specification uses. It is a JSON-LD 1.1 context with
`@protected` terms, so a document's own context can add terms but cannot
redefine these. A processor MUST supply this context for that URL without
retrieving it, so rule documents, and JSON-LD data that names the context,
work offline.

| Term | Expands to | Container |
| --- | --- | --- |
| `Program`, `Fact`, `Rule`, `RestrictedRule`, `BackwardRule`, `Query`, `Contradiction`, `Tabled` | `jrl:` + the term | |
| `statements` | `jrl:statements` | `@list` |
| `if`, `then`, `graph`, `quote` | `jrl:if`, `jrl:then`, `jrl:graph`, `jrl:quote` | `@graph` |
| `and`, `args`, `list` | `jrl:and`, `jrl:args`, `jrl:list` | `@list` |
| `call`, `tail`, `arity` | `jrl:call`, `jrl:tail`, `jrl:arity` | |
| `unquote` | `jrl:unquote`, with IRI values | |
| `Float`, `String` | `jrl:Float`, `jrl:String` | |
| `comment` | `rdfs:comment` | |
| `jrl`, `var`, `rdf`, `rdfs`, `xsd` | prefixes | |

A document typically adds term definitions for its data, in an array after
the published context:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
    { "ex": "http://example.org/family#",
      "parent": { "@id": "ex:parent", "@type": "@id" } }
  ]
}
```

A term with `"@type": "@id"` makes a string value an IRI, so a pattern
such as `"parent": "var:y"` holds a variable. A JSON number or boolean
under such a term stays a literal. A string literal under that term needs
a value object, such as `{"@value": "Bob"}`.

### 2.2 Programs and statements

There are seven kinds of statement. A `Fact` states something outright. A
`Rule` adds conclusions whenever its premises hold. A `BackwardRule` answers
questions on demand. A `Query` asks a question. A `Contradiction` names a
situation that must never arise. A `RestrictedRule` adds new things only when
nothing known already fits. A `Tabled` declaration lets recursive questions
end.

The default graph of a rule document MUST have exactly one subject with
`rdf:type jrl:Program`. That subject MUST have exactly one `jrl:statements`
value, the head of an RDF list. An empty list describes an empty program.
The list determines statement order.

Each statement has exactly one `rdf:type` and the fields for its type.
`if` and `then` are graph patterns ([Section 3.1](#31-graph-patterns)).
`and` is an ordered list of goals ([Section 3.4](#34-goals)).

| Type | Fields | Meaning |
| --- | --- | --- |
| `Fact` | `then` | State triples and logical facts |
| `Rule` | `if`, `and`, `then` | Derive the heads forward |
| `RestrictedRule` | `if`, `and`, `then` | Derive the heads forward, unless known values already satisfy them |
| `BackwardRule` | `if`, `and`, `then` | Resolve calls to its one head from its premises |
| `Query` | `if`, `and`, `then` | Project each eligible head from the matches of the premises |
| `Contradiction` | `if`, `and` | Halt with the LS conclusion `'false'` when the premises succeed |
| `Tabled` | `call`, `arity` | Table backward calls with that name and nonnegative integer arity |

A statement other than a `Fact` or `Tabled` declaration MUST have a premise:
a triple in `if` or a goal in `and`. A `BackwardRule` has exactly one head.
Every RDF list cell MUST have exactly one `rdf:first` and one `rdf:rest`,
and the chain MUST end at `rdf:nil` without revisiting a cell. Other
properties can annotate a statement, for example `comment`.

## 3. Patterns

A pattern looks like the data it matches, with variables where any value
may stand.

### 3.1 Graph patterns

`if` and `then` hold JSON-LD node objects, written exactly as data is
written; each property of a node is one triple of the pattern.

`if` and `then` hold a JSON-LD graph: a node object or an array of node
objects. Its triples are the statement's triple patterns. They describe
what to match or produce, and are not facts of the document.
[Section 5.1](#51-documents-and-their-datasets) says where the dataset
keeps them.

Within a pattern, JSON-LD keeps its ordinary meaning. `@id` gives the
subject, `@type` an `rdf:type` triple, a nested node object a triple whose
object is that node, `@reverse` a triple in the other direction, and `@list`
the cells of an RDF list. Literals, language tags and datatypes are written
as in data. A pattern matches the RDF terms of the dataset by identity, as
the RDF reader represents them.

This excerpt shows the `if` field of a statement.

```json
{
  "if": {
    "@id": "var:x",
    "ancestor": { "@id": "var:y", "parent": "var:z" }
  }
}
```

This `if` holds two triple patterns, `var:x ancestor var:y` and
`var:y parent var:z`. The triples of `if` form a basic graph pattern.
Its set of matches is independent of triple order. The search uses the
order in [Section 5.1](#51-documents-and-their-datasets), which controls
such as `once` can observe. To set the goal order within a statement, write
the patterns as separate graph goals in `and`
([Section 3.4](#34-goals)).

A named graph with an `@id` of its own, outside `if`, `then` and the graph
goals, is no pattern: its triples land in a dataset graph shared by the
whole document. It is an error.

### 3.2 Variables and blank nodes

A `var:` name stands for any value and carries it from the premises to the
conclusions. A blank node, a node without a name, means "something": in a
premise it matches anything, and in a conclusion it makes a new node.

An IRI `var:NAME` denotes a logical variable. `NAME` MUST match
`[A-Za-z][A-Za-z0-9_]*`, be `_`, or be `_` followed by digits. A name has
statement scope, and each occurrence of `var:_` is a new anonymous variable.
`var:_1`, `var:_2`, ... are the LS variables `_1`, `_2`, ...: shared within
the statement, and anonymous to a negation. A variable can occupy any
position of a triple pattern, including the predicate, written as a key
such as `"var:p"`, and the type, written as `"@type": "var:class"`.

A blank node in a premise is a variable local to the statement, as in a
SPARQL basic graph pattern. A node object without `@id` gives one. A blank
node in the `then` of a forward rule is a fresh witness. The firing's heads
share it, and firings that agree on their frontier use the same witness
([Section 5.4](#54-statements-as-sentences)). A blank node MUST NOT appear in both the premises
and the heads of a statement; a `var:` variable carries a binding from one
to the other. The `then` of a `Query` or `BackwardRule` MUST NOT contain a
blank node. In a `Fact`, a blank node is a constant. These rules concern the
statement's own blank nodes; a blank node that belongs to a graph term
follows [Section 3.6](#36-graph-terms).

Heads of two kinds follow different rules; a third, unquoting, states the
triples of a graph term ([Section 3.6](#36-graph-terms)).

- A **triple pattern** in `then` writes RDF. In a forward rule, a variable
  the premises do not bind is a fresh witness, as a blank node is, but not
  in the predicate. In a `Query` or `BackwardRule`, every variable of the
  triple MUST occur in the premises. A triple head MUST NOT contain `var:_`.
  A head variable must be ground before a head is produced, and a triple is
  produced only when its terms are eligible
  ([Section 4.1](#41-rules-and-queries)). This also applies to a variable
  introduced by a call nested inside a disjunction, negation or collection.
- A **logical head**, a `call` node, follows LS. In a forward rule, a
  variable the premises leave free is a witness
  ([LS Section 7.2](https://eyereasoner.github.io/eyemind/LS-SPEC#72-variables-and-witnesses)).
  A backward rule, a query or a fact can hold variables, and its answers can
  be nonground.

A variable in a `Fact` stands for any value, as in LS.

### 3.3 Named graphs

A dataset can hold named graphs, each a separate set of triples under its
own name. A `graph` node reads from or writes to one of them, as SPARQL's
`GRAPH` does.

Within a pattern, a node object with `graph` places its triples in a
dataset graph. The node's `@id` names the graph, with an IRI or a variable.
`graph` has the `@graph` container, so its value is again a graph pattern.

This excerpt shows an `if` field that matches a named graph.

```json
{
  "if": {
    "@id": "var:g",
    "graph": { "@id": "var:s", "ex:name": "var:n" }
  }
}
```

Triples outside a `graph` node belong to the default graph. In a premise, a
graph variable or blank node binds only to the name of a named graph, as in
SPARQL's `GRAPH`. In a head, the bound name places the triple in that graph.
`graph` nodes MUST NOT nest.

A named graph is part of the data: its triples hold. A graph term
([Section 3.6](#36-graph-terms)) is a value that only describes triples.

### 3.4 Goals

`and` lists further conditions in the order they are checked: more
patterns, calls such as arithmetic or a test that something is absent.

`and` lists goals that run after the triples of `if` have matched, in their
listed order. A goal is one of these.

- A graph object, `{"@graph": ...}`, matches its triples at that point of
  the order.
- A call, `{"call": NAME, "args": [...]}`, calls an LS predicate or control
  ([Section 4.2](#42-controls-and-primitives)).
- A `list` term is a conjunction of its items.

A graph object passed as an argument of a call is a goal that holds when its
pattern matches. Its blank nodes are local to it. `not` of a graph
argument succeeds when the pattern has no match. In `findall`, every match
contributes, including matches with equal templates from different blank
nodes:

```json
{ "call": "not", "args": [{ "@graph": { "product": "var:p" } }] }
```

A call MUST NOT appear in `if`. In `then`, and in a `Fact`, a node object
with `call` is a logical head instead of a triple pattern.

### 3.5 Logical terms

Besides RDF, a program can use the terms of Logic Script: names, numbers,
lists and compound terms such as `pair(1, 2)`. A `call` node writes a
compound term or a goal, and a `list` node a list.

A node with `call` describes an LS call or compound. `call` is one
`xsd:string` literal naming the predicate or functor. Its optional `args` is
one RDF list of terms in argument order. An absent or empty argument list
represents the atom of that name. Expressions such as `add` use the same
form as calls such as `is`. The form constructs a term by name, including
names that would be reserved words in JavaScript.

A node with `list` describes an LS list. Its value is one RDF list of items,
possibly empty. An optional `tail` gives the tail term of a nonempty list.
A syntax node MUST NOT combine `call` and `list`, or refer to itself
through its terms.

In logical term positions an `xsd:string` is an LS atom, an IRI is an RDF
IRI term, a `var:` IRI is a variable, and a canonical `xsd:integer` is an
exact LS integer. A variable in `args` is written `{"@id": "var:x"}`, since
a string there is an atom. Other RDF literals keep their RDF term
representation, including booleans, language-tagged literals and decimal
values. A value with `@type` `Float` denotes an LS binary64 number, with a
decimal or exponent lexical form that MUST yield a finite value. `String`
denotes an RDF `xsd:string` literal in a logical term position. These two
types are syntax markers in logical terms; patterns use RDF constants with
their actual datatypes.

The name `.`, the relations `result_rdf/4` and `jrl_result/1`, and names
beginning `jrl_` are reserved in calls; names beginning `srl_` are reserved
when the program calls an RDF function. Properties in the `jrl:` namespace
other than those of [Section 2.1](#21-the-context) are reserved in patterns.
The RDF functions of [Section 4.3](#43-rdf-functions) are provided by the
compiler and cannot serve as heads or table declarations.

A call to `rdf/4`, with subject, predicate, object and graph, is the quad
relation that triple patterns compile to. As a goal it matches a quad, with
any terms, including those a JSON-LD graph cannot write: a literal with a
variable datatype, or an RDF 1.2 triple term. As a head or fact it states
the quad as written, as LS does, without the checks of a triple pattern:
the quad may be generalized RDF, such as one with a literal subject, which
later rules can match but an RDF format cannot write. In a program with such
a head, every triple-pattern head checks all its terms. `Tabled` may name
`rdf` at arity four to table the matching of quads.

### 3.6 Graph terms

A graph term is a small graph used as a value. It lets a program say
something *about* statements without stating them: that Bob says someone
likes pizza, that a document claims a fact, that a policy permits an
action. The statements inside a graph term are quoted, not asserted, just
as "the moon is made of cheese" in "Bob says the moon is made of cheese" is
not a claim of the speaker.

```json
{
  "@id": "ex:bob",
  "ex:says": {
    "quote": { "@id": "_:someone", "ex:likes": { "@id": "ex:pizza" } }
  }
}
```

This states one triple, `ex:bob ex:says T`, where `T` is the graph term
"someone likes pizza". It does not state that anyone likes pizza.

A node object with a `quote` field is a **graph term**. `quote` has the
`@graph` container, so its value is a JSON-LD graph, and the triples of all
graphs it holds, one per item of an array, are the triples of the graph
term. Its triples are written as any graph pattern's, with `@id`, `@type`,
`@reverse`, `@list` and nested node objects. A graph term can be the object
of a triple, or its subject when the node has other properties beside
`quote`; it can also be an argument of a logical head or fact
([Section 3.5](#35-logical-terms)). A node with `quote` MUST NOT also have
`call` or `list`, and a graph term that is no subject, object or argument is
an error. A graph term MUST NOT contain `graph` nodes or `call` and `list`
nodes. A graph term can contain further graph terms, to any depth.

The blank nodes of a graph term belong to it. A blank node belongs to the
innermost graph term that holds all its occurrences within the statement;
one that also occurs outside every graph term is the statement's own
([Section 3.2](#32-variables-and-blank-nodes)). A blank node that belongs
to a graph term means "something" inside that term only: it is neither a
variable of the statement nor a witness, and it makes no new node in the
data. JSON-LD blank node identifiers are document-wide, so the same label
in two statements names a blank node of each, and the same label in an
outer and an inner graph term of one statement names one blank node, which
belongs to the outer graph term. Write different labels for different
blank nodes.

A `var:` variable inside a graph term is a variable of the statement.
A `Fact` can state a quote for every value of its variables. In a rule or
query head, each variable inside a quote MUST occur in the premises. A
rule or query head constructs a quoted value when those variables have
ground values. The quote's own blank nodes stay scoped to it.

Graph terms are compared as wholes, up to the names of their own blank
nodes ([Section 5.2](#52-terms-and-interpretations)): a graph term in a
premise matches a graph term that has the same triples, in any order, with
its own blank nodes renamed one to one. It does not match a graph term with
more or fewer triples. A statement's variables inside the pattern take only
closed values, never a blank node that belongs to the matched graph term.

In a premise a graph term MUST appear in a triple pattern, not as an
argument of a goal. A graph value constructed by a quote has the same
identity in a variable join and when unquoted as it does in a quote
pattern. A program that constructs the underlying LS `graph/1` term
directly can canonicalize it with `rdf_canonical_graph/2`.

**Unquoting** makes a quoted claim hold. A node object whose one field is
`unquote` is an unquoting head: its value, a `var:` variable that the
premises bind or a graph term, names a graph term, and the rule states that
graph term's triples, in the default graph or, inside a `graph` node, in
that node's graph. This rule makes everything Bob says hold:

```json
{
  "@type": "Rule",
  "if": { "@id": "ex:bob", "ex:says": { "@id": "var:claim" } },
  "then": { "unquote": "var:claim" }
}
```

Each blank node that belongs to the unquoted graph term becomes a blank
node of the data: one for each graph term and blank node, shared by all
triples of that graph term, as "someone likes pizza" becomes a new someone
who likes pizza. Graph terms inside the unquoted triples stay graph terms.
An unquoted triple is stated only when it is eligible
([Section 4.1](#41-rules-and-queries)); a value that is not a graph term
states nothing. Only a forward rule's `then` can unquote. An unquoting node
MUST have no other field, MUST NOT be the object of a triple, and its
variable MUST occur in the premises.

A graph term is not a named graph ([Section 3.3](#33-named-graphs)): a
named graph is part of the dataset, and its triples hold; a graph term is a
value, and its triples do not hold. A graph term is not an RDF 1.2 triple
term either: it holds a whole graph, its blank nodes are its own, and it
denotes itself, so equal resources do not make different graph terms equal
([Section 5.7](#57-relation-to-other-languages)).

Ordinary `.jsonld` input stays data: a `quote` node there is a blank node
with a `jrl:quote` triple, not a graph term.

## 4. Evaluation

This section says how a run proceeds: what is derived, in what order, and
which values a rule can produce.

### 4.1 Rules and queries

Facts begin with the supplied data and the program's `Fact` statements.
Rules match their premises using one substitution: first the triples of
`if`, then the goals of `and` in order. Forward rules produce facts
according to LS stratification and forward rounds. Backward rules answer
when called. A tabled predicate works under the LS rules for recursion and
tables.

In a triple head, an eligible subject is an IRI, a blank node or a graph
term, a predicate is an IRI, an object is an RDF term or a graph term, and
a graph is the default graph, an IRI or a blank node. A head of a call to
`rdf/4` is not checked ([Section 3.5](#35-logical-terms)). A head without
witnesses is considered independently for each match. When a rule
introduces witnesses, its heads are emitted as a group when all heads are
eligible. Derived witnesses can participate in later matches.

A query runs against the program after the rules needed by its goals are
available. It returns the union of its eligible projected heads. These
triples and logical terms are answers only. Rules and other queries see the
facts and rule conclusions, never the answers of a query.

### 4.2 Controls and primitives

Any ordinary LS goal can be written using the term forms of
[Section 3.5](#35-logical-terms). `or` takes two goals, and either can
itself be a `list` of goals or a graph object. `not` tests failure of a
ground goal, with anonymous variables and the blank nodes of a graph
argument permitted. `once` takes the first answer in search order and stops
searching that goal. `findall` and
`findall_sorted` collect the instances of a template from a goal into a
list, preserving repeats. Primitive calls such as `is`, `gt`, `identical`
and `regex_match` retain their LS argument and binding requirements.
[LS controls and primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)

### 4.3 RDF functions

The RDF functions compute with the values of RDF literals: they add
decimals exactly, compare numbers of different types, and count or sum
what a collection found.

The RDF functions use the same LS implementations as SPARQL RL for their
operations on RDF terms. Thus decimal addition, subtraction and
multiplication are exact. Division uses the SPARQL arithmetic rules.
Operands can be RDF terms matched by a pattern or passed as typed values in
the argument list.

| Function | Arguments | Result |
| --- | --- | --- |
| `rdf_add`, `rdf_sub`, `rdf_mul`, `rdf_div` | Left, right, result | Numeric value as an RDF term |
| `rdf_equal` | Left, right, truth | Atom `'true'` or `'false'` for comparable RDF values |
| `rdf_order` | Left, right, order | Atom `'<'`, `'='` or `'>'` for ordered RDF values |
| `rdf_count`, `rdf_count_distinct` | List, result | Number of items or of distinct terms |
| `rdf_sum` | List, result | Numeric sum, with integer zero for an empty list |
| `rdf_min`, `rdf_max` | List, result | Least or greatest item in RDF result order, with no answer for an empty list |

The collection goal decides which values contribute. Collecting over a
graph argument whose record is a blank node keeps one value per record,
so equal values from different records all count. Selecting distinct terms
is an explicit aggregate operation.

## 5. Semantics

[Section 4](#4-evaluation) says how a program runs. This section gives the
model of relational programs and the role of search in the full language.

- a document stands for the RDF it expands to;
- positive relational facts and rules describe a smallest world that makes
  them all true;
- a premise that something is absent means absent from that world, not
  false in the real one;
- a graph term is a quoted graph: it describes statements without making
  them, and two graph terms are the same when they have the same triples up
  to the names of their own blank nodes.

JSON-LD gives the document's RDF dataset, and the dataset gives a program
of statements. JRL follows
[LS Section 7](https://eyereasoner.github.io/eyemind/LS-SPEC#7-semantics)
over a Herbrand base of quads and logical atoms. For programs with
operational controls or binding-sensitive goals, the compiled LS program
of [Section 6](#6-compilation-and-proofs) determines the search and results.
Graph terms follow the Notation3 semantics of graph terms, as the
Notation3 Semantics of the W3C Notation 3 Community Group and Arndt and
Champin's "Notation3: Graph Terms for RDF" define it.
[RDF 1.2 Semantics](https://www.w3.org/TR/rdf12-semantics/) ·
[SPARQL 1.2 Query Language](https://www.w3.org/TR/sparql12-query/) ·
[Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics.html) ·
[Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

### 5.1 Documents and their datasets

Two documents that differ only in layout, in the names they give
prefixes, or in the labels of blank nodes, are the same program.

The meaning of a rule document depends only on the RDF dataset that JSON-LD
deserialization gives it. Contexts, compact or expanded form, the order of
keys and of array items outside a `@list`, and blank node labels do not
change it, so documents with isomorphic datasets describe the same program.
An RDF list preserves the order of statements, goals, arguments and list
items. For the contents of graphs, use the quad order of
[RDFC-1.0 canonical N-Quads](https://www.w3.org/TR/rdf-canon/), with SHA-256
and canonical blank node identifiers. Read the graphs referenced by a
pattern in the order of their reference quads. Order the merged companion
quads the same way, before compiling the rule files in input order. The LS
search order then governs `once` and the order of items in `findall`.

`if`, `then` and `graph` have the `@graph` container, and a graph goal is a
graph object, so JSON-LD places their triples in named graphs whose names
are blank nodes, apart from the default graph. An array value gives one
such graph for each item. The triples of all the graphs of one field
together form its pattern.

The dataset determines the program's **abstract syntax**. A program is the
sequence of its statements. A statement other than `Tabled` is a tuple
`⟨kind, P, G, H⟩`:

- `P` is the **premise pattern**, the set of quad patterns of the anonymous
  graphs of `if`. A triple of such a graph is in the default graph, and a
  triple of a `graph` node is in the graph that node names
  ([Section 3.3](#33-named-graphs)). `P` is a set: it has no order and no
  repeats.
- `G` is the sequence of goals of `and`.
- `H` is the set of heads of `then`: quad patterns and logical heads.

A `Fact` has only `H`, and a `Contradiction` no `H`. The variables of a
statement are its `var:` names and its own blank nodes. A blank node of `P`
or of a graph goal is a variable whose name does not matter, as in a SPARQL
basic graph pattern; a blank node of `H` is a witness
([Section 5.4](#54-statements-as-sentences)).

A quad pattern's subject or object can be a **graph term pattern**
`⟨F, E⟩`: `F` is the set of its triples, whose terms can again be graph
term patterns, and `E` the set of its own blank nodes
([Section 3.6](#36-graph-terms)). This is the graph `(U, E, F)` of the
Notation3 abstract syntax with `U` empty: a JRL graph term has no
universal variables of its own, and a `var:` variable in it belongs to the
statement, as a `?x` variable belongs to the outermost graph in Notation3
(Arndt and Champin, Definition 4.4 and Section 4.2).

### 5.2 Terms and interpretations

Values are compared as written, not by what they mean: `"01"` and `"1"`
are two different integers here, and two graph terms are the same only when
they have the same triples.

The terms of JRL are the RDF terms of the inputs and the heads, the ground
LS terms of [LS Section 2](https://eyereasoner.github.io/eyemind/LS-SPEC#2-terms)
that logical terms construct, and closed graph terms. Each RDF term has one
representation ([Section 6](#6-compilation-and-proofs)), and two RDF terms
are the same term exactly when they are equal as RDF terms. Matching
compares terms, not values: `"01"^^xsd:integer` and `"1"^^xsd:integer` are
different terms, as are `"1.0"^^xsd:decimal` and `1`, and a pattern holding
one does not match the other. This is SPARQL's matching under simple
entailment. The value of a literal enters only through an RDF function
([Section 4.3](#43-rdf-functions)) or an LS primitive.

**Graph terms.** A closed graph term `⟨F, E⟩` denotes itself, up to
isomorphism. Two closed graph terms `⟨F₁, E₁⟩` and `⟨F₂, E₂⟩` are
**isomorphic** when a one-to-one mapping `M` from `E₁` onto `E₂`, extended
to the nested graph terms in the same way, turns `F₁` into `F₂`. Terms
other than a graph term's own blank nodes map to themselves. Isomorphic
graph terms are the same term, and graph terms that are not isomorphic are
different terms. This is the meaning Notation3 gives graph terms: an
interpretation maps each ground graph term to an isomorphic copy of itself,
the same copy for isomorphic graph terms, so "two non-isomorphic graph
terms cannot have the same meaning" (Notation3 Semantics, Base Semantics;
see also Arndt and Champin, Definitions 4.11 and 5.1). Isomorphism here keeps each
blank node with the graph term it belongs to: a blank node of an outer
term maps to one of the outer term, and one of an inner term to one of the
inner term.

Graph terms are **opaque**: what a graph term denotes is fixed by its
triples, not by what the resources in them denote. Even if the data said
that two IRIs name the same thing, a graph term holding one is not the
graph term holding the other. Arndt and Champin explain why Notation3
chooses opaque graph terms over transparent ones (Section 3), and the
Notation3 Semantics obtains opacity by mapping a graph term to a copy of
itself rather than interpreting its triples one by one. JRL has no equality
reasoning of its own, so the point matters for programs that add it with
rules.

The **Herbrand base** holds the ground quad atoms `rdf(S, P, O, G)`, where
`G` is the atom `'default_graph'` or a graph name and `S` and `O` can be
closed graph terms, and the ground logical atoms of the program's
predicates. An **interpretation** is a set of such atoms. A quad atom need
not be an RDF quad: `rdf/4` heads can state generalized RDF
([Section 3.5](#35-logical-terms)). The triples inside a graph term are not
atoms of the base: a quad holding a graph term asserts that quad, never the
triples it quotes.

An input dataset is read as the set of its quad atoms. Each input keeps its
own blank nodes, so blank nodes of two inputs are never the same node, even
under the same label: the inputs are merged, not unioned, as RDF Semantics
merges graphs. A blank node of the data is a constant of the reasoning: it
matches only itself, and a variable can bind to it. This is the Skolemized
reading of RDF Semantics, under which a graph and the graph with its blank
nodes replaced by fresh constants entail the same graphs without those
constants. A named graph of the dataset is a separate set of quads that
patterns reach by name. JRL gives it no further meaning: no quad of one graph
follows from those of another, and the default graph is not their union.

### 5.3 Solutions

A solution supplies bindings that make the premises hold. The relational
account below describes ground instances. LS goal search can also return
solutions with unbound variables and can distinguish different derivations
of the same bindings.

A **substitution** maps variables to ground terms. A substitution `σ` is a
**solution** of a premise pattern `P` in an interpretation `I` when
`σ(t)` is in `I` for every quad pattern `t` of `P`, where a graph variable
or blank node must take the name of a named graph, never
`'default_graph'`, and a graph term pattern `⟨F, E⟩` in `t` stands for a
closed graph term isomorphic to `⟨σ(F), E⟩`. Because `P` is a set, its
solutions do not depend on the order of its patterns, as the solutions of
a SPARQL basic graph pattern do not.

A substitution gives a statement's variables closed values only. Inside a
graph term pattern, a `var:` variable therefore never takes a blank node
that belongs to the matched graph term, nor a term holding one outside a
graph term of its own. Notation3 reads variables the same way: an
assignment maps them to ground terms (Arndt and Champin, Definition 5.3).
The pattern's own blank nodes match the matched term's own blank nodes one
to one, as the isomorphism of [Section 5.2](#52-terms-and-interpretations)
requires.

The goals of `G` then extend each solution in their order:

- a graph goal extends `σ` to the solutions of its pattern in `I`;
- a call extends `σ` as [LS Section 7](https://eyereasoner.github.io/eyemind/LS-SPEC#7-semantics)
  gives the meaning of that goal;
- `not` of a goal keeps `σ` when no extension of `σ` solves the goal in `I`,
  and fails otherwise;
- `findall` and `findall_sorted` bind their result to the list of the
  template's instances under the solutions of their goal, and the RDF
  functions bind their result to a value computed from their arguments.

`sol(P, G, I)` is the set of relational substitutions that result,
restricted to the statement's variables. In operational evaluation the
order of `G` can affect answers. For example, a primitive may require that
an earlier goal has supplied its inputs, and `once` can select an answer
before a later goal filters it
([LS Section 7.5](https://eyereasoner.github.io/eyemind/LS-SPEC#75-sets-and-operational-behavior)).

Negation is **negation as failure**, relative to the program: `not` of a
pattern holds when the model does not contain a match, not when the world
is known to lack one. It is scoped to the pattern it names, as SPARQL's
`NOT EXISTS` is and as Notation3's `log:notIncludes` is to a formula.

### 5.4 Statements as sentences

Each statement says something that is either true or false in a world: a
fact that something holds, a rule that whenever its premises hold its
conclusions do too.

A relational program has a reading as first-order sentences with Skolem functions. In
each, `x̄` are the variables that `P` and `G` bind, `B(x̄)` holds when
the restriction of a substitution to them is in `sol(P, G, I)`, and `ȳ` are
the variables of a logical head that the premises leave free, which LS
reads universally
([LS Section 7.2](https://eyereasoner.github.io/eyemind/LS-SPEC#72-variables-and-witnesses)).

| Statement | Sentence |
| --- | --- |
| `Fact` with heads `H` | `∀ȳ H(ȳ)`, where `ȳ` are its variables |
| `Rule` | `∀x̄ (B(x̄) ∧ ok(H, x̄) → ∃w̄ H(x̄, w̄))` |
| `RestrictedRule` | the sentence of a `Rule`, with lean witnesses ([Section 5.5](#55-models)) |
| `BackwardRule` | `∀x̄ ∀ȳ (B(x̄) ∧ ok(H, x̄) → H(x̄, ȳ))` |
| `Query` | no sentence; it defines answers ([Section 5.6](#56-answers-and-conclusions)) |
| `Contradiction` | `∀x̄ ¬B(x̄)` |
| `Tabled` | no sentence; it affects only termination ([LS Section 7.6](https://eyereasoner.github.io/eyemind/LS-SPEC#76-termination-and-proof-claims)) |

The blank nodes of a `Fact` are constants, so it states ground quads. The
blank nodes that belong to a graph term are not quantified in these
sentences: they are part of the term, which is a closed value.

`w̄` are a forward rule's **witnesses**: the blank nodes of its heads and
the head variables that `P` and `G` leave unbound. The sentence is read
Skolemized: each witness `w` is the term `f_w(ā)`, where `f_w` is a function
of the rule and the witness, and `ā` the values that the solution gives
the heads' other variables, the **frontier**. Two solutions with the same
frontier therefore share their witnesses, and all heads of one firing share
them too. A head that is the same for two solutions holds once; a rule
introduces one witness per frontier however many solutions reach it, and
not, as a blank node of a SPARQL `CONSTRUCT` template does, one per
solution. The witness is an ordinary term in later matches and is written as
a blank node ([Section 8](#8-conclusions)).

`ok(H, x̄)` holds when every triple-pattern head of `H` is eligible under
`x̄` ([Section 4.1](#41-rules-and-queries)): its subject an IRI, a blank
node or a graph term, its predicate an IRI, its object an RDF term or a
graph term, its graph the default graph, an IRI or a blank node. A rule
without witnesses states one sentence per head, each with the `ok` of its
own head; a rule with witnesses states one sentence for all its heads
together. An ineligible instance is left out, as SPARQL leaves an
ill-formed triple out of a `CONSTRUCT` result. Heads that are calls to
`rdf/4`, and logical heads, have `ok` true.

An unquoting head `{"unquote": g}` states the sentence
`∀x̄ (B(x̄) → F′)`, where `σ(g)` is the graph term `⟨F, E⟩` and `F′` is
`F` with each blank node `e` of `E` replaced by the term `f_e(⟨F, E⟩)`: a
Skolem function, as for witnesses, but of the graph term rather than of a
rule's frontier, so that unquoting the same graph term twice makes the same
nodes. This is the unquoting of the Notation3 Semantics, where a rule
`{ :simon :says ?x } => ?x` states the formula `?x` is bound to.

In the positive relational fragment, a `BackwardRule` and an equivalent
single-head `Rule` without witnesses state the same implication. Their
direction determines how search uses it.

These sentences give a rule the meaning Notation3 gives `log:implies`
between graph terms: whenever the premises hold, the conclusions hold
(Arndt and Champin, Definition 5.29). A JRL rule is a statement of the
program, not a triple of the data, so the premises and conclusions are
patterns rather than graph terms that the data could also mention.

### 5.5 Models

Let the **base program** be the input quads, the `Fact` statements and the
rules. The relational fragments have a **model**, a set of atoms `M`.

- In the positive relational fragment of LS Section 7.3, `M` is the **least
  Herbrand model**: the least interpretation that contains the input quads
  and the facts and satisfies every rule sentence. It is the least fixpoint
  of the immediate-consequence operator: start from the quads and facts and
  add each eligible head instance of a rule whose premises hold, until
  nothing changes
  ([LS Section 7.3](https://eyereasoner.github.io/eyemind/LS-SPEC#73-positive-least-model)).
  This fragment is monotonic: more input quads never remove a conclusion.
- With stratified relational negation, the rules are ranked by their dependencies,
  which compare the compiled goals with the compiled heads
  ([LS Section 6.1](https://eyereasoner.github.io/eyemind/LS-SPEC#61-dependencies-and-stratification)).
  A triple pattern depends only on heads it can match, so patterns with
  different constant properties or classes are different relations. `M` is
  the iterated least model: each rank's least model over the model of the
  ranks below, with every negation decided by those lower
  ranks. A program whose negations lie on a dependency cycle has the one
  stable model of
  [LS Section 7.4](https://eyereasoner.github.io/eyemind/LS-SPEC#74-negation-and-collection)
  when it is chain-stratified, and is otherwise an error.
- A `RestrictedRule` makes a witness only when no known values satisfy its
  heads, as the restricted chase does. `M` is then the lean result of LS
  Section 7.4, which the order of rule applications can decide.

Collections wait for their dependencies and collect LS search solutions,
including repeated derivations. `once`, rule inspection and tests of
current bindings also depend on LS goal search. Their results follow
[LS Sections 7.4–8](https://eyereasoner.github.io/eyemind/LS-SPEC#74-negation-and-collection).
For example, adding a new candidate can replace an answer selected by
`once`.

Negation makes a program nonmonotonic: an added input quad can remove a
conclusion that rested on its absence. RDF and its entailment regimes are
monotonic and assume an open world; JRL reasons about the quads its model
holds, as SPARQL queries the dataset it is given.

`M` can be infinite, for example when witnesses or arithmetic keep making
new terms; evaluation then does not end within its bounds
([LS Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)).
When a `Contradiction`'s premises succeed, the run halts with the
conclusion `'false'` as LS specifies.

For example, given the data `ex:alice ex:parent ex:bob` and
`ex:bob ex:parent ex:carol`, the rules `parent(x, y) → ancestor(x, y)` and
`ancestor(x, y) ∧ parent(y, z) → ancestor(x, z)` have the model of the two
input quads and three `ancestor` quads, whatever the order of the rules, of
the patterns within `if` and of the input triples.

Graph terms add values to the model, never triples: given
`ex:bob ex:says ⟨{_:s ex:likes ex:pizza}⟩`, the model holds that one quad,
and no quad says that anyone likes pizza. A rule can still make a quoted
claim hold by unquoting it ([Section 3.6](#36-graph-terms)): the model then
holds a quad that some new node likes pizza.

### 5.6 Answers and conclusions

A query's answers are reported but not added to the model, and a program
without queries reports what its rules added.

A relational `Query` with premises `P`, goals `G` and heads `H` has the **answers**
`{ σ(h) | σ ∈ sol(P, G, M), h ∈ H, σ(h) eligible }`. Its triple heads
introduce no witnesses, so a triple answer is ground; a logical answer can
hold variables when LS search returns a nonground solution. Answers are not in `M`: rules and
other queries never see them, and the answers of all queries form their
union.

The **conclusions** of a program ([Section 8](#8-conclusions)) are the
answers of its queries when it has one, and otherwise the atoms that
forward rules add to `M`: neither the input quads and facts, nor the
consequences that only backward rules reach. Both are sets. Written as RDF,
the witnesses become blank nodes, and two results are the same when their
datasets are isomorphic: blank node labels and the order in which a
serialization writes the quads carry no meaning.

Conclusions are sets of terms. Isomorphic graph values formed by quotes
have one canonical representation and count as one value.

### 5.7 Relation to other languages

This section is informative.

| Notion | JRL | LS | Notation3 | SPARQL 1.2 and SPARQL RL |
| --- | --- | --- | --- | --- |
| Universal variable | `var:x` | `X` | `?x` | `?x` |
| Variable of a premise only | blank node | a body-only variable | blank node | blank node of a pattern |
| Existential conclusion | blank node, or unbound variable, of a head | witness `skolem/3` | blank node of a consequent | blank node of a template |
| Named graph | `graph` node | fourth argument of `rdf/4` | no counterpart | `GRAPH` |
| Graph term | `quote` node | `graph([rdf(S, P, O), ...])` | formula `{ ... }` | no counterpart |
| Unquoting | `unquote` head | a rule over the triples of `graph(Ts)` | `{ ... } => ?x` | no counterpart |
| Negation | `not` of a pattern | `not` | `log:notIncludes` | `NOT EXISTS` |
| Constraint | `Contradiction` | `contradiction` | rule with conclusion `false` | |

A JRL graph term is a Notation3 formula written in JSON-LD, with the
meaning the Notation3 Semantics gives formulas: closed, opaque, compared up
to isomorphism. Three differences remain. A JRL graph term has no
universal variables of its own. Matching compares graph terms as wholes,
where Notation3's `log:includes` asks whether one formula includes another.
And in Notation3 text a blank node label belongs to the innermost formula
it is written in, so `_:x :knows :p . :p :says { _:x a :Genius }` has two
blank nodes (Arndt and Champin, Section 4.4); in JRL, whose blank node
identifiers are JSON-LD's, the same label there is one blank node of the
outer graph term, and the inner one needs a label of its own.

A JRL named graph is a graph of the dataset, which patterns query by name,
as in SPARQL. Arndt and Champin note that "for named graphs, there is so
far no agreement about their semantics"; their graph terms are values, not
graphs of a dataset. An RDF 1.2 triple term is
a single triple, only in the object position, with blank nodes shared with
the rest of the graph and a transparent meaning; a graph term holds a whole
graph, in any position, with blank nodes of its own and an opaque meaning
("A singleton N3 graph term is not the same as a triple term in RDF 1.2",
Arndt and Champin, Section 7).

A JRL witness depends on the rule's frontier, so a closure is the same set
however often a rule matched. SPARQL RL states rules as a template over a
`WHERE` pattern, as a JRL `Rule` does over `if` and `and`, and both rank
negation after what it depends on.

## 6. Compilation and Proofs

eyemind turns a JRL program into a Logic Script program and uses LS
evaluation and proof checking.

RDF input quads become `rdf(S, P, O, G)` facts. IRIs use `iri(Iri)`, input
blank nodes use `bnode(Scope, Label)`, and absent graph labels use the atom
`'default_graph'`. Canonical `xsd:integer` values use LS integers. Other
typed and language-tagged literals use `literal/2`.

Rule files compile in input order after the companion facts. The statement
list governs the order of clauses, `and` the order of goals, and
[Section 5.1](#51-documents-and-their-datasets) the order within unordered
graph fields. A triple
pattern compiles to an `rdf/4` goal or head; `var:x` becomes the LS variable
`V_x`, and a blank node a variable numbered within its statement, by kind: `B_1`,
`B_2`, ... in a premise and `W_1`, `W_2`, ... as a witness. A `Rule` generates an `implies` clause per head, or one multi-head
clause if it introduces witnesses. `RestrictedRule` generates `restricted`
in the same way. `BackwardRule` generates `implied_by`.
`Query` generates an `implied_by` clause per head for `result_rdf/4` or
`jrl_result/1`. Final `query` statements report the projections from those
predicates. A graph argument of a call compiles to a backward predicate
`jrl_patternN` over its variables, so a collection rests on that call's
table. Generated clauses check groundness, and the RDF position of a head
variable that no premise triple binds in a position of the same kind. The
compiler emits supporting clauses for the RDF functions the program uses.

A graph value compiles to the LS term `graph([rdf(S, P, O), ...])` in the
canonical form of `rdf_canonical_graph/2`
([LS Section 4.3](https://eyereasoner.github.io/eyemind/LS-SPEC#43-primitives)).
Ground quotes are canonicalized at compilation. A head with variables
canonicalizes the quote with their bindings before producing it. A variable
fact that constructs a quote uses a backward clause to apply the caller's
bindings. In a premise, the graph term in
the triple pattern is a variable `G_1`, `G_2`, ..., followed by the goal
`jrl_quoted(G, Pattern, Locals)`: `Pattern` holds the pattern's own
blank nodes as the variables `Q_1`, `Q_2`, ... listed in `Locals`, and wraps
statement variables as captures. The goal holds when `G` and
`Pattern` have the same triples as sets, at every level of nesting, the
variables of `Locals` take distinct `qbnode` constants, and captures take
closed values. A captured nested graph takes its standalone canonical form.
The compiler emits the clauses of `jrl_quoted` when the
program uses it. An unquoting head compiles to a clause of its own,
`implies([Premises, jrl_unquoted(G, U_s, U_p, U_o)], [rdf(U_s, U_p, U_o, Graph)])`:
`jrl_unquoted` gives each eligible triple of the graph term `G`, with each
of its own blank nodes `qbnode(L)` as `bnode('<JSON-LD Rules unquoted>', D)`,
where `D` is the lowercase hexadecimal SHA-256 digest of the canonical text
of `f(G, L)`.

The [JSON-LD Rules conformance suite](https://github.com/eyereasoner/eyemind/tree/main/jrl-conformance)
tests these rules as black-box cases.

Proofs cite clauses of the compiled LS program. The LS checker verifies
them against that program, including the queries and the rule firings
needed to establish the reported claims. The limits of the LS proof format
apply. For example, a run can derive a witness using a guarded
`RestrictedRule`. A proof request fails if it needs to certify that firing.
`--program` prints the compiled LS source, and `--check-proof` checks a
proof using the original inputs or the associated compiled LS source.
[LS proof documents and checking](https://eyereasoner.github.io/eyemind/LS-SPEC#10-proof-documents)

## 7. Exporting a Program as JSON-LD Rules

Each LS statement form has a JRL counterpart. The exporter works on
compiled LS clauses, including clauses compiled from other languages.

| LS statement | JRL statement |
| --- | --- |
| `fact(T)` | `Fact` with `then` `T` |
| `implies(Body, Heads)` | `Rule` with `and` `Body` and `then` `Heads` |
| `restricted(Body, Heads)` | `RestrictedRule` |
| `implied_by(Head, Body)` | `BackwardRule` |
| `query(G1, ..., Gn)` | `Query` with `and` the goals and `then` the reported term: `G1`, or the conjunction `and(and(G1, G2), ...)` |
| `contradiction(Goals)` | `Contradiction` |
| `tabled(Name, Arity)` | `Tabled` |

An LS term becomes the term form of [Section 3.5](#35-logical-terms): a
variable a `var:` IRI, an atom a string, an integer a number or an
`xsd:integer` value, a float a `Float` value, a list a `list` node, an IRI
term `iri(I)` an `@id`, and any other compound a `call` node. A
compiler's own relations, such as `result_rdf/4`, are renamed, and a
compiled query of `result_rdf/4` becomes a `Query` with an `rdf/4` head.

`eyemind --program --to jrl` writes the supported clauses one statement
per line. Each fact has its own statement, preserving source fact order.
Ground facts that a JSON-LD graph writes exactly are graph patterns. Other
quads and rule quad heads are calls to `rdf/4`. Graph terms are written as
`call` nodes of their LS terms. JRL output represents the compiled
clauses, so the source input's result format and proof clause numbers can
differ.

The command reports an error for LS compound names reserved for JRL RDF
functions, such as a user-defined `rdf_add/3`, and for re-export of an LS
program with a JRL logical-result query. Streamed RDF Messages and SPARQL
Update requests are outside the exporter.

## 8. Conclusions

A run reports its conclusions as RDF, by default JSON-LD, or as Logic
Script terms.

If the program contains a query, the result consists of exactly its
projected triples and logical answers. Otherwise, it consists of the facts
added by rules. Both forms use set semantics. RDF serialization order has
no effect on a conclusion. eyemind defaults to expanded JSON-LD. To carry
a logical answer in an RDF format, it writes a blank node typed as
`jrl:Answer` with one `jrl:term` value containing the canonical LS data term
as a string. A graph term in an RDF format is written as a rule document
writes it: a blank node whose `jrl:quote` is a named graph holding the
graph term's triples, with the graph term's own blank nodes as blank nodes
of that graph. `--to eyemind` writes the LS conclusions directly, and
`--all` includes the given facts when writing RDF. An RDF format's own
limits still apply, for example to triple terms in JSON-LD.

## Appendix A. Examples

The Socrates rule joins a person's `@type` with an `rdfs:subClassOf` link
and derives that Socrates is mortal:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
    { "subClassOf": { "@id": "rdfs:subClassOf", "@type": "@id" } }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Rule",
      "if": [
        { "@id": "var:person", "@type": "var:class" },
        { "@id": "var:class", "subClassOf": "var:super" }
      ],
      "then": { "@id": "var:person", "@type": "var:super" }
    }
  ]
}
```

A graph term records what someone said, and a rule recognizes a claim by
its shape. Bob says that someone likes both pizza and pasta; the rule's
blank node matches Bob's, whatever its label, so Bob is a gourmet. A
pattern that used `var:who` instead would not match, since a variable never
takes a blank node of the graph term it matches.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
    { "ex": "http://example.org/",
      "says": { "@id": "ex:says", "@type": "@id" },
      "likes": { "@id": "ex:likes", "@type": "@id" } }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Fact",
      "then": { "@id": "ex:bob", "says": { "quote": { "@id": "_:x", "likes": ["ex:pasta", "ex:pizza"] } } }
    },
    {
      "@type": "Rule",
      "if": { "@id": "var:s", "says": { "quote": { "@id": "_:y", "likes": ["ex:pizza", "ex:pasta"] } } },
      "then": { "@id": "var:s", "@type": "ex:Gourmet" }
    }
  ]
}
```

The example catalog holds fifty-three JSON-LD Rules programs, each with its
output, checked proof and deck, and most with JSON-LD data. Most are ported
from examples in the other input languages, and together they show the
kinds of rule pattern of this specification. Five of them can be compared directly with the
examples they port.
[Examples](https://eyereasoner.github.io/eyemind/examples/)

| JRL | Original | Comparison |
| --- | --- | --- |
| [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-jrl) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3) | Three ancestry triples |
| [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-jrl) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) | Input and inferred RDF with `--all` |
| [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-jrl) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl) | Input and inferred RDF up to blank node labels with `--all` |
| [Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-jrl) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) | The same seven conclusions, a graph term among them |
| [Train network from Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/train-network-jrl) | [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/train-network-en-le) | Same reachable and unreachable cities |

## Appendix B. Design notes

This appendix is informative.

**Patterns are graphs.** Gregg Kellogg, an editor of JSON-LD, observed that
anonymous JSON-LD named graphs "are already very much like formulae" in
Notation3. He sketched rules as a graph of premises beside a graph of
conclusions, written with `@container: @graph`
([public-n3-dev, March 2019](https://lists.w3.org/Archives/Public/public-n3-dev/2019Mar/0002.html);
[September 2020](https://lists.w3.org/Archives/Public/public-n3-dev/2020Sep/0001.html)).
JRL follows that design: a pattern reuses the data's own context, nesting,
`@type`, `@reverse` and `@list`, and so reads like the data it matches.

**Variables are IRIs.** Those sketches wrote variables as `?x`. A standard
JSON-LD processor resolves `"?x"` against the document base, and drops it
as a key, so the variable would be lost. A `var:` compact IRI survives every
JSON-LD algorithm in every position, keys and `@type` included. Blank nodes
keep their RDF meaning: existential in a premise, new in a head.

**Order where it matters.** A graph is a set, which suits a basic graph
pattern. Negation, collection, arithmetic and recursion need an order, so
they live in the `and` list, beside graph goals that join at a chosen point.

**Rules are a program, not a graph of `log:implies`.** A `Program` names its
statements in a list, so a document that holds both rules and data keeps
them apart. Ordinary `.jsonld` input stays data even when it mentions this
vocabulary, and a rule document is never mistaken for facts.

**Graph terms are quoted.** A graph term needs a syntax of its own, since a
`graph` node already names a graph of the dataset, whose triples hold. The
`quote` container reuses the same JSON-LD graph syntax for a value that only
describes triples. Its meaning is Notation3's, as Arndt and Champin give it:
closed, so that a premise can be shown to hold; opaque, so that what someone
said does not change when two names turn out to mean one thing; and
compared up to isomorphism, so that the labels of blank nodes never matter.

**Export uses logical terms.** Each LS statement form has a JRL counterpart,
and a call to `rdf/4` reaches the quads a JSON-LD graph cannot write.
[Section 7](#7-exporting-a-program-as-json-ld-rules) describes the exporter.

**The extension.** `.jrl` states a document's role, as `.rq` does for a
SPARQL query and `.srl` for SPARQL RL. The content stays plain JSON-LD:
editors can treat `.jrl` as JSON, and any JSON-LD processor can expand it.

## Appendix C. Glossary

This appendix is informative.

| Term | Meaning |
| --- | --- |
| Blank node | A node without a name. In data it is some particular thing; in a premise it matches anything; in a forward rule's conclusion it makes a new node ([Section 3.2](#32-variables-and-blank-nodes)). |
| Closed | A graph term is closed when every blank node in it belongs to a graph term in it, so it has no loose ends ([Section 3.6](#36-graph-terms)). |
| Conclusion | What a run reports: the answers of its queries, or else the facts its rules added ([Section 8](#8-conclusions)). |
| Dataset | The default graph and any named graphs of the data, as RDF defines it. |
| Graph term | A graph used as a value, written with `quote`. Its triples are quoted, not asserted ([Section 3.6](#36-graph-terms)). |
| IRI | A global name for a thing, such as `http://example.org/bob`, often abbreviated as `ex:bob`. |
| Isomorphic | Two graph terms are isomorphic when renaming the blank nodes of one, one to one, turns it into the other ([Section 5.2](#52-terms-and-interpretations)). |
| Literal | A value such as a string, a number or a date. |
| Model | The smallest world in which the program's facts and rules hold ([Section 5.5](#55-models)). |
| Named graph | A graph of the dataset under its own name; its triples hold ([Section 3.3](#33-named-graphs)). |
| Pattern | Triples with variables, which match data ([Section 3.1](#31-graph-patterns)). |
| Premise | A condition of a rule: the triples of `if` and the goals of `and`. |
| Quad | A triple together with the graph it is in. |
| Solution | Values for a rule's variables that make all its premises hold ([Section 5.3](#53-solutions)). |
| Triple | One statement: a subject, a predicate and an object, such as `ex:bob ex:likes ex:pizza`. |
| Unquoting | Making the triples of a graph term hold, with `unquote` ([Section 3.6](#36-graph-terms)). |
| Variable | A `var:` name in a statement, standing for any value ([Section 3.2](#32-variables-and-blank-nodes)). |
| Witness | The new node a forward rule makes for a blank node or an unbound variable of its conclusion ([Section 5.4](#54-statements-as-sentences)). |
