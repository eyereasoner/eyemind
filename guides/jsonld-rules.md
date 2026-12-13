# Writing JSON-LD Rules

*Updated 13 December 2026*

For a first look at JSON-LD and a rule with one condition, start with
[Getting started with JSON-LD and JSON-LD Rules](https://eyereasoner.github.io/eyemind/guides/jsonld-intro).

Socrates is human, and humans are mortal. Two JSON-LD facts and a rule are
enough for eyemind to derive that Socrates is mortal. The rule is written
like the data: its premises and its conclusion are JSON-LD node objects,
with variables where the data has names.
[Socrates in the playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-jrl)

![Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.](../assets/guides/jsonld-rules/01-socrates.svg)

<p aria-hidden="true"><em>Quill sets out two RDF facts. Mind joins them on Human and concludes that Socrates is Mortal.</em></p>

## The facts and the rule

Save these facts as `socrates.jsonld`. The first gives Socrates a type.
The second says that `Human` is a subclass of `Mortal`.

```json
{
  "@context": {
    "ex": "http://example.org/socrates#",
    "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
    "subClassOf": { "@id": "rdfs:subClassOf", "@type": "@id" }
  },
  "@graph": [
    { "@id": "ex:Socrates", "@type": "ex:Human" },
    { "@id": "ex:Human", "subClassOf": "ex:Mortal" }
  ]
}
```

Save this rule as `socrates.jrl`. The first context gives the rule
vocabulary: `Program`, `Rule`, `if`, `then` and the `var:` prefix. eyemind
has it built in, so the rule also runs offline. The second context is the
data's own definition of `subClassOf`.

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

The `if` graph binds `var:class` to `Human` and then finds `Mortal` through
the same binding. The `then` graph uses `var:person` and `var:super` to
state the new type. Both were bound in `if`.

```sh
eyemind socrates.jrl socrates.jsonld
```

```json
[
  {
    "@id": "http://example.org/socrates#Socrates",
    "@type": [
      "http://example.org/socrates#Mortal"
    ]
  }
]
```

Add `--all` to write the given facts alongside the conclusion. You can
replace `socrates.jsonld` with equivalent Turtle data and run the same rule.
[Socrates example and saved artifacts](https://eyereasoner.github.io/eyemind/examples/deck/socrates-jrl)

## Write patterns as you write data

`if` and `then` take JSON-LD graphs, so everything JSON-LD offers for data
works in a pattern. A nested node object joins two triples on a shared
node. This rule extends an ancestor link by one more parent link:

```json
{
  "@type": "Rule",
  "if": { "@id": "var:x", "ancestor": { "@id": "var:y", "parent": "var:z" } },
  "then": { "@id": "var:x", "ancestor": "var:z" }
}
```

Given Alice → Bob and Bob → Carol, a first rule makes every parent an
ancestor, and this one infers Alice → Carol. The family example declares
`parent` and `ancestor` with `"@type": "@id"`, as its data does. A string
such as `"var:z"` is then an IRI, and so a variable.
[Family ancestry in the playground](https://eyereasoner.github.io/eyemind/playground/#example=family-jrl)

![Mind follows the parent links from Alice through Bob to Carol. Checker traces the inferred ancestor link back to both parent facts.](../assets/guides/jsonld-rules/02-ancestry.svg)

<p aria-hidden="true"><em>Mind follows the parent links from Alice through Bob to Carol. Checker traces the inferred ancestor link back to both parent facts.</em></p>

A query projects what it finds without adding it to the facts. This
statement asks for Alice's descendants:

```json
{
  "@type": "Query",
  "if": { "@id": "ex:alice", "ancestor": "var:y" },
  "then": { "@id": "ex:alice", "descendant": "var:y" }
}
```

The projected `ex:descendant` triples go to the output dataset. The rules
continue to work with parent and ancestor triples. Remove the query to see
all three inferred `ex:ancestor` triples.
[Family rules and their answers](https://eyereasoner.github.io/eyemind/examples/deck/family-jrl)

More of JSON-LD carries over. `@reverse` matches a triple in the other
direction: `{"@id": "var:child", "@reverse": {"parent": "var:p"}}` finds a
parent of `var:child`. `@list` matches the cells of an RDF list. A value
object such as `{"@value": "chat", "@language": "fr"}` matches the French
literal `"chat"@fr`. A variable can even stand in a key, as in
`"var:p": "var:o"`.

## New nodes and named graphs

A node object without `@id` in a forward rule's `then` is a new blank node
for each firing. The orders example gives every order its own invoice:

```json
{
  "@type": "Rule",
  "if": { "@id": "var:order", "customer": "var:customer", "amount": "var:amount" },
  "then": {
    "@id": "var:order",
    "invoice": { "billedTo": "var:customer", "total": "var:amount" }
  }
}
```

Two orders by Alice for 25 get two invoices because the orders have
different identifiers. Each order gets one witness even if several
premise matches reach it. In `if`, a node object without `@id` is a local
variable, as in SPARQL. [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-jrl)

`graph` places a pattern in a named graph. Its `@id` names the graph, with
an IRI or a variable. This excerpt shows the `if` field of a statement.

```json
{
  "if": {
    "@id": "var:g",
    "graph": { "@id": "var:s", "ex:name": { "@id": "var:n" } }
  }
}
```

As with SPARQL's `GRAPH`, a variable here matches only named graphs.
Use `var:g` again in `then` to write into the matched graph, and
`--to trig` to see the graph names.

When the graph name itself does not matter, use `var:_`. For example,
this pattern requires one source to report both the name and the role.
A name in one graph and a role in another do not suffice.

```json
{
  "if": {
    "@id": "var:_",
    "graph": {
      "@id": "var:s",
      "ex:name": { "@id": "var:n" },
      "ex:role": { "@id": "ex:Editor" }
    }
  }
}
```

[Named graphs](https://eyereasoner.github.io/eyemind/JRL-SPEC#33-named-graphs)

## What someone said: graph terms

A named graph is part of the data: its triples hold. To record what a
source says without saying it yourself, put the triples in a graph term,
a node with `quote`. This fact states one triple, that the tabloid says
something; it does not state that anyone leaked a memo:

```json
{ "@id": "ex:tabloid", "says": { "quote": { "@id": "_:someone", "leaked": "ex:memo" } } }
```

A graph term in a rule's `if` matches a graph term with the same triples,
in any order, its own blank nodes renamed one to one. So `_:leaker` in a
rule matches the tabloid's `_:someone`, while `var:who` does not: a
variable never takes a blank node that belongs to the claim. Equivalent
claims also join through an ordinary shared variable. A claim with
more triples than the pattern does not match it either. To make a claim
hold, unquote it: `"then": {"unquote": "var:claim"}` states the triples of
the graph term `var:claim` is bound to, each of its own blank nodes a new
node. Graph terms are opaque: an `owl:sameAs`
between two names does not change what a claim says. Their meaning is the
one Notation3 gives its graph terms.
[Reported claims](https://eyereasoner.github.io/eyemind/examples/deck/reported-claims-jrl) ·
[Graph terms, ported from Notation3](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-jrl) ·
[Graph terms](https://eyereasoner.github.io/eyemind/JRL-SPEC#36-graph-terms) ·
[What graph terms mean](https://eyereasoner.github.io/eyemind/JRL-SPEC#52-terms-and-interpretations)

## Share a policy and explain a decision

[Trusted reopening reports](https://eyereasoner.github.io/eyemind/examples/deck/trusted-reports-jrl)
uses two programs. A bulletin quotes two reports. A reusable policy
accepts a report only if its issuer matches the rule's own annotation.

```sh
node bin/eyemind.js --explain examples/trusted-reports-jrl.jrl examples/data/trusted-reports-jrl.jrl
```

The bulletin declares `"jrl:requires": { "@id": "ex:policy" }`. Pass
exactly one program with that IRI alongside it. eyemind checks the local
inputs without fetching the IRI. The programs share predicates, so a
policy can serve several bulletins. Supply only rule files you trust.

The policy contains these goals in its `and` list.

```json
[
  { "call": "jrl_statement", "args": [
    { "@id": "ex:policy" }, { "@id": "var:index" }, { "@id": "ex:reopening" }, { "@id": "jrl:Rule" }
  ] },
  { "call": "jrl_source", "args": [
    { "@id": "ex:policy" }, { "@id": "ex:reopening" }, { "@id": "ex:accepts" }, { "@id": "var:issuer" }, "default_graph"
  ] }
]
```

The first locates the rule in its program. The second matches the issuer
against the rule's annotation. A triple in a companion RDF file cannot
add to that annotation. The report's attribution still needs independent
verification. A checked proof establishes the decision given those inputs.

The explanation starts with North Station and its supporting notice.
Follow the indentation to the query, rule, quoted claim and issuer.
Numbers in brackets let later answers refer back to a shared premise.
The trace gives one justification where the proof supplies it. Controls
and library calls can appear as Logic Script terms. Use `--proof` for the
complete certificate. Changing `ex:accepts` to `ex:traveller` in the
policy changes the answer to South Station.

## Goals in order

A graph is a set: eyemind decides in which order it matches the triples of
`if`. Negation, collection, arithmetic and recursion need an order, so they
go in the `and` list, which runs after `if` in the order written. A call
names a predicate and gives an ordered `args` list. Strings in `args` are
logical atoms, so a variable there is written `{"@id": "var:city"}`.

```json
{
  "call": "not",
  "args": [
    { "call": "reaches", "args": ["Amsterdam", { "@id": "var:city" }] }
  ]
}
```

The train program binds `var:city` to a known city before using this call.
A goal written before the goal that binds what it needs waits for it:
arithmetic, a comparison, `not`, or an RDF function such as `rdf_add`, which
runs as soon as a later goal binds its inputs
([JRL-SPEC §3.4](https://eyereasoner.github.io/eyemind/JRL-SPEC#34-goals)).
It declares `reaches` as `Tabled`, so a recursive call can reuse answers
while following cycles. Queries with call heads return `jrl:Answer` nodes
whose `jrl:term` values carry the canonical Logic Script terms. A single
program can return both kinds of result. `--to eyemind` displays the
underlying logical conclusions.
[Train network from Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/train-network-jrl)

A graph object can be a goal too. In `and`, `{"@graph": ...}` matches its
triples at that point. Passed to `not`, it succeeds when the pattern has no
match. Passed to `findall`, it collects one entry per match. The inventory
example sums the quantity of every stock record, even when two records hold
the same quantity:

```json
{ "call": "findall_sorted", "args": [
  { "@id": "var:amount" },
  { "@graph": { "product": "var:product", "quantity": "var:amount" } },
  { "@id": "var:amounts" }
] }
```

The stock record has no `@id`, so each record is its own match. `rdf_sum`
then adds the list exactly, and `rdf_count_distinct` counts distinct
values. Use `is` with expressions such as `add` for Logic Script
arithmetic, or `rdf_add` with RDF numeric values.
[Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-jrl) ·
[Controls and RDF functions](https://eyereasoner.github.io/eyemind/JRL-SPEC#42-controls-and-primitives)

A collection over facts that rules derive, rather than the data's own,
needs `findall_sorted` for a checked proof: its order then rests on the
values alone, not on the order in which the rules derived them.
[Counting the people under each manager](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-jrl)

## Patterns and the examples that show them

Most JSON-LD Rules examples port an example of another input language,
most with their facts in a JSON-LD data file; a bill of materials, a
provenance chain, a league table and course prerequisites are new.

| Pattern | Example |
| --- | --- |
| Joins written as nested node objects | [Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates-jrl), [Ancestry in JSON-LD](https://eyereasoner.github.io/eyemind/examples/deck/family-jrl) |
| Variable predicates and schema rules | [Schema inference](https://eyereasoner.github.io/eyemind/examples/deck/schema-inference-jrl), [OWL 2 RL family rules](https://eyereasoner.github.io/eyemind/examples/deck/family-owl-jrl), [SKOS thesaurus rules](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-jrl) |
| Paths with `@reverse` and blank-node steps | [Property paths](https://eyereasoner.github.io/eyemind/examples/deck/property-paths-jrl) |
| RDF lists with `@list` | [A good cobbler](https://eyereasoner.github.io/eyemind/examples/deck/good-cobbler-jrl), [A balance from an event log](https://eyereasoner.github.io/eyemind/examples/deck/state-transitions-jrl), [Three out of five](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-jrl), [Four colours for the EU map](https://eyereasoner.github.io/eyemind/examples/deck/four-color-jrl) |
| Graph terms | [Reported claims](https://eyereasoner.github.io/eyemind/examples/deck/reported-claims-jrl), [Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-jrl) |
| Named graphs | [Ancestry inside a named graph](https://eyereasoner.github.io/eyemind/examples/deck/named-graph-jrl), [Eulerian circuits in named graphs](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-jrl), [Unknown facts](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-jrl) |
| Backward and tabled recursion | [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-jrl), [Train network](https://eyereasoner.github.io/eyemind/examples/deck/train-network-jrl), [Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-jrl), [A release's critical path](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-jrl), [Euclid's algorithm](https://eyereasoner.github.io/eyemind/examples/deck/euclid-jrl), [Collatz sequences](https://eyereasoner.github.io/eyemind/examples/deck/collatz-jrl), [Tower of Hanoi](https://eyereasoner.github.io/eyemind/examples/deck/hanoi-jrl), [The monkey and bananas](https://eyereasoner.github.io/eyemind/examples/deck/monkey-bananas-jrl), [A provenance chain](https://eyereasoner.github.io/eyemind/examples/deck/provenance-chain-jrl), [A bicycle's bill of materials](https://eyereasoner.github.io/eyemind/examples/deck/bill-of-materials-jrl) |
| Negation, defaults and chain stratification | [Negation and collection](https://eyereasoner.github.io/eyemind/examples/deck/graphs-jrl), [The Nixon diamond](https://eyereasoner.github.io/eyemind/examples/deck/nixon-diamond-jrl), [Incomplete inspection records](https://eyereasoner.github.io/eyemind/examples/deck/complete-inspections-jrl), [Chain-stratified examiners](https://eyereasoner.github.io/eyemind/examples/deck/chain-stratification-jrl), [Course prerequisites](https://eyereasoner.github.io/eyemind/examples/deck/course-prerequisites-jrl), [Access control policy](https://eyereasoner.github.io/eyemind/examples/deck/access-control-policy-jrl), [Deontic logic](https://eyereasoner.github.io/eyemind/examples/deck/deontic-logic-jrl), [Wolf, goat and cabbage](https://eyereasoner.github.io/eyemind/examples/deck/wolf-goat-cabbage-jrl) |
| Aggregates and minimality | [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-jrl), [People under each manager](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-jrl), [The cheapest route](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-jrl), [Adding invoice lines](https://eyereasoner.github.io/eyemind/examples/deck/invoice-totals-jrl), [A round-robin league table](https://eyereasoner.github.io/eyemind/examples/deck/tournament-standings-jrl), [Who killed Aunt Agatha](https://eyereasoner.github.io/eyemind/examples/deck/aunt-agatha-jrl) |
| Filters, alternatives and optional parts | [Staffing a Rust project](https://eyereasoner.github.io/eyemind/examples/deck/staffing-jrl) |
| New nodes and minted IRIs | [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-jrl), [Existential rules](https://eyereasoner.github.io/eyemind/examples/deck/existential-rules-jrl), [A voucher of one's own](https://eyereasoner.github.io/eyemind/examples/deck/customer-vouchers-jrl), [Minted record IRIs](https://eyereasoner.github.io/eyemind/examples/deck/witnesses-jrl), [Supplied and minted fathers](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-jrl) |
| Numbers and strings | [Exact decimals and doubles](https://eyereasoner.github.io/eyemind/examples/deck/exact-decimals-jrl), [A name directory](https://eyereasoner.github.io/eyemind/examples/deck/strings-jrl), [The sieve of Eratosthenes](https://eyereasoner.github.io/eyemind/examples/deck/sieve-jrl), [Library loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-jrl) |
| Constraints and validation | [An integrity constraint](https://eyereasoner.github.io/eyemind/examples/deck/integrity-jrl), [Validating with SHACL shapes](https://eyereasoner.github.io/eyemind/examples/deck/people-validation-jrl) |
| Rules that make rules | [A rule that makes a rule](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule-jrl) |

## Compare the same program in two formats

These ports use the same facts and questions as the examples they link to.
The RDF comparisons treat the results as datasets, and the train comparison
compares the two sets of city answers.

| JRL | Original | What to compare |
| --- | --- | --- |
| [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-jrl) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3) | Ann is an ancestor of Bob, Cat and Dan. |
| [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-jrl) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) | The same counts, totals, minima and maxima. |
| [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-jrl) | [SPARQL RL](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl) | Two separate invoice nodes, each for Alice and 25. |
| [Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-jrl) | [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) | Seven conclusions, among them that Bob is wise and that Tom said the graph term that he is wise. |
| [Train network from Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/train-network-jrl) | [Logical English](https://eyereasoner.github.io/eyemind/examples/deck/train-network-en-le) | Four reachable cities, including Amsterdam by a round trip, and London unreachable. |

For the invoice comparison, run the JRL translation with `--all` to
include the input orders, as the SRL inference graph does.

```sh
eyemind --all --to turtle examples/orders-jrl.jrl examples/data/orders-jrl.jsonld
eyemind examples/orders-srl.srl
```

Blank node labels and triple order can differ between the outputs. Follow
each order's invoice link to compare its customer and total.

## Export a program as JSON-LD Rules

`--program --to jrl` exports supported compiled Logic Script clauses as
a `.jrl` document, one statement per line. A user-defined LS relation
with a JRL RDF function name, such as `rdf_add/3`, makes export fail.

![Notation3, SPARQL, Prolog and Logical English programs flow into one JSON-LD Rules document, whose if, and and then make an RDF dataset. Quill says every language exports to it, and Mind says its rules are RDF data too.](../assets/guides/jsonld-rules/03-export.svg)

<p aria-hidden="true"><em>Notation3, SPARQL, Prolog and Logical English programs flow into one JSON-LD Rules document, whose if, and and then make an RDF dataset. Quill says every language exports to it, and Mind says its rules are RDF data too.</em></p>

```sh
eyemind --program --to jrl examples/socrates.js > socrates-ls.jrl
eyemind --to eyemind socrates-ls.jrl
```

Here is the generated program with each statement spread over several lines.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
  "@type": "Program",
  "statements": [
    {
      "@type": "Fact",
      "then": { "call": "type", "args": ["socrates", "human"] }
    },
    {
      "@type": "Fact",
      "then": { "call": "subclass_of", "args": ["human", "mortal"] }
    },
    {
      "@type": "Rule",
      "and": [
        { "call": "type", "args": [{ "@id": "var:S" }, { "@id": "var:A" }] },
        { "call": "subclass_of", "args": [{ "@id": "var:A" }, { "@id": "var:B" }] }
      ],
      "then": [
        { "call": "type", "args": [{ "@id": "var:S" }, { "@id": "var:B" }] }
      ]
    },
    {
      "@type": "Query",
      "and": [
        { "call": "type", "args": [{ "@id": "var:X" }, { "@id": "var:Y" }] }
      ],
      "then": { "call": "type", "args": [{ "@id": "var:X" }, { "@id": "var:Y" }] }
    }
  ]
}
```

The `.jrl` program answers what `socrates.js` answers, inside `jrl_result`
because a JRL query reports them. Export also accepts compiled clauses
from other input formats. A logical head follows the
Logic Script rules: a forward rule's variable that the premises leave free
is a witness, and a `RestrictedRule` adds no witness where known values
already satisfy its heads. A call to `rdf/4` states or matches a quad with
any terms, including triple terms that JSON-LD cannot write.
[Exporting a program as JSON-LD Rules](https://eyereasoner.github.io/eyemind/JRL-SPEC#7-exporting-a-program-as-json-ld-rules)

## Check the result

`--program` shows the Logic Script eyemind compiled. Use the same rule and
data files when checking a saved proof.

```sh
eyemind --program socrates.jrl socrates.jsonld
eyemind --proof socrates.jrl socrates.jsonld > proof.js
eyemind --check-proof proof.js socrates.jrl socrates.jsonld
```

This example's report ends with `verdict('checked')`. The checker verifies the
subclass rule firing from the two facts in the data and confirms the
reported conclusion. In the playground, use **Checked answers**
to run both steps together. Proof requests fail when the LS proof format
cannot establish the result, for example when it needs to certify a
guarded restricted firing. [Proofs you can check](proofs.md)
