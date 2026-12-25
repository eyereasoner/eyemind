# Beetle and conditional choices

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional.jsonld) · [Pairs](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Covered cases](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.jsonld) · [Joint effects](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/joint-effects.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional)

## The question

Does the Beetle need inspection when its colour determines the test?
What about a van whose test depends on both colour and finish?
And what if a truck needs two checks together?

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

For the van, the two tests alternate. Read across either row or down
either column and you will find both tests.

| Van | Matte | Glossy |
| --- | --- | --- |
| Green | Paint test | Coating test |
| Blue | Coating test | Paint test |

We name inspection as the consequence to look for with
`case_target('van', 'inspect')`. That tells the rules where to look.
They still have to establish that each test leads there.

A blue truck always needs inspection. A green truck can be matte or
glossy. Matte calls for texture and thickness checks, glossy for shine
and adhesion checks. Each complete pair requires inspection. Neither
check alone suffices.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "The Beetle needs a test determined by colour. The van needs a test determined by colour and finish together. The truck can require two checks together. All three vehicles need inspection. Run with shared/binary-cases.jsonld, shared/covered-cases.jsonld and shared/joint-effects.jsonld.",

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

    {"@type": "Fact", "then": {"call": "either", "args": ["van", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "either", "args": ["van", "matte", "glossy"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["van", "green", "matte", "paint_test"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["van", "green", "glossy", "coating_test"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["van", "blue", "matte", "coating_test"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["van", "blue", "glossy", "paint_test"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["van", "paint_test", "inspect"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["van", "coating_test", "inspect"]}},
    {"@type": "Fact", "then": {"call": "case_target", "args": ["van", "inspect"]}},

    {"@type": "Fact", "then": {"call": "either", "args": ["truck", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["truck", "blue", "inspect"]}},
    {"@type": "Fact", "then": {"call": "fork", "args": ["truck", "green", "matte", "glossy"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["truck", "green", "matte", "texture"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["truck", "matte", "green", "thickness"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["truck", "texture", "thickness", "inspect"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["truck", "green", "glossy", "shine"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["truck", "glossy", "green", "adhesion"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["truck", "shine", "adhesion", "inspect"]}},
    {"@type": "Fact", "then": {"call": "case_target", "args": ["truck", "inspect"]}},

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
        {"call": "holds", "args": [{"@id": "var:S"}, {"@id": "var:P"}]}
      ],
      "then": {"call": "holds", "args": [{"@id": "var:S"}, {"@id": "var:P"}]}
    }
  ]
}
```

## What eyemind concludes

```js
leads('beetle', 'green', 'paint_test')
leads('beetle', 'blue', 'coating_test')
holds('truck', 'inspect')
holds('beetle', 'inspect')
holds('van', 'inspect')
```

## What the proof establishes

The first two answers say what a colour would imply. Only inspection
follows unconditionally. Reporting a specific test would go beyond
the evidence.

For the van, green and matte together imply a paint test. A paint
test implies inspection. So green and matte together imply inspection.
Repeating that step for the other three cells gives a table with
inspection in every cell. The same row argument now works for the van.

For the truck, texture and thickness follow under exactly the same
conditions, green and matte. So their combined consequence, inspection,
also follows under those conditions. Shine and adhesion do the same
for green and glossy. That covers green, and blue is covered already.

The verdict is **checked**. The three companion files supply the
[shared rules](https://eyereasoner.github.io/eyemind/BOOK#81-either-way) used in the proof.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional.jsonld examples/shared/binary-cases.jsonld examples/shared/covered-cases.jsonld examples/shared/joint-effects.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-conditional.jsonld examples/shared/binary-cases.jsonld examples/shared/covered-cases.jsonld examples/shared/joint-effects.jsonld
```

Omit the last file. The Beetle still needs inspection, but the van and
truck drop out of the answers. Put the file back and remove
just the van’s link from the coating test to inspection. Now a green
glossy van gives a concrete reason why we cannot guarantee inspection.

For the truck, swap thickness and adhesion in the finish rules alone.
Each finish still calls for two checks, but neither gives a complete
pair. The truck’s inspection disappears.
