# The Nixon diamond

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/nixon-diamond.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nixon-diamond.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nixon-diamond.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nixon-diamond.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nixon-diamond.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=nixon-diamond)

## The question

In a fictional rulebook, Quakers are pacifists by default and Republicans
are nonpacifists, and the Republican rule takes priority. Nixon is both a
Quaker and a Republican; Ada is only a Quaker. Who is a pacifist?

## Intuitive answer

Ada is, and Nixon is not. "Quakers are pacifists" holds here unless something speaks against it. Nothing speaks
against it for Ada. For Nixon the Republican rule does, and it goes first. A rule of thumb has to give way when
something stronger is known.

## Historical background

Raymond Reiter and Giovanni Criscuolo used the conflicting Quaker and
Republican defaults in their 1981 paper on interacting defaults. Their
overlap case concerns a person they call John; the later Nixon-diamond name
refers to the two inheritance paths. This example adds a stipulated
priority to resolve the clash.
[Reiter and Criscuolo, On Interacting Defaults](https://ijcai.org/proceedings/1981/0055.pdf)

## What we tell eyemind

The JSON-LD data gives Nixon two types and Ada one. The Republican rule
types its person `ex:Nonpacifist`. The default types a Quaker `ex:Pacifist`
only when `not` finds no `ex:Nonpacifist` type for them. Both rules derive
`rdf:type` triples, and the default negates one: eyemind accepts the
program because every chain of rule applications that could reach the
negation passes through the Republican rule first, so the default never
fires before the contrary evidence is in. A query reports every type.
Group membership and the defaults are supplied assumptions, not claims
about anyone's actual beliefs.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/nixon-diamond)

## What eyemind concludes

Nixon is a Quaker, a Republican and a nonpacifist, but not a pacifist; Ada
is a Quaker and a pacifist: the five classifications of the Logic Script
example.

```js
result_rdf(iri('http://example.org/defaults#nixon'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/defaults#Nonpacifist'), 'default_graph')
result_rdf(iri('http://example.org/defaults#ada'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/defaults#Pacifist'), 'default_graph')
```

## What the proof establishes

Ada's pacifist type replays with the negation decided against the closed
list of types, in which she has no `ex:Nonpacifist`. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/nixon-diamond.jsonld examples/data/nixon-diamond.jsonld
node bin/eyemind.js --proof examples/nixon-diamond.jsonld examples/data/nixon-diamond.jsonld
node bin/eyemind.js --check-proof examples/proof/nixon-diamond.jsonld examples/nixon-diamond.jsonld examples/data/nixon-diamond.jsonld
```
