# Beetle and a shared alternative

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-interaction.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-interaction.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-interaction.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-interaction.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-interaction) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-interaction-md)

## The question

Can two alternatives together imply a third pair?

## Intuitive answer

Yes. Picture the car without green. The first choice then makes it blue and the second one makes it striped, and blue
with stripes means an inspection. So the car is green, or it is inspected. Neither of the two is certain by itself,
but the pair is.

## Historical background

The case analysis found in Gentzen’s 1935 natural deduction is
described in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/). Here the same case occurs in two premises,
which allows a short argument about colours and patterns.

## What we tell eyemind

The car is green or blue, and green or striped. Blue and striped together
require an inspection. We call a car accounted for when it is green or
inspected, and ask whether this one is.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["Two alternatives share green, so the car must be green or eligible for an inspection.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

  "statements": [
    {"@type": "Fact", "then": {"call": "car", "args": ["beetle"]}},

    {
      "comment": "One of the two holds, and nobody says which.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "blue", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "striped", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "A blue car with stripes needs an inspection.",
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "striped", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "A green car and an inspected one are both accounted for.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "accounted_for", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "inspect", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "accounted_for", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(accounted_for('beetle'))
certain(car('beetle'))
open_case(green('beetle'), [accounted_for('beetle'), blue('beetle'), inspect('beetle'), never(green('beetle')), striped('beetle')])
open_case(inspect('beetle'), [accounted_for('beetle'), green('beetle'), never(blue('beetle')), never(inspect('beetle'))])
```

## What the proof establishes

The car is accounted for either way. If it is not green, it is both blue and
striped, and the inspection follows. The inspection alone stays open, because a
green car can satisfy both choices without stripes.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-interaction.jsonld
node bin/eyemind.js --explain examples/beetle-interaction.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-interaction.jsonld
```

Let the second choice be red or striped instead of green or striped. The
two choices lose their common alternative, and nothing is certain about the
inspection or its account.
