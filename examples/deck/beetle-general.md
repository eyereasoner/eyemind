# Beetle and two guarantees

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

Green implies nice, which implies beautiful. Blue implies beautiful
directly. Both colours imply visible. The question asks for every
property that holds. The shared rules mention none of these properties.

The program below supplies the facts and questions. The second file
contains the [rules shared by all seven examples](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Both colours guarantee beauty and visibility through different chains of properties. Run with shared/binary-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "green", "nice"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "nice", "beautiful"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "blue", "beautiful"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "green", "visible"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "blue", "visible"]}},
    {
      "@type": "Query",
      "and": [
        {"call": "holds", "args": ["beetle", {"@id": "var:P"}]}
      ],
      "then": {"call": "holds", "args": ["beetle", {"@id": "var:P"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
holds('beetle', 'beautiful')
holds('beetle', 'visible')
```

## What the proof establishes

Both routes end at beautiful, and both colours lead to visible. Green
and blue remain alternatives. Nice needs green, so it too stays open.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-general.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-general.jsonld examples/shared/binary-cases.jsonld
```

Remove the link from nice to beautiful. Visibility still follows.
