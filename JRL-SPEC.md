# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> JSON-LD Rules specification

```text
Title:      JSON-LD Rules (JRL)
Version:    eyemind 0.9.96
```

JSON-LD Rules describes recursive rules and queries over RDF datasets and
ordinary logical relations. A rule's premises and conclusions are JSON-LD
graphs, written as the node objects of the data they match. eyemind compiles
`.jrl` documents to Logic Script (LS) and can produce an LS proof of the
result.
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
[JSON-LD Rules guide](https://eyereasoner.github.io/eyemind/guides/jsonld-rules)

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
- [4. Evaluation](#4-evaluation)
  - [4.1 Rules and queries](#41-rules-and-queries)
  - [4.2 Controls and primitives](#42-controls-and-primitives)
  - [4.3 RDF functions](#43-rdf-functions)
- [5. Compilation and Proofs](#5-compilation-and-proofs)
- [6. Every Program as JSON-LD Rules](#6-every-program-as-json-ld-rules)
- [7. Conclusions](#7-conclusions)
- [Appendix A. Examples](#appendix-a-examples)
- [Appendix B. Design notes](#appendix-b-design-notes)

---

## 1. Scope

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

`jrl:` denotes `https://eyereasoner.github.io/eyemind/jsonld-rules#`,
`var:` denotes `https://eyereasoner.github.io/eyemind/jsonld-rules#var/` and
`rdf:` denotes `http://www.w3.org/1999/02/22-rdf-syntax-ns#`. These are
prefixes in this specification. Relative IRIs resolve under the JSON-LD
processing options for the document.

A rule document is a JSON-LD document with the file extension `.jrl`. Its
media type is `application/ld+json`. A run takes one or more rule documents
and any companion RDF datasets.

### 2.1 The context

The context published at
`https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld` defines the
terms this specification uses. It is a JSON-LD 1.1 context with
`@protected` terms, so a document's own context can add terms but cannot
redefine these. A processor MUST supply this context for that URL without
retrieving it, so rule documents work offline.

| Term | Expands to | Container |
| --- | --- | --- |
| `Program`, `Fact`, `Rule`, `RestrictedRule`, `BackwardRule`, `Query`, `Contradiction`, `Tabled` | `jrl:` + the term | |
| `statements` | `jrl:statements` | `@list` |
| `if`, `then`, `graph` | `jrl:if`, `jrl:then`, `jrl:graph` | `@graph` |
| `and`, `args`, `list` | `jrl:and`, `jrl:args`, `jrl:list` | `@list` |
| `call`, `tail`, `arity` | `jrl:call`, `jrl:tail`, `jrl:arity` | |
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

The default graph of a rule document MUST have exactly one subject with
`rdf:type jrl:Program`. That subject MUST have exactly one `jrl:statements`
value, the head of a nonempty RDF list. Its order is the order of the
compiled program.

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

### 3.1 Graph patterns

`if` and `then` have the `@graph` container, so their value is a JSON-LD
graph: a node object or an array of node objects. Each becomes an anonymous
named graph of the rule document, and the triples of those graphs are the
statement's triple patterns. A field can hold several graphs; their triples
together form the pattern.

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
`var:y parent var:z`. The triples of `if` form a basic graph pattern: a
set, which the processor matches in an order of its choosing. Answers do not
depend on that order. To fix the order, for example in a backward rule that
calls itself, write later patterns as graph goals in `and`
([Section 3.4](#34-goals)).

A named graph with an `@id` of its own, outside `if`, `then` and the graph
goals, is no pattern: its triples land in a dataset graph shared by the
whole document. It is an error.

### 3.2 Variables and blank nodes

An IRI `var:NAME` denotes a logical variable. `NAME` MUST match
`[A-Za-z][A-Za-z0-9_]*`, be `_`, or be `_` followed by digits. A name has
statement scope, and each occurrence of `var:_` is a new anonymous variable.
`var:_1`, `var:_2`, ... are the LS variables `_1`, `_2`, ...: shared within
the statement, and anonymous to a negation. A variable can occupy any
position of a triple pattern, including the predicate, written as a key
such as `"var:p"`, and the type, written as `"@type": "var:class"`.

A blank node in a premise is a variable local to the statement, as in a
SPARQL basic graph pattern. A node object without `@id` gives one. A blank
node in the `then` of a forward rule is a fresh witness: each firing makes
a new node, shared by every head of that firing, as a blank node in a SPARQL
`CONSTRUCT` template does. A blank node MUST NOT appear in both the premises
and the heads of a statement; a `var:` variable carries a binding from one
to the other. The `then` of a `Query` or `BackwardRule` MUST NOT contain a
blank node. In a `Fact`, a blank node is a constant.

Heads of two kinds follow different rules.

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

### 3.4 Goals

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

## 4. Evaluation

### 4.1 Rules and queries

Facts begin with the supplied data and the program's `Fact` statements.
Rules match their premises using one substitution: first the triples of
`if`, then the goals of `and` in order. Forward rules produce facts
according to LS stratification and forward rounds. Backward rules answer
when called. A tabled predicate works under the LS rules for recursion and
tables.

In a triple head, an eligible subject is an IRI or blank node, a predicate
is an IRI, an object is an RDF term, and a graph is the default graph, an
IRI or a blank node. A head of a call to `rdf/4` is not checked
([Section 3.5](#35-logical-terms)). A head without witnesses is considered
independently for each match. When a rule introduces witnesses, its heads are emitted as
a group when all heads are eligible. Derived witnesses can participate in
later matches.

A query runs against the program after the rules needed by its goals are
available. It returns the union of its eligible projected heads. These
triples and logical terms are answers only. Rules and other queries see the
facts and rule conclusions, never the answers of a query.

### 4.2 Controls and primitives

Any ordinary LS goal can be written using the term forms of
[Section 3.5](#35-logical-terms). `or` takes two goals, and either can
itself be a `list` of goals or a graph object. `not` tests failure of a
ground goal, with anonymous variables and the blank nodes of a graph
argument permitted. `once` chooses a first answer. `findall` and
`findall_sorted` collect the instances of a template from a goal into a
list, preserving repeats. Primitive calls such as `is`, `gt`, `identical`
and `regex_match` retain their LS argument and binding requirements.
[LS controls and primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)

### 4.3 RDF functions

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

## 5. Compilation and Proofs

RDF input quads become `rdf(S, P, O, G)` facts. IRIs use `iri(Iri)`, input
blank nodes use `bnode(Scope, Label)`, and absent graph labels use the atom
`'default_graph'`. Canonical `xsd:integer` values use LS integers. Other
typed and language-tagged literals use `literal/2`.

Rule files compile in input order after the companion facts. The statement
list governs the order of clauses, and `and` the order of goals. A triple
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

The [JSON-LD Rules conformance suite](https://github.com/eyereasoner/eyemind/tree/main/jrl-conformance)
tests these rules as black-box cases.

Proofs cite clauses of the compiled LS program. The LS checker verifies
them against that program, including the queries and the rule firings
needed to establish the reported claims. `--program` prints the compiled
LS source, and `--check-proof` checks a proof using the original inputs
or the associated compiled LS source.
[LS proof documents and checking](https://eyereasoner.github.io/eyemind/LS-SPEC#10-proof-documents)

## 6. Every Program as JSON-LD Rules

Every LS statement form has a JRL statement that states the same clauses.
So every program, whatever language it was written in, can be written as
JSON-LD Rules: Logic Script, Notation3, SPARQL RL, SPARQL queries, Logical
English, Prolog and the RDF profiles all compile to LS.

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

`eyemind --program --to jrl` writes the program of its inputs this way,
one statement a line. Ground facts that a JSON-LD graph writes exactly are
graph patterns. Other quads, those with blank nodes among them, and every
rule's quad head are calls to `rdf/4`, which keep their terms exactly. The
example suite writes every example program as JSON-LD Rules and checks that
it gives the same answers: the reported terms, up to the clause numbers and
names that witnesses carry. Streamed RDF Messages and SPARQL Update
requests are no single program and are not written this way.

## 7. Conclusions

If the program contains a query, the result consists of exactly its
projected triples and logical answers. Otherwise, it consists of the facts
added by rules. Both forms use set semantics. RDF serialization order has
no effect on a conclusion. eyemind defaults to expanded JSON-LD. To carry
a logical answer in an RDF format, it writes a blank node typed as
`jrl:Answer` with one `jrl:term` value containing the canonical LS data term
as a string. `--to eyemind` writes the LS conclusions directly, and `--all`
includes the given facts when writing RDF. An RDF format's own limits
still apply, for example to triple terms in JSON-LD.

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

The example catalog holds thirty JSON-LD Rules programs, each with its
JSON-LD data, output, checked proof and deck, ported from examples in the
other input languages so that together they show the kinds of rule pattern
of this specification. Four of them can be compared directly with the
examples they port.
[Examples](https://eyereasoner.github.io/eyemind/examples/)

| JRL | Original | Comparison |
| --- | --- | --- |
| [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-jrl) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3) | Three ancestry triples |
| [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-jrl) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) | Input and inferred RDF with `--all` |
| [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-jrl) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl) | Input and inferred RDF up to blank node labels with `--all` |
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

**Nothing Logic Script says is out of reach.** Each LS statement form has a
JRL statement, logical heads follow the LS rules, and a call to `rdf/4`
reaches the quads a JSON-LD graph cannot write. So a program in any of
eyemind's languages can be published as JSON-LD, and checked to answer as
the original does.

**The extension.** `.jrl` states a document's role, as `.rq` does for a
SPARQL query and `.srl` for SPARQL RL. The content stays plain JSON-LD:
editors can treat `.jrl` as JSON, and any JSON-LD processor can expand it.
