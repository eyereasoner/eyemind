# Delfour phone

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/delfour-phone.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/delfour-phone.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/delfour-phone.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/delfour-phone.jsonld) · [Try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=delfour-phone)

## The question

What can the phone share with the store scanner?

## Intuitive answer

That the household wants little sugar, and not why. It is like telling a waiter "no sugar, please". The waiter can
help you and need not know about your health. The phone knows the reason, draws the conclusion, and only the
conclusion leaves the phone.

## Historical background

Ruben Verborgh’s 2025 Delfour scenario describes sharing a request for low-sugar shopping assistance derived from private household data. [Inside the Insight Economy](https://ruben.verborgh.org/blog/2025/08/12/inside-the-insight-economy/)

## What we tell eyemind

The phone knows the household’s condition and uses it to infer a low-sugar need. Its query returns the need associated with the insight.

```json
{ "@type": "Fact", "then": { "call": "household", "args": ["delfour", "household_profile"] } }
```

## What eyemind concludes

The scanner’s program reads this run’s saved JSON-LD answers. The private condition stays in the phone program.

```js
derived_need('sugar_insight', 'low_sugar')
```

## What the proof establishes

The phone’s proof establishes how the private facts support the shared conclusion. The scanner receives only the saved answer. The verdict is **checked**.

## Try it

```sh
eyemind examples/delfour-phone.jsonld
eyemind --check-proof examples/proof/delfour-phone.jsonld examples/delfour-phone.jsonld
```
