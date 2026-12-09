# Writing JSON-LD Rules

*Updated 9 December 2026*

Socrates is human, and humans are mortal. Two JSON-LD facts and a rule are
enough for eyemind to derive that Socrates is mortal. The same rule works
for any person and subclass in the data.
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

Save this rule as `socrates.jrl`. The context gives short names to the
rule vocabulary, graph pattern fields and variables. The three list
properties preserve the order of statements, premises and conclusions.

```json
{
  "@context": {
    "jrl": "https://eyereasoner.github.io/eyemind/jsonld-rules#",
    "var": "https://eyereasoner.github.io/eyemind/jsonld-rules#var/",
    "rdf": "http://www.w3.org/1999/02/22-rdf-syntax-ns#",
    "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
    "statements": { "@id": "jrl:statements", "@container": "@list" },
    "where": { "@id": "jrl:where", "@container": "@list" },
    "then": { "@id": "jrl:then", "@container": "@list" },
    "s": { "@id": "jrl:subject", "@type": "@id" },
    "p": { "@id": "jrl:predicate", "@type": "@id" },
    "o": { "@id": "jrl:object", "@type": "@id" }
  },
  "@type": "jrl:Program",
  "statements": [
    {
      "@type": "jrl:Rule",
      "where": [
        { "s": "var:person", "p": "rdf:type", "o": "var:class" },
        { "s": "var:class", "p": "rdfs:subClassOf", "o": "var:super" }
      ],
      "then": [{ "s": "var:person", "p": "rdf:type", "o": "var:super" }]
    }
  ]
}
```

The first pattern binds `var:class` to `Human`, and the second uses that
same binding to find `Mortal`. The head uses `var:person` and `var:super`
to produce the new type. Both were bound in `where`.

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

## Follow a chain and ask for part of it

In the family example, one rule makes every parent an ancestor. A second
extends an ancestor link by one more parent link. Given Alice → Bob and
Bob → Carol, the rules infer Alice → Carol. To see the recursive rule in
isolation, start with the example and remove the first rule. The second
rule then has no ancestor facts to extend, and the query returns `[]`.
[Family ancestry in the playground](https://eyereasoner.github.io/eyemind/playground/#example=family-jrl)

![Mind follows the parent links from Alice through Bob to Carol. Checker traces the inferred ancestor link back to both parent facts.](../assets/guides/jsonld-rules/02-ancestry.svg)

<p aria-hidden="true"><em>Mind follows the parent links from Alice through Bob to Carol. Checker traces the inferred ancestor link back to both parent facts.</em></p>

The query uses the ancestry rules' conclusions and projects the two quads
it wants to return. This object in the family example's `statements` list
asks for Alice's descendants.

```json
{
  "@type": "jrl:Query",
  "where": [{ "s": "ex:alice", "p": "ex:ancestor", "o": "var:y" }],
  "then": [{ "s": "ex:alice", "p": "ex:descendant", "o": "var:y" }]
}
```

The projected `ex:descendant` quads go to the output dataset. The rules
continue to work with parent and ancestor quads. Remove the query to see
all three inferred `ex:ancestor` quads.
[Family rules and their answers](https://eyereasoner.github.io/eyemind/examples/deck/family-jrl)

## Work with literals and named graphs

The context above treats a string in `s`, `p` or `o` as an IRI. An object
written as `{"@value": "chat", "@language": "fr"}` matches the French
literal `"chat"@fr`. Use a value object with `@type` when a datatype
matters.

By default a pattern reads or writes the default graph. To place it in a
named graph, add a graph alias to the context such as
`"g": {"@id": "jrl:graph", "@type": "@id"}`. Then use an IRI such as
`"g": "ex:catalog"` in the pattern. A graph variable such as
`"g": "var:graph"` binds to the matching graph, so a `then` pattern can
write into the same graph. `--to trig` displays graph names in a compact
text format. [JSON-LD Rules specification](https://eyereasoner.github.io/eyemind/JRL-SPEC)

## Check the result

`--program` shows the Logic Script eyemind compiled. Use the same rule and
data files when checking a saved proof.

```sh
eyemind --program socrates.jrl socrates.jsonld
eyemind --proof socrates.jrl socrates.jsonld > proof.js
eyemind --check-proof proof.js socrates.jrl socrates.jsonld
```

The report ends with `verdict('checked')`. The checker verifies the
subclass rule firing from the two facts in the data and confirms the
reported conclusion. In the playground, use **Checked answers**
to run both steps together. [Proofs you can check](proofs.md)
