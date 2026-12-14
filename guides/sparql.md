# SPARQL queries, Update and RL

*Updated 14 December 2026*

![Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.](../assets/guides/sparql/01-select.svg)

<p aria-hidden="true"><em>Quill holds a SELECT query card asking who knows Rust. Mind hands back a table with two rows, ada on the platform team and linus on the tools team, and says: two rows, with a checked proof.</em></p>

SPARQL is the query language of RDF. eyemind compiles a SPARQL 1.2 query to
Logic Script over the dataset of its RDF inputs, so its answer comes with a
proof that Checker verifies like any other. It also applies SPARQL Update
requests and runs SPARQL 1.2 RL rule sets.

## Historical background

SPARQL 1.0 became a W3C Recommendation on 15 January 2008, and SPARQL 1.1
followed in March 2013. SPARQL 1.2 was
released in April 2026, together with RDF 1.2.
[SPARQL, Wikipedia](https://en.wikipedia.org/wiki/SPARQL) ·
[Resource Description Framework, Wikipedia](https://en.wikipedia.org/wiki/Resource_Description_Framework)

## Queries

A `.rq` file is a [SPARQL 1.2](https://www.w3.org/TR/sparql12-query/) query
over the dataset of the RDF data given with it: the default graph, and the
named graphs of TriG or N-Quads inputs. The staffing example asks who knows
Rust at level 2 or above, with their manager where one is recorded, leaves
out those on leave and picks a team by level:

```text
PREFIX : <https://example.org/staff#>
SELECT ?person ?level ?manager ?team WHERE {
  ?person :knows :rust ; :level ?level .
  FILTER(?level >= 2)
  OPTIONAL { ?person :reportsTo ?manager }
  MINUS { ?person :onLeave true }
  BIND(IF(?level >= 3, :platform, :tools) AS ?team)
}
```

```sh
eyemind query.rq data.ttl                                # SPARQL JSON results
eyemind --to tsv query.rq data.trig                      # TSV results over a dataset
eyemind -c query.rq data.ttl                             # the answer, with a checked proof
eyemind --owl2rl query.rq ontology.ttl data.ttl          # the query on the OWL 2 RL entailments
```

SELECT and ASK write SPARQL JSON by default and accept `--to sparql-xml`.
SELECT also accepts `--to csv` and `--to tsv`. CONSTRUCT and DESCRIBE write
Turtle by default and accept other RDF formats. SELECT rows are one
`findall_sorted` over the pattern, so SPARQL's duplicate solutions stay;
DISTINCT removes them and REDUCED keeps them. An unbound variable holds
`'undef'`. OPTIONAL, UNION, MINUS, GRAPH, VALUES, BIND, FILTER with EXISTS
and NOT EXISTS, subqueries, triple terms and SELECT expressions follow the
SPARQL algebra; a nested group is evaluated on its own and joined, and a
FILTER applies to its whole group. Property paths take sequences, inverses,
alternatives, negated property sets and `?`, `*` and `+`, whose distinct
pairs forward closure rules give, cycles included. GROUP BY, HAVING and the
aggregates COUNT, SUM, AVG, MIN, MAX, SAMPLE and GROUP_CONCAT, with
DISTINCT, summarize groups; ORDER BY sorts rows in SPARQL's order of terms,
and OFFSET and LIMIT slice them. Expressions use the function library of
SPARQL 1.2 RL, with MD5 and the SHA functions. REGEX and REPLACE accept `i`,
`s`, `m`, `x` and `q` when the pattern and flags are constant. `NOW()`,
`UUID()` and `RAND()` use the clock and seed a saved proof keeps.

FROM and FROM NAMED name the dataset: a graph is the input's named graph of
that name, or else the document the IRI names, read as a file for a `file:`
IRI and over HTTP(S) otherwise. DESCRIBE writes the triples of the default
graph about each resource it names or binds, and those about the blank nodes
they reach. With [RDF logic profiles](rdf-profiles.md), such as `--owl2rl` or
`--skos`, the query runs on their working graph, entailments included, in one
program and one proof; the RDF inputs then supply the dataset.

SERVICE sends its group, as a `SELECT *` query with the query's prefixes, to
an HTTP(S) endpoint by the SPARQL protocol, reads the SPARQL JSON results and
joins them as inline data; SERVICE SILENT drops an endpoint's failure. A
proof cites those results as the query's own data, so checking it queries
the endpoint again, as FROM reads its documents again. `SERVICE ?endpoint`
first evaluates the patterns before it in its group, asks each IRI they bind
`?endpoint` to, and joins each answer with `?endpoint` as the endpoint that
gave it. The playground cannot reach endpoints.

See the [staffing](https://eyereasoner.github.io/eyemind/examples/deck/staffing-rq),
[org chart](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-rq)
and [species](https://eyereasoner.github.io/eyemind/examples/deck/species-rq)
decks for SELECT. The
[public catalog](https://eyereasoner.github.io/eyemind/examples/deck/public-catalog-rq)
builds RDF with CONSTRUCT. The
[reviewed temperature](https://eyereasoner.github.io/eyemind/examples/deck/reviewed-measurement-rq)
and [inspection](https://eyereasoner.github.io/eyemind/examples/deck/complete-inspections-rq)
decks show ASK returning true and false. The
[scheduled airports](https://eyereasoner.github.io/eyemind/examples/deck/scheduled-airports-rq)
deck runs SELECT over a public OurAirports snapshot.

## Lists and maps

Queries and SPARQL 1.2 RL rules also read lists and maps as RDF literals, as
the [SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html)
proposal defines them: `"[1, 'two', null]"^^cdt:List` and
`"{'max': 18}"^^cdt:Map`, with `cdt:` the namespace
`http://w3id.org/awslabs/neptune/SPARQL-CDTs/`. The functions `cdt:List`,
`cdt:Map`, `cdt:get`, `cdt:size`, `cdt:head`, `cdt:tail`, `cdt:subseq`,
`cdt:concat`, `cdt:contains`, `cdt:reverse`, `cdt:containsKey`, `cdt:keys`,
`cdt:merge`, `cdt:put` and `cdt:remove`, and `=`, `<` and ORDER BY on lists
and maps, compile to LS rules that read and write the lexical forms, so
their proofs check as any other. A query also takes the aggregate
`FOLD(?v ORDER BY ...)`, which makes a list, or `FOLD(?k, ?v)`, which makes a
map, and the pattern `UNFOLD(?list AS ?v, ?position)` or
`UNFOLD(?map AS ?k, ?v)`. A blank node inside a list or map read from a
document is the document's node of that label, and is written with the
label it has elsewhere in the output. Where the proposal's text and its test
suite differ, eyemind follows the suite: a list contains a blank node that
is the same term, and in `<` two nulls, or two equal terms that `<` cannot
order, compare as equal. Logical English reads these literals as lists, as
the [nitrogen dioxide](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)
example shows.

## Update

![Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.](../assets/guides/sparql/02-update.svg)

<p aria-hidden="true"><em>Mind moves a station reading of 19 degrees from the current graph to a history graph and puts the corrected 18 in its place, and says: one operation after another.</em></p>

A `.ru` file applies a [SPARQL Update](https://www.w3.org/TR/sparql12-update/)
request to the asserted RDF dataset supplied on the command line. Each
operation reads the dataset produced by the previous operation. The SPARQL
query compiler evaluates a `WHERE` pattern once per operation, and its
bindings supply the deletions and insertions. The command writes the
resulting dataset as TriG after the request succeeds. In the example, a
corrected station reading replaces the current one, and the old value moves
to a history graph:

```sh
eyemind examples/correct-reading-ru.ru examples/data/correct-reading-ru.trig
```

TriG preserves empty named graphs, so clearing a named graph and dropping it
have distinct results. `--to n-quads` writes datasets without empty named
graphs. `USING` and `USING NAMED` can select named graphs in the current
store. For `LOAD` and `USING` documents, repeat `--load-document FILE` to
make local RDF documents available under their file IRIs. The library
function `sparqlUpdate(request, { quads, namedGraphs, load })` accepts a
caller-supplied resolver that returns RDF quads or a dataset from `parseRdf`.
`LOAD` can merge a dataset, and `LOAD INTO GRAPH` takes a single RDF graph.
An Update result has no proof certificate.
[Correcting a published reading](https://eyereasoner.github.io/eyemind/examples/deck/correct-reading-ru)

## Rules in SPARQL: SPARQL 1.2 RL

A `.srl` file is a [SPARQL 1.2 RL](https://www.w3.org/TR/sparql12-rl/) rule
set over the RDF data given with it; the result is the inference graph, as
Turtle (`--all` adds the base graph). Rules become `implies`, `NOT` becomes
`not`, `GROUP` becomes `findall_sorted`, and a SPARQL error is a goal that
fails. Local variable names in `NOT` and `GROUP` cannot be bound again
elsewhere in the same rule. Decimals are exact (`0.1 + 0.2` is `0.3`) and
floats are binary64. `WHERE GROUND` and `NOT GROUND` match only the supplied
base graph; the earlier drafts' `WHERE DATA` and `NOT DATA` are an error
that names the `GROUND` form. `NOW()` and `UUID()` use a clock and seed captured at
compilation, which a saved proof retains.

The base graph is one graph, the data in Turtle or N-Triples; a replayed
[RDF Message](rdf-messages.md) log is one graph too, its payloads described
by triple terms that rules match with the standard patterns.

```sh
eyemind -c rules.srl facts.ttl                           # the inference graph, with a checked proof
```

[Socrates in SPARQL 1.2 RL](https://eyereasoner.github.io/eyemind/examples/deck/socrates-srl)

`--program --to rq` translates each rule to a SPARQL `CONSTRUCT` query, by
the algorithm of the Working Group's informative note
[Translation of SPARQL-RL to SPARQL](https://github.com/w3c/data-shapes/pull/1496).
Each query computes one application of its rule over a dataset whose default
graph is the evaluation graph and whose named graph
`<urn:srl:base-graph>` is the base graph, which `GROUND` reaches with
`GRAPH`. `NOT` becomes `FILTER NOT EXISTS`, `SET` a `BIND` whose error removes
the solution, and `GROUP` a sub-`SELECT` joined on its keys. The queries do
not evaluate the rule set: its imports, DATA blocks, stratification and
repeated rounds stay with the rule set evaluation that runs them.

A rule set works over symmetric RDF, as SPARQL patterns do: a literal can be
a subject. `RULE { ?o :inv ?s } WHERE { ?s :p ?o }` over `:a :p 5` derives
`5 :inv :a`, and later rules match it. A `CONSTRUCT` template keeps only RDF
triples, so the rule's translated query leaves that triple out. eyemind
writes such a triple in Turtle, TriG and N-Triples with the literal as its
subject, which those syntaxes do not allow for RDF; JSON-LD, RDF/XML and
Jelly cannot express it, and refuse it.

```sh
eyemind --program --to rq examples/distances-srl.srl     # one CONSTRUCT query per rule
```

## The test suites

Every `npm test` scores the W3C SPARQL 1.0, 1.1 and 1.2 query tests, with
the federated query tests, whose endpoints answer from their test data, and
the CSV, TSV and JSON result format tests; it also runs the SPARQL Update,
SPARQL 1.2 RL and SPARQL CDTs suites. An incorrect result fails the run.
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[EARL reports and suite scope](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md#sparql-query) ·
[Standards and formats](standards.md)
