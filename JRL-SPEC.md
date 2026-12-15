# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> JSON-LD Rules (JRL) specification

```text
Title:      JSON-LD Rules (JRL)
Version:    eyemind 0.10.15
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

JSON-LD Rules lets you write rules and questions about linked data in the
same JSON format as the data itself. A rule says "when the data looks like
this, then this is also true". Both halves are written as ordinary JSON-LD.

Rules can build on each other and call themselves. They can count, compare
and test that something is absent. They can also talk *about* statements,
such as what someone claims, by using graph terms.

eyemind reads a JSON-LD document of type `Program` from a `.jsonld` file,
standard input or a `.jrl` file, and compiles it to Logic Script (LS). For results that
the LS proof format can establish, it also produces proofs that anyone can
check independently.
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC) ·
[JSON-LD Rules in The Art of eyemind](https://eyereasoner.github.io/eyemind/BOOK#json-ld-rules)

**How to read this specification.** Each section starts in plain words,
usually with a small example. Then it gives the precise rules. The precise
rules say what a program must look like and what an implementation must do.
The plain words and examples only explain them.

- Sections 1–4 need no background in logic.
- Section 5 says exactly what a program means. Its formal parts are marked.
- Sections 6–8 are mainly for implementers.
- [Appendix C](#appendix-c-glossary) explains the words used throughout,
  such as *triple*, *blank node* and *graph term*.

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
- [9. Proofs and Check Reports](#9-proofs-and-check-reports)
  - [9.1 Proof documents](#91-proof-documents)
  - [9.2 Reading a proof](#92-reading-a-proof)
  - [9.3 Check reports](#93-check-reports)
- [Appendix A. Examples](#appendix-a-examples)
- [Appendix B. Design notes](#appendix-b-design-notes)
- [Appendix C. Glossary](#appendix-c-glossary)

---

## 1. Scope

A JRL document is JSON-LD. Any JSON-LD tool can read it. Its meaning
depends only on the RDF it stands for, not on how the JSON is laid out.

JRL is an RDF vocabulary, defined by this specification. JSON-LD does the
rest: the syntax, the context and the conversion to RDF. A processor first
reads a rule document as ordinary JSON-LD, and only then interprets its
statements. So any two documents that expand to the same RDF dataset
describe the same program.

An ordinary `.jsonld` file is always data, even when it uses the JRL
vocabulary.
[JSON-LD 1.1](https://www.w3.org/TR/json-ld11/) ·
[JSON-LD 1.1 Processing Algorithms and API](https://www.w3.org/TR/json-ld11-api/)

The words MUST, MUST NOT and the other uppercase requirement words have the
meaning [BCP 14](https://www.rfc-editor.org/info/bcp14) (RFC 2119 and
RFC 8174) gives them. When this specification calls something an *error*,
the processor must stop and report it before it returns any result. How an
error is worded and shown is up to the implementation.

## 2. Rule Documents

A rule document is a JSON-LD file with the extension `.jsonld` or `.jrl` and the media
type `application/ld+json`. It holds one program: a list of statements, in
order. The statements are facts, rules, queries, constraints and table
declarations. A run takes one or more rule documents, and optionally RDF
datasets with the data to reason about.

This specification writes IRIs with three prefixes:

| Prefix | IRI |
| --- | --- |
| `ls:` | `https://eyereasoner.github.io/eyemind/logic-script#` |
| `var:` | `https://eyereasoner.github.io/eyemind/logic-script#var/` |
| `rdf:` | `http://www.w3.org/1999/02/22-rdf-syntax-ns#` |

Relative IRIs resolve as the JSON-LD processing options for the document
say.

### 2.1 The context

The published context gives the vocabulary short names, such as `Rule`,
`if` and `then`. A document can then write them as plain JSON keys.

The context is published at
`https://eyereasoner.github.io/eyemind/logic-script.jsonld` and defines the
terms this specification uses. It is a JSON-LD 1.1 context whose terms are
`@protected`: a document's own context can add terms, but cannot redefine
these. A processor MUST supply this context for that URL without fetching
it, so rule documents, and JSON-LD data that names the context, work
offline.

| Term | Expands to | Container |
| --- | --- | --- |
| `Program`, `Fact`, `Rule`, `RestrictedRule`, `BackwardRule`, `Query`, `Contradiction`, `Tabled`, `FactsFrom` | `ls:` + the term | |
| `statements` | `ls:statements` | `@list` |
| `if`, `then`, `graph`, `quote` | `ls:if`, `ls:then`, `ls:graph`, `ls:quote` | `@graph` |
| `and`, `args`, `list` | `ls:and`, `ls:args`, `ls:list` | `@list` |
| `call`, `tail`, `arity` | `ls:call`, `ls:tail`, `ls:arity` | |
| `unquote` | `ls:unquote`, with IRI values | |
| `Float`, `String` | `ls:Float`, `ls:String` | |
| `comment` | `rdfs:comment` | |
| `Proof`, `CheckReport` | `ls:Proof`, `ls:CheckReport`, each with the terms of [Section 9](#9-proofs-and-check-reports) in a type-scoped context | |
| `jrl`, `var`, `rdf`, `rdfs`, `xsd` | prefixes | |

A document usually adds terms for its own data, in an array after the
published context:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
    { "ex": "http://example.org/family#",
      "parent": { "@id": "ex:parent", "@type": "@id" } }
  ]
}
```

A term with `"@type": "@id"` reads a string value as an IRI. So in a
pattern, `"parent": "var:y"` holds the variable `var:y`. Under such a term:

- a JSON number or boolean stays a literal;
- a string literal needs a value object, such as `{"@value": "Bob"}`.

### 2.2 Programs and statements

A program is a list of statements. It can contain eight kinds.

- a `Fact` states something outright;
- a `Rule` adds conclusions whenever its premises hold;
- a `RestrictedRule` adds new things only when nothing already known fits;
- a `BackwardRule` answers questions on demand;
- a `Query` asks a question;
- a `Contradiction` names a situation that must never arise;
- a `Tabled` declaration lets recursive questions end;
- a `FactsFrom` statement reads terms from a saved document and states them as facts.

Here is a small program with one rule: whoever has a parent is a child.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
    { "ex": "http://example.org/family#",
      "parent": { "@id": "ex:parent", "@type": "@id" } }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Rule",
      "if": { "@id": "var:x", "parent": "var:y" },
      "then": { "@id": "var:x", "@type": "ex:Child" }
    }
  ]
}
```

Each statement has a type and the fields of that type. `if` and `then` are
graph patterns ([Section 3.1](#31-graph-patterns)). `and` is an ordered
list of goals ([Section 3.4](#34-goals)).

| Type | Fields | Meaning |
| --- | --- | --- |
| `Fact` | `then` | State triples and logical facts |
| `Rule` | `if`, `and`, `then` | Derive the heads forward |
| `RestrictedRule` | `if`, `and`, `then` | Derive the heads forward, unless known values already satisfy them |
| `BackwardRule` | `if`, `and`, `then` | Answer calls to its one head from its premises |
| `Query` | `if`, `and`, `then` | Report each eligible head for each match of the premises |
| `Contradiction` | `if`, `and` | Halt with the LS conclusion `'false'` when the premises succeed |
| `Tabled` | `call`, `arity` | Table backward calls with that name and nonnegative integer arity |
| `FactsFrom` | `document` | Read a saved term document as facts |

The precise rules:

- The default graph of a rule document MUST have exactly one subject with
  `rdf:type ls:Program`.
- That subject MUST have exactly one `ls:statements` value: the head of an
  RDF list. The list gives the order of the statements. An empty list is an
  empty program.
- Each statement has exactly one `rdf:type`, and the fields of its type.
- Every statement other than a `Fact`, `Tabled` declaration or `FactsFrom` MUST have a
  premise: a triple in `if` or a goal in `and`.
- A `BackwardRule` has exactly one head.
- Every cell of an RDF list MUST have exactly one `rdf:first` and exactly
  one `rdf:rest`. The chain MUST end at `rdf:nil` and MUST NOT visit a cell
  twice.

Other properties can annotate a statement, such as `comment`.

A `FactsFrom` statement names a document by IRI. A relative IRI is resolved
against the program’s base. eyemind accepts the Logic Script term documents
and the JSON-LD proofs, check reports and logical conclusions it writes.
The imported terms are stated as facts in order. Each proof record is
wrapped as `proof_record(Record)`, as in [Logic Script Section 3.4](https://eyereasoner.github.io/eyemind/LS-SPEC#34-statements).
Use `--check-proof` to establish whether a proof checks against its source
program.

**Combining programs.** A program can identify itself with an IRI in
`@id`. Each `ls:requires` value on a program MUST be an IRI identifying
exactly one program among the supplied rule documents. The processor
MUST reject a missing or ambiguous requirement. Requirements check
membership only. They neither retrieve documents nor change their order.
Mutual requirements are allowed. All documents share the same relations
and working dataset.

## 3. Patterns

A pattern looks like the data it matches, with variables where any value
may stand.

### 3.1 Graph patterns

You write `if` and `then` exactly as you would write data: as JSON-LD node
objects. Each property of a node is one triple of the pattern.

The value of `if` or `then` is a JSON-LD graph: one node object, or an
array of them. Its triples are the statement's *triple patterns*. They
describe what to match or what to produce. They are not facts of the
document. ([Section 5.1](#51-documents-and-their-datasets) says where the
dataset keeps them.)

JSON-LD keeps its usual meaning inside a pattern:

- `@id` gives the subject;
- `@type` gives an `rdf:type` triple;
- a nested node object gives a triple whose object is that node;
- `@reverse` gives a triple in the other direction;
- `@list` gives the cells of an RDF list;
- literals, language tags and datatypes are written as in data.

A pattern matches the RDF terms of the dataset exactly as the RDF reader
represents them.

Here is the `if` field of a statement:

```json
{
  "if": {
    "@id": "var:x",
    "ancestor": { "@id": "var:y", "parent": "var:z" }
  }
}
```

It holds two triple patterns: `var:x ancestor var:y` and
`var:y parent var:z`. Together, the triples of `if` form a *basic graph
pattern*, as in SPARQL. The order in which you write them does not change
which matches are found. It can change the order in which they are found
([Section 5.1](#51-documents-and-their-datasets)), and a control such as
`once` can see that order. To fix the order of the patterns, write them as
separate graph goals in `and` ([Section 3.4](#34-goals)).

A named graph with an `@id` of its own, outside `if`, `then` and the graph
goals, is not a pattern. JSON-LD would put its triples in a dataset graph
shared by the whole document. It is an error.

### 3.2 Variables and blank nodes

In short: a `var:` name stands for any value and carries that value from
the premises to the conclusions. A blank node is a node without a name. It
means "something": in a premise it matches anything, and in a conclusion
it makes a new node.

**Scope.** Every variable and every blank node has a *scope*: the part of
the document in which its name means one and the same thing. Inside its
scope, every occurrence of the name is the same variable or the same blank
node. Outside its scope, the same name is a different variable or blank
node. Scope settles all the questions of the kind "are these two the
same?", so the rest of this specification describes variables and blank
nodes by their scope.

The scope of a **`var:` variable** is its statement:

| Variable | Scope |
| --- | --- |
| `var:NAME`, and `var:_1`, `var:_2`, ... | The whole statement, including the graph terms, graph goals and call arguments inside it. |
| `var:_` | That one occurrence. Every `var:_` is a new anonymous variable. |

So `var:x` in `if` and `var:x` in `then` are one variable, and `var:x` in
two statements are two unrelated variables.

**Blank nodes and RDF.** A blank node label first has its RDF meaning.
JSON-LD turns each document into an RDF dataset, in which one label is one
blank node throughout that document, in all of its graphs. Two documents
never share a blank node, even under the same label: RDF merges the graphs
of different documents, keeping their blank nodes apart. JRL keeps this
meaning for the blank nodes that are data: those of input data and those of
`Fact` statements.

A rule document also uses blank nodes in patterns, in heads and in graph
terms. JRL reads these as SPARQL reads the blank nodes of a query: not as
nodes of the data, but as names whose scope is one statement, or a part of
one statement.

**The scope of a blank node.** Look at the occurrences of the label within
one statement, and take the first row of this table that applies:

| The occurrences in the statement | Scope | Meaning |
| --- | --- | --- |
| Inside a graph argument of a call ([Section 3.4](#34-goals)) | That graph argument | A variable of that goal only. |
| All inside one graph term ([Section 3.6](#36-graph-terms)) | The innermost graph term that contains all of them | "Something" within the quoted claim only. |
| In a `Fact`, otherwise | The document, as in RDF | A node of the data: one particular thing. |
| In the premises of any other statement | The statement | A variable of the statement, as in a SPARQL basic graph pattern. A node object without `@id` gives one. |
| In the `then` of a forward rule | The statement | A new node, called a *witness*. All heads of one firing share it, and firings that agree on their frontier use the same witness ([Section 5.4](#54-statements-as-sentences)). |

A blank node of input data has that input document as its scope.

Some consequences, for the same label used in two places:

| Where the label is used | Result |
| --- | --- |
| In two `Fact` statements of one document | One node, as in RDF. |
| In a `Fact` and in input data, or in `Fact` statements of two rule documents | Two nodes, as when RDF merges two documents. |
| In a `Fact` and in the premises of a rule | The rule's blank node is a variable. It can match any node, the `Fact`'s node included. |
| In a `Fact` and in the head of a forward rule | The rule's blank node is a witness, a new node, never the `Fact`'s node. |
| In the heads of two forward rules | Two witnesses, one of each rule. |
| In `if` and in a graph goal of `and` of one statement | One variable of the statement. |
| In a graph argument of a call and elsewhere in the statement | The one in the argument is a variable of that goal only. |
| In an outer and an inner graph term of one statement | One blank node, scoped to the outer graph term. |
| Inside a graph term and outside every graph term of one statement | One blank node, with the scope and meaning of the occurrence outside: in a `Fact`, a node of the data. |

Give blank nodes with different roles different labels, and none of these
cases will surprise you.

**Variables.** An IRI `var:NAME` is a logical variable.

- `NAME` MUST match `[A-Za-z][A-Za-z0-9_]*`, be `_`, or be `_` followed by
  digits.
- `var:_1`, `var:_2`, ... are the LS variables `_1`, `_2`, ...: scoped to
  the statement, and anonymous to a negation.
- A variable can stand in any position of a triple pattern. As a predicate
  it is written as a key, such as `"var:p"`; as a class, as
  `"@type": "var:class"`.

**Rules for blank nodes in rules.** For a blank node scoped to a statement:

- It MUST NOT appear both in the premises and in the heads. Use a `var:`
  variable to carry a value from one to the other.
- The `then` of a `Query` or `BackwardRule` MUST NOT contain one.

**Heads.** A head is one conclusion in `then`. There are three kinds. The
first two follow different rules:

- A **triple pattern** in `then` writes RDF.
  - In a forward rule, a variable that the premises do not bind is a fresh
    witness, just like a blank node, except in the predicate position.
  - In a `Query` or `BackwardRule`, every variable of the triple MUST occur
    in the premises.
  - A triple head MUST NOT contain `var:_`.
  - Every variable of the head must have a value before the head is
    produced, and the triple is produced only when its terms are eligible
    ([Section 4.1](#41-rules-and-queries)). This also holds for a variable
    introduced by a call nested inside a disjunction, a negation or a
    collection.
- A **logical head**, a `call` node, follows LS.
  - In a forward rule, a variable that the premises leave free is a witness
    ([LS Section 7.2](https://eyereasoner.github.io/eyemind/LS-SPEC#72-variables-and-witnesses)).
  - A backward rule, a query or a fact can hold variables, and its answers
    can contain variables.

The third kind, an *unquoting head*, states the triples of a graph term
([Section 3.6](#36-graph-terms)).

A variable in a `Fact` stands for any value, as in LS.

### 3.3 Named graphs

A dataset can hold named graphs: separate sets of triples, each under its
own name. A `graph` node reads from or writes to one of them, as SPARQL's
`GRAPH` does.

Within a pattern, a node object with `graph` puts its triples in a dataset
graph. The node's `@id` names that graph, with an IRI or a variable.
`graph` has the `@graph` container, so its value is again a graph pattern.

This `if` field matches a triple in any named graph:

```json
{
  "if": {
    "@id": "var:g",
    "graph": { "@id": "var:s", "ex:name": { "@id": "var:n" } }
  }
}
```

- Triples outside a `graph` node belong to the default graph.
- In a premise, a graph variable or blank node takes only the name of a
  named graph, as in SPARQL's `GRAPH`.
- An anonymous graph name `var:_` selects one named graph for all the
  triples of that pattern. A separate occurrence can select another graph.
- In a head, the graph name places the triple in that graph.
- `graph` nodes MUST NOT nest.

A named graph is part of the data: its triples hold. A graph term
([Section 3.6](#36-graph-terms)) is something else: a value that only
describes triples.

### 3.4 Goals

`and` lists further conditions, checked in the order written: more
patterns, calls such as arithmetic, or a test that something is absent.

The goals of `and` run after the triples of `if` have matched. A goal is
one of these:

- A graph object, `{"@graph": ...}`, matches its triples at that point.
- A call, `{"call": NAME, "args": [...]}`, calls an LS predicate or control
  ([Section 4.2](#42-controls-and-primitives)).
- A `list` term is a conjunction of its items.

A goal that cannot run yet **waits**, and runs as soon as a later goal binds
what it needs ([LS-SPEC Section 8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search)):

- arithmetic or a comparison with an unbound input;
- `not` of a goal with an unbound variable;
- an RDF function ([Section 4.3](#43-rdf-functions)) whose inputs, every argument but the result,
  no goal before it binds.

For example, `rdf_add` can come before the triple that binds the number it
adds. A goal that still waits when every other goal has run raises its error.
A triple pattern, a graph goal or another call counts as binding its
variables, and the variables of a `BackwardRule`'s head count as bound by
its caller.

A graph object can also be an argument of a call. It is then a goal that
holds when its pattern matches. Its blank nodes are scoped to it
([Section 3.2](#32-variables-and-blank-nodes)), so they are variables of
that goal only, while its `var:` variables are those of the statement. For
example, `not` of a graph succeeds when the pattern has no match:

```json
{ "call": "not", "args": [{ "@graph": { "product": "var:p" } }] }
```

In `findall`, every match of a graph argument counts, including matches
that give the same template through different blank nodes.

A call MUST NOT appear in `if`. In `then`, and in a `Fact`, a node object
with `call` is a logical head, not a triple pattern.

### 3.5 Logical terms

Besides RDF, a program can use the terms of Logic Script: names, numbers,
lists and compound terms such as `pair(1, 2)`. A `call` node writes a
compound term or a goal, and a `list` node writes a list.

**`call` nodes.** A node with `call` stands for an LS call or compound
term.

- `call` is one `xsd:string` literal: the name of the predicate or functor.
- The optional `args` is one RDF list of terms, in argument order.
- With no `args`, or an empty list, the node is the atom of that name.

Expressions such as `add` use the same form as calls such as `is`. The form
builds a term by its name, even a name that is a reserved word in
JavaScript.

**`list` nodes.** A node with `list` stands for an LS list. Its value is
one RDF list of items, possibly empty. An optional `tail` gives the tail of
a nonempty list. A node MUST NOT have both `call` and `list`, and MUST NOT
refer to itself through its terms.

**Values in logical terms.** Inside a call or list:

| Written | Means |
| --- | --- |
| an `xsd:string` | an LS atom |
| an IRI | an RDF IRI term |
| a `var:` IRI | a variable, written `{"@id": "var:x"}` since a plain string is an atom |
| a canonical `xsd:integer` | an exact LS integer |
| any other RDF literal | that RDF literal, such as a boolean, a language-tagged string or a decimal |
| a value with `@type` `Float` | an LS binary64 number; its decimal or exponent form MUST give a finite value |
| a value with `@type` `String` | an RDF `xsd:string` literal |

`Float` and `String` are only markers for logical terms. Patterns use RDF
constants with their real datatypes.

A JSON number is a binary64 value, so an integer beyond 2^53 may already be
rounded when JSON is parsed, before JSON-LD makes it an `xsd:integer`. A
program MUST NOT contain a JSON number that is an integer of magnitude at
least 2^53 and below 10^21; it writes such an integer as a value,
`{"@value": "9007199254740993", "@type": "xsd:integer"}`, which keeps every
digit. An implementation rejects the program otherwise.

**Reserved names.**

- In calls: the name `.`, the relations `result_rdf/4` and `ls_result/1`,
  and names beginning with `jrl_`, except for the two source relations
  below when used as goals.
- In calls, when the program calls an RDF function: names beginning with
  `srl_`.
- In patterns: properties in the `ls:` namespace other than those of
  [Section 2.1](#21-the-context).
- The RDF functions of [Section 4.3](#43-rdf-functions) are provided by the
  compiler. They cannot be heads or table declarations.

**Source relations.** Two read-only goals inspect the supplied JRL
documents. They MUST NOT be defined in heads or table declarations.

- `ls_statement(Program, Index, Statement, Type)` holds for each entry
  in the program's statements list. The index is a one-based integer.
  The program and statement are their RDF nodes, including document-scoped
  blank nodes when unnamed. Type is the statement's type IRI.
- `ls_source(Program, S, P, O, G)` holds for each quad in the program's
  JSON-LD dataset, including annotations, list cells and pattern graphs.
  The default graph is the LS atom `default_graph`. A `var:` IRI in a
  source quad is an IRI value. Join the object of `ls:if` or `ls:then`
  to the graph argument of a second call to inspect its pattern.

Both relations enumerate documents in input order. Within a document,
the first uses list order and the second uses the canonical quad order
of [Section 5.1](#51-documents-and-their-datasets). Neither includes
companion RDF data, compiled helper clauses or conclusions. Source quads
do not assert triples in the working dataset. A program IRI identifies a
document in this run and carries no guarantee of authenticity.

**The quad relation.** A call to `rdf/4`, with subject, predicate, object
and graph, is the relation that triple patterns compile to. You can use it
to reach quads that a JSON-LD graph cannot write, such as a literal with a
variable datatype, or an RDF triple term.

- As a goal, it matches a quad with any terms.
- As a head or fact, it states the quad as written, as LS does, without the
  checks of a triple pattern. The quad may be generalized RDF, such as one
  with a literal subject. Later rules can match it, but an RDF format cannot
  write it. In a program with such a head, every triple-pattern head checks
  all its terms.
- `Tabled` may name `rdf` with arity four, to table the matching of quads.

### 3.6 Graph terms

A graph term is a small graph used as a value. It lets a program say
something *about* statements without stating them: that Bob says someone
likes pizza, that a document claims a fact, that a policy permits an
action. The statements inside a graph term are quoted, not asserted. When
you say "Bob says the moon is made of cheese", you do not claim that the
moon is made of cheese.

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

**Writing a graph term.** A node object with a `quote` field is a graph
term.

- `quote` has the `@graph` container, so its value is a JSON-LD graph. With
  an array, the triples of all its items together are the graph term's
  triples.
- Its triples are written like any graph pattern's, with `@id`, `@type`,
  `@reverse`, `@list` and nested node objects.
- A graph term can be the object of a triple. It can be the subject of a
  triple when its node has other properties besides `quote`. It can also be
  an argument of a logical head or fact ([Section 3.5](#35-logical-terms)).
  A graph term in no such position is an error.
- A node with `quote` MUST NOT also have `call` or `list`.
- A graph term MUST NOT contain `graph`, `call` or `list` nodes.
- A graph term can contain further graph terms, to any depth.

**Blank nodes in a graph term.** A blank node scoped to a graph term
([Section 3.2](#32-variables-and-blank-nodes)) is part of that term. It
means "something" within the quoted claim only. It is not a variable of the
statement, it is not a witness, and it never makes a new node in the data.
We call these the graph term's *own* blank nodes.

**Variables in a graph term.** A `var:` variable inside a graph term is
scoped to the statement, like every `var:` variable: it is the same
variable as the same name outside the graph term.

- A `Fact` can state a graph term for every value of its variables.
- In a rule or query head, each variable inside a graph term MUST occur in
  the premises. The head builds the graph term once those variables have
  values without variables in them. Its own blank nodes stay scoped to
  it.

**Matching graph terms.** A graph term is compared as a whole, up to the
names of its own blank nodes
([Section 5.2](#52-terms-and-interpretations)). A graph term in a premise
matches a graph term that has the same triples:

- in any order;
- with its own blank nodes renamed one to one;
- with no more and no fewer triples.

A statement's variables inside the pattern take only closed values. They
never take a blank node scoped to the matched graph term.

In a premise, a graph term MUST appear in a triple pattern, not as an
argument of a goal. A graph term written with `quote` has the same
identity everywhere: in a join on a variable, when unquoted, and in a
pattern that matches it. A program that builds the underlying LS `graph/1` term itself
can put it in that same form with `rdf_canonical_graph/2`.

**Unquoting** makes a quoted claim hold. A node object whose only field is
`unquote` is an *unquoting head*. Its value is a graph term, or a `var:`
variable that the premises bind to one. The rule then states that graph
term's triples: in the default graph, or, inside a `graph` node, in that
node's graph. This rule makes everything Bob says hold:

```json
{
  "@type": "Rule",
  "if": { "@id": "ex:bob", "ex:says": { "@id": "var:claim" } },
  "then": { "unquote": "var:claim" }
}
```

- Each blank node scoped to the unquoted graph term becomes a blank node
  of the data. There is one for each graph term and blank node, shared
  by all the triples of that graph term. So "someone likes pizza" gives a
  new someone who likes pizza.
- Graph terms inside the unquoted triples stay graph terms.
- An unquoted triple is stated only when it is eligible
  ([Section 4.1](#41-rules-and-queries)). A value that is not a graph term
  states nothing.
- Only the `then` of a forward rule can unquote.
- An unquoting node MUST have no other field and MUST NOT be the object of
  a triple. Its variable MUST occur in the premises.

**What a graph term is not.**

- It is not a named graph ([Section 3.3](#33-named-graphs)). A named graph
  is part of the dataset, and its triples hold. A graph term is a value, and
  its triples do not hold.
- It is not an RDF triple term. A graph term holds a whole graph, its
  blank nodes can be scoped to it, and it stands for itself, so two IRIs that name
  the same thing still make different graph terms
  ([Section 5.7](#57-relation-to-other-languages)).

In ordinary `.jsonld` input, a `quote` node is just data: a blank node with
a `ls:quote` triple, not a graph term.

## 4. Evaluation

This section says how a run proceeds: what is derived, in what order, and
which values a rule can produce.

### 4.1 Rules and queries

A run starts from the supplied data and the program's `Fact` statements.

- A rule matches its premises with one set of variable bindings: first the
  triples of `if`, then the goals of `and`, in order.
- Forward rules add facts in the forward rounds of LS, stratum by stratum.
- Backward rules answer when they are called.
- A tabled predicate follows the LS rules for recursion and tables.

**Eligible triples.** A triple head produces a triple only when its terms
can form one:

| Position | Eligible terms |
| --- | --- |
| subject | an IRI, a blank node or a graph term |
| predicate | an IRI |
| object | an RDF term or a graph term |
| graph | the default graph, an IRI or a blank node |

A head that is a call to `rdf/4` is not checked
([Section 3.5](#35-logical-terms)).

- A rule without witnesses considers each head separately, for each match.
- A rule with witnesses produces its heads together, only when all of them
  are eligible.
- Witnesses that have been derived can take part in later matches.

**Queries.** A query runs once the rules its goals need are available. It
returns all its eligible heads, for all matches. These triples and terms
are answers only: rules and other queries see the facts and the rule
conclusions, never the answers of a query.

### 4.2 Controls and primitives

Any ordinary LS goal can be written with the term forms of
[Section 3.5](#35-logical-terms).

| Control | What it does |
| --- | --- |
| `or` | Takes two goals; each can itself be a `list` of goals or a graph object. |
| `not` | Succeeds when its goal fails. The goal must be ground, apart from anonymous variables and the blank nodes of a graph argument. |
| `once` | Takes the first answer in search order and stops searching that goal. |
| `findall`, `findall_sorted` | Collect the instances of a template from a goal into a list, keeping repeats. |

Primitive calls, such as `is`, `gt`, `identical` and `regex_match`, keep
the argument and binding requirements they have in LS.
[LS controls and primitives](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)

### 4.3 RDF functions

The RDF functions compute with the values of RDF literals. They add
decimals exactly, compare numbers of different types, and count or sum what
a collection found.

They use the same LS implementations as SPARQL RL for their operations on
RDF terms. Decimal addition, subtraction and multiplication are exact.
Division follows the SPARQL arithmetic rules. An operand can be an RDF term
matched by a pattern, or a typed value written in the argument list.

| Function | Arguments | Result |
| --- | --- | --- |
| `rdf_add`, `rdf_sub`, `rdf_mul`, `rdf_div` | Left, right, result | Numeric value as an RDF term |
| `rdf_equal` | Left, right, truth | Atom `'true'` or `'false'` for comparable RDF values |
| `rdf_order` | Left, right, order | Atom `'<'`, `'='` or `'>'` for ordered RDF values |
| `rdf_count`, `rdf_count_distinct` | List, result | Number of items or of distinct terms |
| `rdf_sum` | List, result | Numeric sum, with integer zero for an empty list |
| `rdf_min`, `rdf_max` | List, result | Least or greatest item in RDF result order, with no answer for an empty list |

The collection goal decides which values count. When you collect over a
graph argument whose record is a blank node, each record gives one value,
so equal values from different records all count. To count distinct terms,
use an explicit aggregate such as `rdf_count_distinct`.

## 5. Semantics

[Section 4](#4-evaluation) says how a program runs. This section says what
it means. In plain words:

- a document stands for the RDF it expands to;
- positive facts and rules describe the smallest world that makes them all
  true;
- a premise that something is absent means absent from that world, not
  false in the real world;
- a graph term is a quoted graph: it describes statements without making
  them, and two graph terms are the same when they have the same triples, up
  to the names of their own blank nodes.

Formally, JSON-LD gives the document's RDF dataset, and the dataset gives a
program of statements. JRL follows
[LS Section 7](https://eyereasoner.github.io/eyemind/LS-SPEC#7-semantics),
over a Herbrand base of quads and logical atoms. For programs with
operational controls, or goals that depend on what is bound, the compiled LS
program of [Section 6](#6-compilation-and-proofs) decides the search and the
results. Graph terms follow the Notation3 semantics of graph terms, as
defined by the Notation3 Semantics of the W3C Notation 3 Community Group
and by Arndt and Champin's "Notation3: Graph Terms for RDF".
[RDF 1.2 Semantics](https://www.w3.org/TR/rdf12-semantics/) ·
[SPARQL 1.2 Query Language](https://www.w3.org/TR/sparql12-query/) ·
[Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics.html) ·
[Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

### 5.1 Documents and their datasets

Two documents that differ only in layout, in their prefix names, or in the
labels of their blank nodes, are the same program.

The meaning of a rule document depends only on the RDF dataset that JSON-LD
gives it. These do not change it:

- the contexts;
- compact or expanded form;
- the order of keys, and of array items outside a `@list`;
- blank node labels.

So documents with isomorphic datasets describe the same program. An RDF
list keeps the order of statements, goals, arguments and list items.

**Search order.** A graph has no order, but a search needs one, and `once`
and `findall` can observe it. An implementation therefore uses this order:

- the quads of a graph in the order of
  [RDFC-1.0 canonical N-Quads](https://www.w3.org/TR/rdf-canon/), with
  SHA-256 and canonical blank node identifiers;
- the graphs a pattern refers to, in the order of the quads that refer to
  them;
- the heads of a statement whose `then` holds only calls, in the code point
  order of their canonical texts (LS-SPEC Section 9), since the graphs of
  `then` and their calls have no order of their own;
- the merged quads of the companion data in that same order, before the
  rule files, which compile in input order.

The LS search order then decides what `once` takes and the order of the
items of `findall`.

**Where patterns live.** `if`, `then` and `graph` have the `@graph`
container, and a graph goal is a graph object. So JSON-LD puts their
triples in named graphs whose names are blank nodes, apart from the default
graph. An array value gives one such graph per item. The triples of all
the graphs of one field together form its pattern.

**Abstract syntax.** The dataset gives the program's abstract syntax. A
program is the sequence of its statements. A statement other than `Tabled`
is a tuple `⟨kind, P, G, H⟩`:

- `P` is the **premise pattern**: the set of quad patterns of the anonymous
  graphs of `if`. A triple there is in the default graph, and a triple of a
  `graph` node is in the graph that node names
  ([Section 3.3](#33-named-graphs)). `P` is a set: it has no order and no
  repeats.
- `G` is the sequence of goals of `and`.
- `H` is the set of heads of `then`: quad patterns and logical heads.

A `Fact` has only `H`, and a `Contradiction` has no `H`. The variables of a
statement are its `var:` variables, and the blank nodes scoped to the
statement or to a graph argument in it
([Section 3.2](#32-variables-and-blank-nodes)). A blank node of `P`, or of
a graph goal, is a variable whose name does not matter, as in a
SPARQL basic graph pattern. A blank node of `H` is a witness
([Section 5.4](#54-statements-as-sentences)).

A quad pattern's subject or object can be a **graph term pattern**
`⟨F, E⟩`. `F` is the set of its triples, whose terms can again be graph
term patterns, and `E` is the set of the blank nodes scoped to it
([Section 3.2](#32-variables-and-blank-nodes)). This is the graph `(U, E, F)` of the
Notation3 abstract syntax with `U` empty. A JRL graph term has no universal
variables of its own: a `var:` variable in it is scoped to the statement,
as a `?x` variable belongs to the outermost graph in Notation3 (Arndt and
Champin, Definition 4.4 and Section 4.2).

### 5.2 Terms and interpretations

Values are compared as written, not by what they mean. `"01"` and `"1"` are
two different integer terms here, and two graph terms are the same only
when they have the same triples.

**Terms.** The terms of JRL are:

- the RDF terms of the inputs and the heads;
- the ground LS terms of
  [LS Section 2](https://eyereasoner.github.io/eyemind/LS-SPEC#2-terms) that
  logical terms build;
- closed graph terms.

Each RDF term has one representation
([Section 6](#6-compilation-and-proofs)). Two RDF terms are the same term
exactly when they are equal as RDF terms. Matching compares terms, not
values. `"01"^^xsd:integer` and `"1"^^xsd:integer` are different terms, and
so are `"1.0"^^xsd:decimal` and `1`; a pattern holding one does not match
the other. This is SPARQL's matching under simple entailment. The value of
a literal only matters to an RDF function
([Section 4.3](#43-rdf-functions)) or an LS primitive.

**Graph terms.** A closed graph term `⟨F, E⟩` stands for itself, up to
isomorphism. Two closed graph terms `⟨F₁, E₁⟩` and `⟨F₂, E₂⟩` are
**isomorphic** when some one-to-one mapping `M` from `E₁` onto `E₂` turns
`F₁` into `F₂`. `M` applies in the same way to nested graph terms, and maps
every other term to itself. It keeps each blank node with its own graph
term: a blank node of an outer term maps to one of the outer term, and one
of an inner term to one of the inner term.

- Isomorphic graph terms are the same term.
- Graph terms that are not isomorphic are different terms.

This is the meaning Notation3 gives graph terms. An interpretation maps
each ground graph term to an isomorphic copy of itself, the same copy for
isomorphic graph terms, so "two non-isomorphic graph terms cannot have the
same meaning" (Notation3 Semantics, Base Semantics; see also Arndt and
Champin, Definitions 4.11 and 5.1).

Graph terms are **opaque**: what a graph term stands for is fixed by its
triples, not by what the resources in them stand for. Even if the data says
that two IRIs name the same thing, a graph term holding one is not the
graph term holding the other. Arndt and Champin explain why Notation3
chooses opaque graph terms over transparent ones (Section 3). The
Notation3 Semantics gets opacity by mapping a graph term to a copy of
itself, rather than interpreting its triples one by one. JRL has no
equality reasoning of its own, so this matters for programs that add it
with rules.

**Interpretations.** The **Herbrand base** holds:

- the ground quad atoms `rdf(S, P, O, G)`, where `G` is the atom
  `'default_graph'` or a graph name, and `S` and `O` can be closed graph
  terms;
- the ground logical atoms of the program's predicates.

An **interpretation** is a set of such atoms. A quad atom need not be an
RDF quad: `rdf/4` heads can state generalized RDF
([Section 3.5](#35-logical-terms)). The triples inside a graph term are not
atoms of the base. A quad holding a graph term asserts that quad, never the
triples it quotes.

**Input data.** An input dataset is read as the set of its quad atoms.

- A blank node of the data is scoped to its input document
  ([Section 3.2](#32-variables-and-blank-nodes)). Blank nodes of two
  documents are never the same node, even under the same label: the inputs are merged, not
  unioned, as RDF Semantics merges graphs.
- A blank node of the data is a constant of the reasoning. It matches only
  itself, and a variable can bind to it. This is the Skolemized reading of
  RDF Semantics: a graph, and the same graph with its blank nodes replaced
  by fresh constants, entail the same graphs without those constants.
- A named graph of the dataset is a separate set of quads that patterns
  reach by its name. JRL gives it no further meaning: no quad of one graph
  follows from those of another, and the default graph is not their union.

### 5.3 Solutions

A solution gives the variables values that make the premises hold. The
account below describes solutions without variables in them. LS goal
search can also return solutions with unbound variables, and can tell
apart different derivations of the same bindings.

A **substitution** maps variables to ground terms. A substitution `σ` is a
**solution** of a premise pattern `P` in an interpretation `I` when
`σ(t)` is in `I` for every quad pattern `t` of `P`. Here:

- a graph variable or blank node must take the name of a named graph, never
  `'default_graph'`;
- a graph term pattern `⟨F, E⟩` in `t` stands for a closed graph term
  isomorphic to `⟨σ(F), E⟩`.

Because `P` is a set, its solutions do not depend on the order of its
patterns, just as for a SPARQL basic graph pattern.

A substitution gives a statement's variables closed values only. So inside
a graph term pattern, a `var:` variable never takes a blank node scoped to
the matched graph term, nor a term holding such a blank node
outside a graph term of its own. Notation3 reads variables the same way: an
assignment maps them to ground terms (Arndt and Champin, Definition 5.3).
The pattern's own blank nodes match the matched term's own blank nodes one
to one, as the isomorphism of
[Section 5.2](#52-terms-and-interpretations) requires.

The goals of `G` then extend each solution, in their order:

- a graph goal extends `σ` to the solutions of its pattern in `I`;
- a call extends `σ` as
  [LS Section 7](https://eyereasoner.github.io/eyemind/LS-SPEC#7-semantics)
  gives the meaning of that goal;
- `not` of a goal keeps `σ` when no extension of `σ` solves the goal in `I`,
  and fails otherwise;
- `findall` and `findall_sorted` bind their result to the list of the
  template's instances under the solutions of their goal, and the RDF
  functions bind their result to a value computed from their arguments.

`sol(P, G, I)` is the set of substitutions that result, restricted to the
statement's variables. When a program runs, the order of `G` can affect
the answers. For example, a primitive may need an earlier goal to supply
its inputs, and `once` can pick an answer before a later goal rejects it
([LS Section 7.5](https://eyereasoner.github.io/eyemind/LS-SPEC#75-sets-and-operational-behavior)).

Negation is **negation as failure**, relative to the program: `not` of a
pattern holds when the model contains no match, not when the world is
known to lack one. It applies to the pattern it names only, as SPARQL's
`NOT EXISTS` does, and as Notation3's `log:notIncludes` does to a formula.

### 5.4 Statements as sentences

Each statement says something that is true or false in a world. A fact says
that something holds. A rule says that whenever its premises hold, its
conclusions hold too.

*This subsection is formal.* A program without operational controls reads
as first-order sentences with Skolem functions. In each sentence:

- `x̄` are the variables that `P` and `G` bind;
- `B(x̄)` holds when the restriction of a substitution to `x̄` is in
  `sol(P, G, I)`;
- `ȳ` are the variables of a logical head that the premises leave free,
  which LS reads universally
  ([LS Section 7.2](https://eyereasoner.github.io/eyemind/LS-SPEC#72-variables-and-witnesses)).

| Statement | Sentence |
| --- | --- |
| `Fact` with heads `H` | `∀ȳ H(ȳ)`, where `ȳ` are its variables |
| `Rule` | `∀x̄ (B(x̄) ∧ ok(H, x̄) → ∃w̄ H(x̄, w̄))` |
| `RestrictedRule` | the sentence of a `Rule`, with lean witnesses ([Section 5.5](#55-models)) |
| `BackwardRule` | `∀x̄ ∀ȳ (B(x̄) ∧ ok(H, x̄) → H(x̄, ȳ))` |
| `Query` | no sentence; it defines answers ([Section 5.6](#56-answers-and-conclusions)) |
| `Contradiction` | `∀x̄ ¬B(x̄)` |
| `Tabled` | no sentence; it only affects termination ([LS Section 7.6](https://eyereasoner.github.io/eyemind/LS-SPEC#76-termination-and-proof-claims)) |

The blank nodes of a `Fact` are constants, so a fact states ground quads.
As in RDF, the same label in two `Fact` statements of one document is the
same constant ([Section 3.2](#32-variables-and-blank-nodes)).
The blank nodes scoped to a graph term are not quantified in these
sentences: they are part of the term, which is a closed value.

**Witnesses.** `w̄` are a forward rule's **witnesses**: the blank nodes of
its heads, and the head variables that `P` and `G` leave unbound. The
sentence is read Skolemized. Each witness `w` is the term `f_w(ā)`, where
`f_w` is a function of the rule and the witness, and `ā` are the values the
solution gives the heads' other variables, called the **frontier**. As a
result:

- two solutions with the same frontier share their witnesses;
- all heads of one firing share them too;
- a rule makes one witness per frontier, however many solutions reach it,
  unlike a blank node of a SPARQL `CONSTRUCT` template, which makes one per
  solution.

A witness is an ordinary term in later matches, and is written as a blank
node ([Section 8](#8-conclusions)).

**Eligibility.** `ok(H, x̄)` holds when every triple-pattern head of `H` is
eligible under `x̄` ([Section 4.1](#41-rules-and-queries)). A rule without
witnesses states one sentence per head, each with the `ok` of its own head.
A rule with witnesses states one sentence for all its heads together. An
ineligible instance is left out, as SPARQL leaves an ill-formed triple out
of a `CONSTRUCT` result. For heads that are calls to `rdf/4`, and for
logical heads, `ok` is true.

**Unquoting.** An unquoting head `{"unquote": g}` states the sentence
`∀x̄ (B(x̄) → F′)`. Here `σ(g)` is the graph term `⟨F, E⟩`, and `F′` is `F`
with each blank node `e` of `E` replaced by the term `f_e(⟨F, E⟩)`. This is
a Skolem function, as for witnesses, but of the graph term rather than of a
rule's frontier, so unquoting the same graph term twice makes the same
nodes. It is the unquoting of the Notation3 Semantics, where a rule
`{ :simon :says ?x } => ?x` states the formula that `?x` is bound to.

Without negation and other controls, a `BackwardRule` and the same rule
written as a single-head `Rule` without witnesses state the same
implication. Their direction only decides how search uses it.

These sentences give a rule the meaning Notation3 gives `log:implies`
between graph terms: whenever the premises hold, the conclusions hold
(Arndt and Champin, Definition 5.29). A JRL rule is a statement of the
program, not a triple of the data, so its premises and conclusions are
patterns, not graph terms that the data could also mention.

### 5.5 Models

A program's *model* is the world its facts and rules describe: the set of
everything that holds. Let the **base program** be the input quads, the
`Fact` statements and the rules. The model `M` is a set of atoms:

- **Without negation**, in the positive fragment of LS Section 7.3, `M` is
  the **least Herbrand model**: the smallest interpretation that contains
  the input quads and the facts and satisfies every rule sentence. You can
  compute it by starting from the quads and facts and adding each eligible
  head of each rule whose premises hold, until nothing changes
  ([LS Section 7.3](https://eyereasoner.github.io/eyemind/LS-SPEC#73-positive-least-model)).
  This fragment is monotonic: more input quads never remove a conclusion.
- **With negation**, the rules are ranked by their dependencies, which
  compare the compiled goals with the compiled heads
  ([LS Section 6.1](https://eyereasoner.github.io/eyemind/LS-SPEC#61-dependencies-and-stratification)).
  A triple pattern depends only on heads it can match, so patterns with
  different constant properties or classes are different relations. `M` is
  then built rank by rank: each rank's least model over the model of the
  ranks below, with every negation decided by those lower ranks. When the
  negations lie on a dependency cycle, `M` is the one stable model of
  [LS Section 7.4](https://eyereasoner.github.io/eyemind/LS-SPEC#74-negation-and-collection)
  if the program is chain-stratified; otherwise the program is an error.
- **With a `RestrictedRule`**, a witness is made only when no known values
  satisfy the rule's heads, as in the restricted chase. `M` is then the
  lean result of LS Section 7.4, which the order of rule applications can
  decide.

Collections wait for what they depend on, and collect LS search solutions,
including repeated derivations. `once`, rule inspection and tests of current
bindings also depend on LS goal search. Their results follow
[LS Sections 7.4–8](https://eyereasoner.github.io/eyemind/LS-SPEC#74-negation-and-collection).
For example, adding a new candidate can change the answer that `once`
picks.

Negation makes a program nonmonotonic: an added input quad can remove a
conclusion that relied on its absence. RDF and its entailment regimes are
monotonic and assume an open world. JRL instead reasons about the quads its
model holds, just as SPARQL queries the dataset it is given.

`M` can be infinite, for example when witnesses or arithmetic keep making
new terms. Evaluation then does not end within its bounds
([LS Section 8.3](https://eyereasoner.github.io/eyemind/LS-SPEC#83-resource-bounds)).
When a `Contradiction`'s premises succeed, the run halts with the
conclusion `'false'`, as LS specifies.

**Example.** Take the data `ex:alice ex:parent ex:bob` and
`ex:bob ex:parent ex:carol`, and the rules `parent(x, y) → ancestor(x, y)`
and `ancestor(x, y) ∧ parent(y, z) → ancestor(x, z)`. The model holds the
two input quads and three `ancestor` quads. That does not depend on the
order of the rules, of the patterns within `if`, or of the input triples.

**Example with a graph term.** Graph terms add values to the model, never
triples. Given `ex:bob ex:says ⟨{_:s ex:likes ex:pizza}⟩`, the model holds
that one quad, and no quad says that anyone likes pizza. A rule can still
make the quoted claim hold by unquoting it
([Section 3.6](#36-graph-terms)). The model then holds a quad saying that
some new node likes pizza.

### 5.6 Answers and conclusions

A query's answers are reported, but not added to the model. A program
without queries reports what its rules added.

**Answers.** A `Query` with premises `P`, goals `G` and heads `H` has the
answers `{ σ(h) | σ ∈ sol(P, G, M), h ∈ H, σ(h) eligible }`.

- Its triple heads make no witnesses, so a triple answer has no variables.
- A logical answer can hold variables, when LS search returns a solution
  with variables in it.
- Answers are not in `M`: rules and other queries never see them.
- The answers of all queries together form one set.

**Conclusions.** The conclusions of a program
([Section 8](#8-conclusions)) are:

- the answers of its queries, when it has a query;
- otherwise, the atoms that forward rules add to `M`. That excludes the
  input quads and facts, and what only backward rules reach.

Both are sets. Written as RDF, the witnesses become blank nodes, and two
results are the same when their datasets are isomorphic: blank node labels
and the order in which the quads are written carry no meaning. Isomorphic
graph terms written with `quote` have one canonical form and count as one
value.

### 5.7 Relation to other languages

This section is informative.

| Notion | JRL | LS | Notation3 | SPARQL and SPARQL RL |
| --- | --- | --- | --- | --- |
| Universal variable | `var:x` | `X` | `?x` | `?x` |
| Variable of a premise only | blank node | a body-only variable | blank node | blank node of a pattern |
| Existential conclusion | blank node, or unbound variable, of a head | witness `skolem/3` | blank node of a consequent | blank node of a template |
| Named graph | `graph` node | fourth argument of `rdf/4` | no counterpart | `GRAPH` |
| Graph term | `quote` node | `graph([rdf(S, P, O), ...])` | formula `{ ... }` | no counterpart |
| Unquoting | `unquote` head | a rule over the triples of `graph(Ts)` | `{ ... } => ?x` | no counterpart |
| Negation | `not` of a pattern | `not` | `log:notIncludes` | `NOT EXISTS` |
| Constraint | `Contradiction` | `contradiction` | rule with conclusion `false` | |

**Notation3.** A JRL graph term is a Notation3 formula written in JSON-LD.
It has the meaning the Notation3 Semantics gives formulas: closed, opaque,
and compared up to isomorphism. Three differences remain:

- A JRL graph term has no universal variables of its own.
- Matching compares graph terms as wholes, while Notation3's
  `log:includes` asks whether one formula includes another.
- In Notation3 text, a blank node label is scoped to the innermost formula
  it is written in, so `_:x :knows :p . :p :says { _:x a :Genius }` has two
  blank nodes (Arndt and Champin, Section 4.4). In JRL the scope is the
  innermost graph term that holds *all* occurrences of the label
  ([Section 3.2](#32-variables-and-blank-nodes)), so the same label there is
  one blank node of the outer graph term; the inner one needs a label of its
  own.

**Named graphs and triple terms.** A JRL named graph is a graph of the
dataset, which patterns query by name, as in SPARQL. Arndt and Champin note
that "for named graphs, there is so far no agreement about their
semantics"; their graph terms are values, not graphs of a dataset. An RDF
triple term is different again:

| | RDF triple term | JRL graph term |
| --- | --- | --- |
| Holds | a single triple | a whole graph |
| Position | object only | any |
| Blank nodes | shared with the rest of the graph | its own |
| Meaning | transparent | opaque |

As Arndt and Champin put it, "A singleton N3 graph term is not the same as
a triple term in RDF 1.2" (Section 7).

**SPARQL RL.** A JRL witness depends on the rule's frontier, so a closure is
the same set however often a rule matched. SPARQL RL states rules as a
template over a `WHERE` pattern, as a JRL `Rule` does over `if` and `and`,
and both rank negation after what it depends on.

## 6. Compilation and Proofs

eyemind turns a JRL program into a Logic Script program, and uses LS
evaluation and proof checking. This section says how, for implementers.

**Data.** RDF input quads become `rdf(S, P, O, G)` facts:

- IRIs become `iri(Iri)`;
- input blank nodes become `bnode(Scope, Label)`;
- the default graph becomes the atom `'default_graph'`;
- canonical `xsd:integer` values become LS integers;
- other typed and language-tagged literals become `literal/2`.

**Order.** Rule files compile in input order, after the companion facts.
The statement list gives the order of the clauses, `and` the order of the
goals, and [Section 5.1](#51-documents-and-their-datasets) the order within
unordered graph fields.

**Statements.**

- A triple pattern compiles to an `rdf/4` goal or head.
- `var:x` becomes the LS variable `V_x`.
- A blank node becomes a variable numbered within its statement, by kind:
  `B_1`, `B_2`, ... in a premise, and `W_1`, `W_2`, ... as a witness.
- For each source relation called in the program, the compiler adds its
  ground facts from all rule documents after their clauses, in document
  order, statements before source quads within each document.
- A `Rule` gives an `implies` clause per head, or one clause with several
  heads if it makes witnesses. A `RestrictedRule` gives `restricted` in the
  same way.
- A `BackwardRule` gives `implied_by`.
- A `Query` gives an `implied_by` clause per head, for `result_rdf/4` or
  `ls_result/1`. Final `query` statements report the answers from those
  predicates.
- A graph argument of a call compiles to a backward predicate
  `ls_patternN` over its variables, so a collection rests on that call's
  table.
- Generated clauses check groundness. They also check the RDF position of a
  head variable that no premise triple binds in a position of the same
  kind.
- The compiler adds supporting clauses for the RDF functions the program
  uses.

**Graph terms.** A graph value compiles to the LS term
`graph([rdf(S, P, O), ...])`, in the canonical form of
`rdf_canonical_graph/2`
([LS Section 4.3](https://eyereasoner.github.io/eyemind/LS-SPEC#43-primitives)).

- Graph terms without variables are put in canonical form at compilation.
- A head with variables puts the graph term in canonical form with their
  values before producing it.
- A fact with variables that builds a graph term uses a backward clause, to
  apply the caller's bindings.
- In a premise, the graph term in the triple pattern becomes a variable
  `G_1`, `G_2`, ..., followed by the goal
  `ls_quoted(G, Pattern, Locals)`. `Pattern` holds the pattern's own blank
  nodes as the variables `Q_1`, `Q_2`, ... listed in `Locals`, and wraps the
  statement's variables as captures. The goal holds when `G` and `Pattern`
  have the same triples as sets at every level of nesting, the variables of
  `Locals` take distinct `qbnode` constants, and captures take closed
  values. A captured nested graph takes its standalone canonical form. The
  compiler adds the clauses of `ls_quoted` when the program uses it.
- An unquoting head compiles to a clause of its own,
  `implies([Premises, ls_unquoted(G, U_s, U_p, U_o)], [rdf(U_s, U_p, U_o, Graph)])`.
  `ls_unquoted` gives each eligible triple of the graph term `G`, with each
  of its own blank nodes `qbnode(L)` as `bnode('<JSON-LD Rules unquoted>', D)`,
  where `D` is the lowercase hexadecimal SHA-256 digest of the canonical
  text of `f(G, L)`.

The [JSON-LD Rules conformance suite](https://github.com/eyereasoner/eyemind/tree/main/jrl-conformance)
tests these rules as black-box cases.

**Proofs.** Proofs cite clauses of the compiled LS program. The LS checker
verifies them against that program, including the queries and the rule
firings needed for the reported claims. The limits of the LS proof format
apply. For example, a run can derive a witness with a guarded
`RestrictedRule`; a proof request fails if it needs to certify that firing.
`--program` prints the compiled LS source, and `--check-proof` checks a
proof against the original inputs or the compiled LS source.
[LS proof documents and checking](https://eyereasoner.github.io/eyemind/LS-SPEC#10-proof-documents)

A proof can also be written as a JRL proof document, and a check report as
a JRL check report ([Section 9](#9-proofs-and-check-reports)).

## 7. Exporting a Program as JSON-LD Rules

Every LS statement form has a JRL counterpart. The exporter works on
compiled LS clauses, so it also exports programs written in the other input
languages.

| LS statement | JRL statement |
| --- | --- |
| `fact(T)` | `Fact` with `then` `T` |
| `implies(Body, Heads)` | `Rule` with `and` `Body` and `then` `Heads` |
| `restricted(Body, Heads)` | `RestrictedRule` |
| `implied_by(Head, Body)` | `BackwardRule` |
| `query(G1, ..., Gn)` | `Query` with `and` the goals and `then` the reported term: `G1`, or the conjunction `and(and(G1, G2), ...)` |
| `contradiction(Goals)` | `Contradiction` |
| `tabled(Name, Arity)` | `Tabled` |

An LS term becomes the term form of [Section 3.5](#35-logical-terms):

| LS term | JRL term |
| --- | --- |
| a variable | a `var:` IRI |
| an atom | a string |
| an integer | a number or an `xsd:integer` value |
| a float | a `Float` value |
| a list | a `list` node |
| an IRI term `iri(I)` | an `@id` |
| any other compound | a `call` node |

A compiler's own relations, such as `result_rdf/4`, are renamed, and a
compiled query of `result_rdf/4` becomes a `Query` with an `rdf/4` head.

`eyemind --program --to jrl` writes the supported clauses one statement per
line. Each fact has its own statement, in source order.

- Ground facts that a JSON-LD graph can write exactly become graph
  patterns.
- Other quads, and rule heads that are quads, become calls to `rdf/4`.
- Graph terms are written as `call` nodes of their LS terms.

The output stands for the compiled clauses, so its result format and proof
clause numbers can differ from those of the source input.

The command reports an error for an LS compound name reserved for JRL RDF
functions, such as a user-defined `rdf_add/3`, and for re-exporting an LS
program with a JRL logical-result query. Streamed RDF Messages and SPARQL
Update requests are outside the exporter.

## 8. Conclusions

A run reports its conclusions as RDF, by default as JSON-LD, or as Logic
Script terms.

- With a query, the result is exactly the query's answers: its triples and
  logical answers.
- Without a query, the result is the facts that rules added.

Both are sets: the order in which RDF is written does not change a
conclusion.

- eyemind writes expanded JSON-LD by default.
- A logical answer in an RDF format is a blank node of type `ls:Answer`,
  with one `ls:term` value: the canonical LS data term, as a string.
- A graph term in an RDF format is written as a rule document writes it: a
  blank node whose `ls:quote` is a named graph holding the graph term's
  triples, with the graph term's own blank nodes as blank nodes of that
  graph.
- `--to eyemind` writes the LS conclusions directly.
- `--all` adds the given facts when writing RDF.

An RDF format's own limits still apply, for example to triple terms in
JSON-LD.

## 9. Proofs and Check Reports

A JRL proof is the LS proof of a run written as a JSON-LD document. It
holds the statements of the LS proof document in the same order, so it
establishes exactly what that proof establishes:
[LS Section 10](https://eyereasoner.github.io/eyemind/LS-SPEC#10-proof-documents) defines a proof document and
[LS Section 11](https://eyereasoner.github.io/eyemind/LS-SPEC#11-proof-checking) how it is checked. A check report
can be written as a JSON-LD document too.

### 9.1 Proof documents

A proof document is a JSON object with exactly three fields: `@context`,
the URL of the published context; `@type`, the string `Proof`; and
`statements`, an array of the statements of the LS proof document in their
order. Each statement is a JSON object with `@type` and exactly the fields
of its type:

| `@type` | LS statement | Fields |
| --- | --- | --- |
| `Claim` | a claim `T` | `term`: `T` |
| `Step` | `step(Goal, By, Bindings, Uses)` | `fact`: `Goal`; `by`: `By`; `bindings`: an array with an object `{"variable": N, "value": V}` for each pair `N: V` of `Bindings`, in order; `uses`: an array of the goals of `Uses` |
| `Listing` | `derived(Pattern, Facts)` | `pattern`: `Pattern`; `facts`: an array of the facts of `Facts` |
| `CallTable` | `called(Goal, Answers)` | `goal`: `Goal`; `answers`: an array of the answers of `Answers` |
| `Statement` | any other `step/4`, `derived/2` or `called/2` statement, such as a step whose bindings are no object | `term`: the whole statement |

A variable name `N` is a JSON string. Every term is a JSON string: its
canonical text ([LS Section 9](https://eyereasoner.github.io/eyemind/LS-SPEC#9-document-syntax-and-canonical-text)),
with the variable names the LS document gives it. As in the LS document, a
variable name is local to its statement, so one name in two fields of a
statement is one variable. The proof of the Socrates program of LS Appendix B is:

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Proof",
  "statements": [
    { "@type": "Claim", "term": "type('socrates', 'mortal')" },
    { "@type": "Claim", "term": "type('socrates', 'human')" },
    { "@type": "Step", "fact": "type('socrates', 'mortal')", "by": "clause(3)",
      "bindings": [{ "variable": "S", "value": "'socrates'" }, { "variable": "A", "value": "'human'" },
                   { "variable": "B", "value": "'mortal'" }],
      "uses": ["type('socrates', 'human')", "subclass_of('human', 'mortal')"] },
    { "@type": "Step", "fact": "type('socrates', 'human')", "by": "clause(1)", "bindings": [], "uses": [] },
    { "@type": "Listing", "pattern": "type(A, B)", "facts": ["type('socrates', 'mortal')"] },
    { "@type": "CallTable", "goal": "type(A, B)", "answers": ["type('socrates', 'mortal')", "type('socrates', 'human')"] }
  ]
}
```

The published context gives the names of this section only within a node
of type `Proof` or `CheckReport`, in type-scoped contexts that propagate to
the nodes inside it, so they never constrain a program's own context. As
RDF, a proof is a `ls:Proof` node whose `ls:statements` list holds typed
nodes, and every term is a string literal.

A processor writes the JRL proof of an LS proof document by this table, so
that reading it back ([Section 9.2](#92-reading-a-proof)) gives the same
statements. The comments of the LS document are not kept.

### 9.2 Reading a proof

A processor reads a proof document as the LS proof document whose
statements are, in order:

- for a `Claim` or a `Statement`, its term;
- for a `Step`, `step(F, B, {N1: V1, ...}, [U1, ...])`, where a name that
  is not a plain name is written quoted;
- for a `Listing`, `derived(P, [F1, ...])`;
- for a `CallTable`, `called(G, [A1, ...])`.

It MUST read each term string on its own, as one term of the document
syntax of [LS Section 9.1](https://eyereasoner.github.io/eyemind/LS-SPEC#91-accepted-document-syntax), and write it
again in canonical text before it puts the statement together, so that no
string can change the shape of a statement. A string that is not exactly
one term is an error. It then checks that LS document against the program,
as LS Section 11 requires.

A proof document that is not JSON, has a field, a type or a context other
than those of [Section 9.1](#91-proof-documents), or holds a term that
cannot be read, fails its check: the report has a failure that says what
is wrong, and no claim is certified.

### 9.3 Check reports

A check report is a JSON object with `@context`, the URL of the published
context; `@type`, the string `CheckReport`; `outcome`, `earl:passed` when
the check succeeds and `earl:failed` otherwise; and the fields of the LS
check report in JSON: `valid`, `claims`, `steps`, `answers`, `halted`, and
`failures`, an array of objects with a `detail` and, when a term is
concerned, its `subject`
([LS Section 12](https://eyereasoner.github.io/eyemind/LS-SPEC#12-check-reports)). The outcome is a term of the
W3C Evaluation and Report Language, so a report states its result as
other test reports do.

## Appendix A. Examples

The Socrates rule joins a person's `@type` with an `rdfs:subClassOf` link,
and derives that Socrates is mortal:

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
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
its shape. Bob says that someone likes both pizza and pasta. The rule's
blank node matches Bob's, whatever its label, so Bob is a gourmet. A
pattern with `var:who` in its place would not match, because a variable
never takes a blank node of the graph term it matches.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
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
kinds of rule pattern of this specification. Five of them can be compared
directly with the examples they port.
[Examples](https://eyereasoner.github.io/eyemind/examples/)

| JRL | Original | Comparison |
| --- | --- | --- |
| [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3) | Three ancestry triples |
| [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) | Input and inferred RDF with `--all` |
| [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl) | Input and inferred RDF up to blank node labels with `--all` |
| [Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) | The same seven conclusions, a graph term among them |
| [Train network from Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/train-network) | [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/train-network-en-le) | Same reachable and unreachable cities |

## Appendix B. Design notes

This appendix is informative.

**Patterns are graphs.** Gregg Kellogg, an editor of JSON-LD, observed that
anonymous JSON-LD named graphs "are already very much like formulae" in
Notation3. He sketched rules as a graph of premises beside a graph of
conclusions, written with `@container: @graph`
([public-n3-dev, March 2019](https://lists.w3.org/Archives/Public/public-n3-dev/2019Mar/0002.html);
[September 2020](https://lists.w3.org/Archives/Public/public-n3-dev/2020Sep/0001.html)).
JRL follows that design. A pattern reuses the data's own context, nesting,
`@type`, `@reverse` and `@list`, and so reads like the data it matches.

**Variables are IRIs.** Those sketches wrote variables as `?x`. A standard
JSON-LD processor resolves `"?x"` against the document base, and drops it
as a key, so the variable would be lost. A `var:` compact IRI survives
every JSON-LD algorithm in every position, keys and `@type` included. Blank
nodes keep their RDF meaning: "something" in a premise, a new node in a
head.

**Order where it matters.** A graph is a set, which suits a basic graph
pattern. Negation, collection, arithmetic and recursion need an order, so
they live in the `and` list, beside graph goals that join at a chosen
point.

**Rules are a program, not a graph of `log:implies`.** A `Program` lists its
statements, so a document that holds both rules and data keeps them apart.
Ordinary `.jsonld` input stays data even when it mentions this vocabulary,
and a rule document is never mistaken for facts.

**Graph terms are quoted.** A graph term needs a syntax of its own, since a
`graph` node already names a graph of the dataset, whose triples hold. The
`quote` container reuses the same JSON-LD graph syntax for a value that only
describes triples. Its meaning is Notation3's, as Arndt and Champin give it:

- closed, so that a premise can be shown to hold;
- opaque, so that what someone said does not change when two names turn out
  to mean one thing;
- compared up to isomorphism, so that the labels of blank nodes never
  matter.

**Export uses logical terms.** Each LS statement form has a JRL
counterpart, and a call to `rdf/4` reaches the quads a JSON-LD graph cannot
write. [Section 7](#7-exporting-a-program-as-json-ld-rules) describes the
exporter.

**The extension.** `.jrl` states a document's role, as `.rq` does for a
SPARQL query and `.srl` for SPARQL RL. The content stays plain JSON-LD:
editors can treat `.jrl` as JSON, and any JSON-LD processor can expand it.

## Appendix C. Glossary

This appendix is informative.

| Term | Meaning |
| --- | --- |
| Blank node | A node without a name. In data it is some particular thing; in a premise it matches anything; in a forward rule's conclusion it makes a new node ([Section 3.2](#32-variables-and-blank-nodes)). |
| Closed | A graph term is closed when every blank node in it is scoped to it or to a graph term inside it, so it has no loose ends ([Section 3.6](#36-graph-terms)). |
| Conclusion | What a run reports: the answers of its queries, or else the facts its rules added ([Section 8](#8-conclusions)). |
| Dataset | The default graph and any named graphs of the data, as RDF defines it. |
| Eligible | A triple head is eligible when its terms can form a triple: for example, its predicate is an IRI ([Section 4.1](#41-rules-and-queries)). |
| Fact | A statement that something holds, with no conditions ([Section 2.2](#22-programs-and-statements)). |
| Forward rule | A `Rule` or `RestrictedRule`: it adds its conclusions whenever its premises hold. A backward rule only answers when asked. |
| Frontier | The values a rule's match gives the variables of its heads; firings with the same frontier share their witnesses ([Section 5.4](#54-statements-as-sentences)). |
| Graph term | A graph used as a value, written with `quote`. Its triples are quoted, not asserted ([Section 3.6](#36-graph-terms)). |
| Ground | Without variables. |
| Head | One conclusion in `then`: a triple pattern, a logical head or an unquoting head ([Section 3.2](#32-variables-and-blank-nodes)). |
| IRI | A global name for a thing, such as `http://example.org/bob`, often abbreviated as `ex:bob`. |
| Isomorphic | Two graph terms are isomorphic when renaming the blank nodes of one, one to one, turns it into the other ([Section 5.2](#52-terms-and-interpretations)). |
| Literal | A value such as a string, a number or a date. |
| Logic Script (LS) | The rule language that eyemind compiles JRL to, and whose proofs it checks. |
| Model | The smallest world in which the program's facts and rules hold ([Section 5.5](#55-models)). |
| Named graph | A graph of the dataset under its own name; its triples hold ([Section 3.3](#33-named-graphs)). |
| Pattern | Triples with variables, which match data ([Section 3.1](#31-graph-patterns)). |
| Premise | A condition of a rule: the triples of `if` and the goals of `and`. |
| Quad | A triple together with the graph it is in. |
| Scope | The part of a document in which the name of a variable or blank node means one and the same thing: a document, as in RDF, for the blank nodes of data and of `Fact` statements; otherwise a statement, a graph term or a graph argument of a call ([Section 3.2](#32-variables-and-blank-nodes)). |
| Solution | Values for a rule's variables that make all its premises hold ([Section 5.3](#53-solutions)). |
| Statement | One item of a program: a fact, rule, query, constraint or table declaration ([Section 2.2](#22-programs-and-statements)). |
| Triple | One statement of data: a subject, a predicate and an object, such as `ex:bob ex:likes ex:pizza`. |
| Unquoting | Making the triples of a graph term hold, with `unquote` ([Section 3.6](#36-graph-terms)). |
| Variable | A `var:` name in a statement, standing for any value ([Section 3.2](#32-variables-and-blank-nodes)). |
| Witness | The new node a forward rule makes for a blank node or an unbound variable of its conclusion ([Section 5.4](#54-statements-as-sentences)). |
