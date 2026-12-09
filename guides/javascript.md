# Using eyemind from JavaScript

*Updated 9 December 2026*

![Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.](../assets/guides/javascript/01-library.svg)

<p aria-hidden="true"><em>Quill passes a program to run and hands the program and its proof to checkProof. Checker returns valid.</em></p>

## JavaScript library

Install the package with `npm install eyemind`.

```js
import { checkProof, loadText, run } from 'eyemind';

const socrates = loadText(`
fact(human('socrates'))
implies(human(X), mortal(X))
`);
const goals = ['mortal(X)'];
const result = run(socrates, { goals, proof: true });
console.log(result.answers);
console.log(result.bindings);
console.log(checkProof(socrates, result.proof, { goals }).valid);
```

`run(program, options)` accepts `goal`, `goals`, `proof`, `maxDepth`,
`maxIterations` and `maxInferences`. The result exposes answer terms
(`conclusions`), rendered `answers` and `bindings`, `inferred` facts,
`stdout`, `proof`, `proofReport`, `stats` and `haltCode`. Exceeding a
reasoning bound throws an `EyemindError`.

Use `loadSources([[text, filename], ...], io)` for multiple Logic Script
files. Pass `nodeIO` from `eyemind/node` to allow `facts_from(path)` to
read files. `checkProof(program, document, { goals })` checks a proof.
`checkReport` formats the report, and `readTerm`, `readTerms` and
`write` read and write canonical terms.

`compileLe([[text, filename], ...], io)` and
`compilePl([[text, filename], ...])` return a Logic Script `program` and
standalone JavaScript `text`. Pass the compiled result with the run's
result to `writeLe(result, loaded)` or `writePl(result, loaded)`.
`explainLe(loaded, proof)` checks a proof before explaining the answers
in the document's language.

## Format and profile APIs

| Import | Gives |
| --- | --- |
| `eyemind/rdf` | `parseRdf(text, { format, base })` and `writeRdf(quads, { format, prefixes })`, RDF 1.2 to and from eyemind terms |
| `eyemind/messages` | `parseRdfMessages(text)`, `RdfMessageReader` and `writeRdfMessages(messages)`, for RDF Message logs |
| `eyemind/formats` | `loadInputs(inputs, io, options)` and `loadMessageReasoner(inputs, io, options)`, the command line's loading of `[text, name]` inputs with the options of the RDF profiles, such as `{ qudt: true, shaclIn, shaclOut }` |
| `eyemind/cli` | `main(argv, io)`, the command line itself, with `io` as in `eyemind/node` |
| `eyemind/qudt` | `unitConversion(from, to)` and `quantityKinds(unit)`, from the QUDT catalog of `--qudt` |
| `eyemind/shacl` | `shaclRules(quads, shapes)`, the triples SHACL 1.2 inference rules infer, and `shaclOrder(shapes, { context, nodeShape, propertyShape, role })`, a SHACL 1.2 UI ordering: `'presentation'`, `'role'` or `'columns'` |
| `eyemind/entailment` | `rdfEntails(premise, conclusion, { regime, datatypes })`, whether one graph entails another under `'simple'`, `'RDF'` or `'RDFS'` entailment with the recognized datatypes, as `{ entailed, inconsistent }` |
| `eyemind/rdfc` | `canonicalize(quads, { hash })`, RDF Dataset Canonicalization (RDFC-1.0) with SHA-256 or SHA-384: the canonical N-Quads and the identifiers issued |
| `eyemind/sparql` | `loadSparql(text, { data, base, load })`, a SPARQL 1.2 query compiled over RDF quads with its `nativeProgram`; `sparqlResult(loaded.query, run(loaded.nativeProgram))` gives its rows, boolean or triples, and `writeSparql(loaded.query, result, { format })` its results |

To run JSON-LD Rules, pass the `.jrl` sources and their RDF data to
`loadInputs`. Run `loaded.program`, and use
`writeConclusions(loaded, result, { format: 'json-ld' })` from
`eyemind/formats` to serialize the resulting dataset. `loaded.text` contains
the generated Logic Script. [JSON-LD Rules](jsonld-rules.md)

`unitConversion` takes two QUDT unit IRIs and returns `{ scale, offset,
dimensionVector, sharedQuantityKinds }`, where a value in the second unit is
the value in the first times `scale` plus `offset`, or `null` when either unit
is unknown or the dimensions differ. An empty `sharedQuantityKinds` marks a
conversion between quantity kinds, such as from irradiance to radiance, that a
caller may refuse.
