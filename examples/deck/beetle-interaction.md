# Beetle and a shared alternative

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction)

## The question

Can two alternatives together imply a third pair?

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises, which
allows a short argument without listing combinations of colours and patterns.

## What we tell eyemind

The car is green or blue, and green or striped. Blue and striped
together require inspection. If green holds, the requested pair is
already true. Otherwise both blue and striped hold, so inspection follows.

The program below supplies the facts and questions. The second file
contains the [rules shared by all seven examples](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Two alternatives share green, so the car must be green or eligible for an inspection. Run with shared/binary-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "striped"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "blue", "striped", "inspect"]}},
    {
      "@type": "Query",
      "and": [
        {"call": "either", "args": ["beetle", "green", "inspect"]}
      ],
      "then": {"call": "either", "args": ["beetle", "green", "inspect"]}
    },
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
either('beetle', 'green', 'inspect')
```

## What the proof establishes

The result is green or inspect. Inspection alone need not follow
because a green car can satisfy both premises without being striped.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-interaction.jsonld examples/shared/binary-cases.jsonld
```

Replace green with red in the second pair. The two pairs lose their common alternative.
