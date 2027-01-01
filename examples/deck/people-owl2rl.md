# People with OWL 2 RL

*One Turtle graph supplies both the directory and its schema.*

[people-owl2rl.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/people-owl2rl.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/people-owl2rl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/people-owl2rl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/people-owl2rl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=people-owl2rl)

---

## The question

Alice is a researcher and Bob is her colleague. Researchers are employees,
employees are people, and the colleague property has employee domain and
person range. Every colleague relation is also a knows relation.

What types and relations follow from this directory?

## Intuitive answer

Alice is also an employee and a person, she knows Bob, and Bob is a person. The words themselves tell you so. Who says
"colleague" also says that the first one is an employee, that the second one is a person, and that they know each
other. Nobody had to write that down for Alice and Bob.

## Historical background

OWL became a W3C Recommendation in 2004. OWL 2 introduced profiles, including
RL for rule-based reasoning over RDF. The directory example shows a small part
of that profile, where class and property rules add standard consequences to
ordinary person records.
[W3C, 2004 RDF and OWL announcement](https://www.w3.org/press-releases/2004/sws/) · [OWL 2 Profiles](https://www.w3.org/TR/owl2-profiles/)

## What we tell eyemind

The Turtle file contains the data and the schema. `--owl2rl` adds the inference
rules, including RDFS; the vocabulary by itself does not enable reasoning.
The class and property rules follow
[W3C RDF Schema](https://www.w3.org/TR/rdf-schema/).

## What eyemind concludes

Alice is an employee and a person, Bob is a person, and Alice knows Bob:

```turtle
:Alice a :Employee, :Person ; :knows :Bob .
:Bob a :Person .
```

One of the conclusions in the JavaScript check report is:

```js
result_rdf(iri('https://example.org/people#Alice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/people#Person'), 'default_graph')
```

The output also contains the class, property and resource consequences of
the RDFS rules, together with OWL 2 RL equality and schema conclusions. By default it omits triples already present in the input;
`--all` includes them.

## What the proof establishes

The saved proof is **checked** against the compiled LS program. It establishes
the new triples from the directory and the supplied rules. RDFS domain and
range infer types; they do not reject a directory entry whose type was not
stated beforehand. Missing information is not a contradiction.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/people-owl2rl.ttl
node bin/eyemind.js --owl2rl --program --to ls-jsonld examples/people-owl2rl.ttl > /tmp/people-owl2rl.jsonld
node bin/eyemind.js --to turtle /tmp/people-owl2rl.jsonld
node bin/eyemind.js --owl2rl --proof examples/people-owl2rl.ttl
node bin/eyemind.js --owl2rl --check-proof examples/proof/people-owl2rl.jsonld examples/people-owl2rl.ttl
```

Remove Alice's explicit researcher type: the colleague property's domain
still establishes that she is an employee and a person.
