# Supplied and minted fathers

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/restricted-chase.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/restricted-chase.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/restricted-chase.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/restricted-chase.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/restricted-chase.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=restricted-chase)

## The question

Every human has some father who is a man. Jo's father Bob is supplied,
and Ann has no supplied father. Can the rules keep Bob, name one father for
Ann, and avoid flagging two fathers for Jo?

## Intuitive answer

Yes. First look whether a father is known, and only make one up when there is none. Jo has Bob, so nothing is added.
Ann gets a placeholder. If the rule gave everybody a new father without looking, Jo would end up with two, and a false
alarm would follow.

## Historical background

A chase applies existential rules to data: a rule that says some father
exists may name a new value for him. The restricted chase adds that value
only when no known value already satisfies the conclusion. Küchenmeister,
Ivliev, Arndt and Krötzsch note in their 2026 paper that, with blank nodes
in rule heads, the order in which rules apply can decide whether new values
are created. Their chain stratification gives RDF rules with negation a
unique, lean result. This example adapts their rules L8–L11. Here the guard
asks only about the supplied relation, so the order of the rules cannot
change the result.
[Küchenmeister, Ivliev, Arndt and Krötzsch, Stratified Negation in RDF Rules](https://arxiv.org/abs/2607.28778)

## What we tell eyemind

The JSON-LD data types Jo and Ann as humans and gives Jo a `knownFather`.
One rule copies supplied fathers to `father`. The generating rule matches a
human and then tests, with `not` over a graph pattern, that the human has
no `knownFather`. The empty node object in that pattern is a blank node and
stands for any supplied father. For such a human, `term_text`, `digest`
and `atom_concat` mint the father's IRI from the SHA-256 digest of the list
of `ex:father` and the human, as `log:skolem` does in the N3 version. Two
`@type` and nested-node heads make him a father and a man. The other rules
make every father a man and equal to himself. They flag two fathers of one
child when they are not known to be equal.

A `RestrictedRule` with a blank node father would state the restricted
chase directly: its guard would also see derived fathers. eyemind runs it,
but a proof cannot certify a guarded restricted firing (LS-SPEC Section 7.2),
so this example keeps the N3 version's stratified guard and its checked
proof.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-n3)

## What eyemind concludes

Jo's father is Bob, and Ann gets one minted father. Both are men and equal
to themselves, and no one is flagged. The minted IRI is the same one the N3
version derives.

```js
rdf(iri('http://example.org/jo'), iri('http://example.org/father'), iri('http://example.org/bob'), 'default_graph')
rdf(iri('http://example.org/ann'), iri('http://example.org/father'), iri('https://eyereasoner.github.io/.well-known/genid/277aa42c177ba05114fc60349a038157131415db9bec7275538a263eb9ef4b03'), 'default_graph')
rdf(iri('http://example.org/bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Man'), 'default_graph')
```

## What the proof establishes

Replaying Ann's firing takes the absence of a supplied father from the call
table of the negated pattern. It then computes the digest and the minted IRI
again. The derived listing must be closed, so no rule can add a father or a
flag the proof leaves out. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/restricted-chase.jsonld examples/data/restricted-chase.jsonld
node bin/eyemind.js --proof examples/restricted-chase.jsonld examples/data/restricted-chase.jsonld
node bin/eyemind.js --check-proof examples/proof/restricted-chase.jsonld examples/restricted-chase.jsonld examples/data/restricted-chase.jsonld
```
