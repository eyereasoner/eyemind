# Access control policy

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/access-control-policy.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/access-control-policy.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/access-control-policy.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/access-control-policy.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/access-control-policy.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=access-control-policy)

## The question

The request `test1` carries the attributes A, B and C and asks for PolicyX.
PolicyX requires all of A and B, at least one of C, and none of D. Does it
accept the request, and which of its tests pass?

## Intuitive answer

Yes, and all three tests pass. Think of a doorman with three lists. You must have everything on the first, so he looks
for something you lack. You need one thing from the second. And you may have nothing from the third. The request has
A, B and C, and no D, so the door opens.

## Historical background

Attribute-based access control decides a request by evaluating attributes
of the subject, the object, the requested operation and sometimes the
environment against a policy. NIST defined it in its *Guide to Attribute
Based Access Control (ABAC) Definition and Considerations* (SP 800-162,
January 2014), by Vincent Hu, David Ferraiolo, Richard Kuhn and coauthors.
PolicyX is such a policy, with required, alternative and forbidden
attributes, and here both the request and the policy are JSON-LD data.
[NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final)

## What we tell eyemind

The JSON-LD data gives the request its `policy` and the attributes it
`has`, and the policy its `allOf`, `anyOf` and `noneOf` attributes.
As in the Prolog version, each kind of condition has a helper relation.
`missing_all` finds a required attribute the request lacks, with a
negation over the graph pattern `{"@id": "var:request", "has":
"var:attribute"}`; `matched_any` and `matched_none` find a request
attribute the policy allows or forbids. The tests negate or call the
helpers, and `accepted` needs all three. The queries report the accepted
policy, its passing tests, and the goal checks of the Prolog version: a
count of exactly three passing tests, with no required attribute missing
and no forbidden one present.
[Prolog version](https://eyereasoner.github.io/eyemind/examples/deck/access-control-policy-pl)

## What eyemind concludes

PolicyX accepts the request, and its all-of, any-of and none-of tests
pass: the answers of the Prolog example, with each of its goal checks.

```js
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/access#AcceptedPolicy'), 'default_graph')
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#passes'), iri('http://example.org/access#noneOfTest'), 'default_graph')
result_rdf(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#passCount'), 3, 'default_graph')
```

## What the proof establishes

The negations rest on there being no `missing_all` and no
`matched_none` for PolicyX, which the checker decides from the complete
listings of the request's attributes, and the count rests on the complete
table of passing tests. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/access-control-policy.jsonld examples/data/access-control-policy.jsonld
node bin/eyemind.js --proof examples/access-control-policy.jsonld examples/data/access-control-policy.jsonld
node bin/eyemind.js --check-proof examples/proof/access-control-policy.jsonld examples/access-control-policy.jsonld examples/data/access-control-policy.jsonld
```
