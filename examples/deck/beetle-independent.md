# Beetle and 64 cars

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-md)

## The question

How much work is recorded when the same uncertainty occurs on 64 cars?

## Intuitive answer

Ten steps per car, so 640 for all of them. Each car is a small puzzle of its own, and the colour of one says nothing
about another. So eyemind solves 64 small puzzles one by one. Anyone who put all colours together first would face
more than 18 quintillion combinations.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

A rule numbers the cars from 1 to 64. Every car is green or blue, and each
colour requires an inspection. The car is the same throughout each rule, so
the colour of car 7 cannot affect car 8.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["Each of 64 cars needs inspection regardless of its colour, with a separate choice per car.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

  "statements": [
    {"@type": "Fact", "then": {"call": "car", "args": [1]}},
    {
      "comment": "Number the cars from 1 through 64.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:I"}]}, {"call": "lt", "args": [{"@id": "var:I"}, 64]}, {"call": "is", "args": [{"@id": "var:J"}, {"call": "add", "args": [{"@id": "var:I"}, 1]}]}],
      "then": {"call": "car", "args": [{"@id": "var:J"}]}
    },

    {
      "comment": "One of the two holds, and nobody says which.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "blue", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}]}],
      "then": {"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}]}
    }
  ]
}
```

## What eyemind concludes

Three of the 64 checked answers

```js
certain(inspect(1))
certain(inspect(32))
certain(inspect(64))
```

## What the proof establishes

Every car requires inspection, and no colour is chosen. The report counts
640 steps for 64 claims, ten per car. Only statements connected
to a car take part in the question about it. Choosing exactly one colour per car would
already give 2⁶⁴ combinations, and an inclusive or also permits both.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent.jsonld
node bin/eyemind.js --explain examples/beetle-independent.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-independent.jsonld
```

Change the upper bound to 8. The result contains eight inspections.
