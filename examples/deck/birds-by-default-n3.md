# Birds that fly by default in Notation3

*Birds fly, unless something is known that defeats it.*

[birds-by-default-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/birds-by-default-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/birds-by-default-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/birds-by-default-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/birds-by-default-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=birds-by-default-n3)

---

## The question

Birds normally fly, and penguins do not. What do we conclude about Tweety, a
bird, and Polly, a penguin?

---

## Intuitive answer

Tweety flies and Polly does not. You reason like this all day: a bird flies, unless there is something the matter.
Nothing is known about Tweety, so it flies. Polly is a penguin, and that is such a something. If you hear tomorrow
that Tweety is a penguin too, you take it back.

---

## Historical background

That birds usually fly, and that a penguin is an exception, is a standard
illustration of conclusions that new knowledge can take back. The study of such
reasoning grew in the late 1970s with, among others, John McCarthy, Drew
McDermott, Jon Doyle and Raymond Reiter, and the journal *Artificial
Intelligence* gave it an issue in 1980. This example uses the simplest form, a
rule that tests that something is not known.
[Stanford Encyclopedia of Philosophy, Non-monotonic Logic](https://plato.stanford.edu/entries/logic-nonmonotonic/)

---

## What the N3 says

`birds-by-default-n3.n3`:

```n3
# Birds normally fly, but penguins are abnormal birds. Tweety is a bird and
# Polly a penguin, so Tweety flies and Polly does not. log:notIncludes looks at
# what is not known, which makes the rule a default that knowledge can defeat.

@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix : <http://example.org/birds#> .

:tweety a :Bird .
:polly a :Penguin .

{ ?bird a :Penguin } => { ?bird a :Bird ; :abnormal true } .

# A bird flies unless it is known to be abnormal.
{
  ?bird a :Bird .
  ?everything log:notIncludes { ?bird :abnormal true } .
} => { ?bird :flies true } .

# Only then is it known which birds do not fly.
{
  ?bird a :Bird .
  ?everything log:notIncludes { ?bird :flies true } .
} => { ?bird :flies false } .

{ ?bird :flies ?answer } log:query { ?bird :flies ?answer } .
```

---

## What eyemind concludes

```n3
@prefix : <http://example.org/birds#> .

:tweety :flies true .
:polly :flies false .
```

Tweety is a bird, and nothing says that Tweety is abnormal, so Tweety flies.
Polly is a penguin, therefore a bird and abnormal, so the default does not
apply. Only when it is settled which birds fly does the last rule conclude that
Polly does not.

Add `:tweety a :Penguin .` and the first conclusion goes away: Tweety no longer
flies.

The check report records the claims as terms:

```js
result(iri('http://example.org/birds#tweety'), iri('http://example.org/birds#flies'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
result(iri('http://example.org/birds#polly'), iri('http://example.org/birds#flies'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')))
```

---

## What the proof establishes

The answers depend on what is absent: nothing says that Tweety is abnormal,
and nothing concludes that Polly flies. The proof lists every derived triple,
and the checker confirms that the list is complete before it accepts that
something is missing from it.

The saved report ends with `verdict('checked')`. The checker reads the program
and the proof, and never calls the reasoning engine.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/birds-by-default-n3.n3
node bin/eyemind.js --proof examples/birds-by-default-n3.n3
node bin/eyemind.js --check-proof examples/proof/birds-by-default-n3.jsonld examples/birds-by-default-n3.n3
```
