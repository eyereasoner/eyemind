# Beetle and conditional choices

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional.jsonld) · [Pairs](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Covered cases](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional)

## The question

Does the car need inspection when the colour determines which finishes are possible?

## Historical background

Gentzen’s 1935 account of natural deduction lets an argument use
a temporary assumption and retain an implication when the assumption
is discharged. Here green is the condition under which we can reason
about matte and glossy. It stays in the conclusion of that argument
as the premise of an implication.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

If green, the car is matte or glossy. Both finishes on a green car
require a paint test. If blue, the car is metallic or pearl, and
either finish on a blue car requires a coating test. Each test
requires inspection. One joint condition lists the finish first
because both orders express the same conjunction.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Each colour has its own possible finishes. Both finishes of a given colour require the same test. Both tests lead to inspection. Run with shared/binary-cases.jsonld and shared/covered-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "fork", "args": ["beetle", "green", "matte", "glossy"]}},
    {"@type": "Fact", "then": {"call": "fork", "args": ["beetle", "blue", "metallic", "pearl"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "green", "matte", "paint_test"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "glossy", "green", "paint_test"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "blue", "metallic", "coating_test"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "blue", "pearl", "coating_test"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "paint_test", "inspect"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "coating_test", "inspect"]}},
    {
      "@type": "Query",
      "and": [
        {"call": "leads", "args": ["beetle", "green", "paint_test"]}
      ],
      "then": {"call": "leads", "args": ["beetle", "green", "paint_test"]}
    },
    {
      "@type": "Query",
      "and": [
        {"call": "leads", "args": ["beetle", "blue", "coating_test"]}
      ],
      "then": {"call": "leads", "args": ["beetle", "blue", "coating_test"]}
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

```js
leads('beetle', 'green', 'paint_test')
leads('beetle', 'blue', 'coating_test')
holds('beetle', 'inspect')
```

## What the proof establishes

The first two answers say what a colour would imply. Only inspection
follows unconditionally. Reporting a specific test would go beyond
the evidence.

The verdict is **checked**. The second and third files supply the
[shared rules](https://eyereasoner.github.io/eyemind/BOOK#81-either-way) used in the proof.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional.jsonld examples/shared/binary-cases.jsonld examples/shared/covered-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-conditional.jsonld examples/shared/binary-cases.jsonld examples/shared/covered-cases.jsonld
```

Remove the link from the coating test to inspection. Both conditional
answers survive, but the inspection conclusion disappears.
