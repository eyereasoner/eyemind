# Exact OWL numeric values

[source](https://github.com/eyereasoner/eyemind/blob/main/examples/datatypes-owl2rl.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/datatypes-owl2rl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/datatypes-owl2rl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/datatypes-owl2rl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=datatypes-owl2rl)

---

## The question

Can two numeric spellings denote the same value, and can a range assertion make 129 a byte?

## Historical background

XML Schema standardized datatypes with distinct lexical and value spaces. OWL
2 carried that distinction into its rules for RDF literals. The examples here
show how two written forms can represent one value and why a value outside a
datatype's range can cause a contradiction.
[W3C, XML Schema Part 2](https://www.w3.org/TR/xmlschema-2/) · [OWL 2 RL datatype rules](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs_using_Rules)

## What we tell eyemind

The catalog uses integer and decimal lexical forms and a property with byte range. An AllDifferent list names the two catalog items. The rules follow [W3C OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs).

## What eyemind concludes

The exact values 01 and 1.0 agree, so either spelling can substitute as the count. The catalog items acquire pairwise differentFrom assertions. The byte range triggers `dt-not-type` for 129, concluding `'false'` and halting the run.

One conclusion in the JavaScript check report is:

```js
rdf(iri('https://example.org/catalog#left'), iri('https://example.org/catalog#count'), literal('1.0', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
'false'
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program. It establishes
the facts derived before the halt and the contradiction. The command
exits 65 with a diagnostic on standard error and empty RDF output.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/datatypes-owl2rl.ttl
node bin/eyemind.js --owl2rl --program --to ls-jsonld examples/datatypes-owl2rl.ttl > /tmp/datatypes-owl2rl.jsonld
node bin/eyemind.js --owl2rl --to eyemind examples/datatypes-owl2rl.ttl
node bin/eyemind.js --owl2rl --check-proof examples/proof/datatypes-owl2rl.jsonld examples/datatypes-owl2rl.ttl
```

Change 129 to 127. The command completes with an RDF result and exit code 0. This example demonstrates the documented datatype subset.
