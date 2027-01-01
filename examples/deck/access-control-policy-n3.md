# Access control policy in Notation3

*A request passes the three tests of a policy.*

[access-control-policy-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/access-control-policy-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/access-control-policy-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/access-control-policy-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/access-control-policy-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=access-control-policy-n3)

---

## The question

A policy names attributes that a request must all have, attributes of which it
needs one, and attributes it may not have. Does PolicyX accept the request?

---

## Intuitive answer

Yes, and all three tests pass. Think of a doorman with three lists. You must have everything on the first, so he looks
for something you lack. You need one thing from the second. And you may have nothing from the third. The request has
A, B and C, and no D, so the door opens.

---

## Historical background

Attribute-based access control decides a request by comparing attributes with
a policy. NIST described it in its *Guide to Attribute Based Access Control
(ABAC) Definition and Considerations* (SP 800-162, January 2014). PolicyX is a
small policy of that kind.
[NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final)

---

## What the N3 says

`access-control-policy-n3.n3`:

```n3
# A request carries attributes, and a policy says which ones it must all have,
# of which it needs at least one, and which it may not have. PolicyX accepts
# the request. log:forAllIn checks every required attribute, and
# log:notIncludes that no forbidden one is there.

@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix : <http://example.org/access#> .

:request1 :policy :PolicyX ; :has :A, :B, :C .

:PolicyX a :Policy ; :allOf :A, :B ; :anyOf :C ; :noneOf :D .

# Every required attribute is there.
{ ?policy :passes :allOfTest } <= {
  ?request :policy ?policy .
  ({ ?policy :allOf ?attribute } { ?request :has ?attribute }) log:forAllIn ?everything .
} .

# At least one of the alternatives is there.
{ ?policy :passes :anyOfTest } <= {
  ?request :policy ?policy .
  ?everything log:includes { ?policy :anyOf ?attribute . ?request :has ?attribute } .
} .

# None of the forbidden attributes is there.
{ ?policy :passes :noneOfTest } <= {
  ?request :policy ?policy .
  ?everything log:notIncludes { ?policy :noneOf ?attribute . ?request :has ?attribute } .
} .

{
  ?request :policy ?policy .
  ?policy :passes :allOfTest, :anyOfTest, :noneOfTest .
} log:query { ?policy :accepts ?request } .
```

---

## What eyemind concludes

```n3
@prefix : <http://example.org/access#> .

:PolicyX :accepts :request1 .
```

The request has A, B and C. The policy requires A and B, asks for C as its only
alternative, and forbids D. So all three tests pass, and the query, which needs
all three, reports that PolicyX accepts the request.

Give the request `:D` as well, and there is no answer: the none-of test fails.

The check report records the claims as terms:

```js
result(iri('http://example.org/access#PolicyX'), iri('http://example.org/access#accepts'), iri('http://example.org/access#request1'))
```

---

## What the proof establishes

The first and last test are about everything that is known: no required
attribute is missing, and no forbidden one is there. The proof holds the
complete answers of those questions, and the checker works them out again from
the program.

The saved report ends with `verdict('checked')`. The checker reads the program
and the proof, and never calls the reasoning engine.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/access-control-policy-n3.n3
node bin/eyemind.js --proof examples/access-control-policy-n3.n3
node bin/eyemind.js --check-proof examples/proof/access-control-policy-n3.jsonld examples/access-control-policy-n3.n3
```
