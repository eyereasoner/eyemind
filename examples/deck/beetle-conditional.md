# Beetle and conditional choices

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-conditional.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-conditional.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-conditional.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-conditional.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-conditional) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-conditional-md)

## The question

Does the Beetle need inspection when its colour determines the test?
What about a van whose test depends on both colour and finish?
And what if a truck needs two checks together?

## Intuitive answer

All three vehicles need an inspection, although we cannot say which test it will be. Whatever the Beetle's colour is,
some test follows. For the van every combination of colour and finish leads to a test. The truck needs two checks at
once, and in every combination both of them arrive together.

## Historical background

Gentzen’s 1935 account of natural deduction lets an argument use
a temporary assumption and retain an implication when the assumption
is discharged. Here green is the condition under which we can reason
about matte and glossy. It stays in the conclusion of that argument
as the premise of an implication.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

Every vehicle is green or blue. The Beetle is a compact car, and its colour
decides which finishes there are and which test it needs. Each test calls
for an inspection.

For the van, the two tests alternate. Read across either row or down
either column and you will find both tests.

| Van | Matte | Glossy |
| --- | --- | --- |
| Green | Paint test | Coating test |
| Blue | Coating test | Paint test |

A blue truck always needs inspection. A green truck can be matte or
glossy. Matte calls for texture and thickness checks, glossy for shine
and adhesion checks. Each complete pair requires inspection. Neither
check alone suffices.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["Three vehicles need inspection, even when two checks must be combined within a single case.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

  "statements": [
    {"@type": "Fact", "then": {"call": "kind", "args": ["beetle", "compact"]}},
    {"@type": "Fact", "then": {"call": "kind", "args": ["van", "van"]}},
    {"@type": "Fact", "then": {"call": "kind", "args": ["truck", "truck"]}},

    {
      "comment": "One of the two holds, and nobody says which.",
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, {"@id": "var:Kind"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "blue", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "van"]}],
      "then": {"call": "or", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "The finishes of a compact car depend on its colour, and so does the test.",
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "compact"]}, {"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "compact"]}, {"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "metallic", "args": [{"@id": "var:Car"}]}, {"call": "pearl", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "compact"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "paint_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "compact"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "paint_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "compact"]}, {"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "metallic", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "coating_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "compact"]}, {"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "pearl", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "coating_test", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "For a van the two tests alternate.",
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "van"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "paint_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "van"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "coating_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "van"]}, {"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "coating_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "van"]}, {"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "paint_test", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "Each of these tests calls for an inspection.",
      "@type": "Rule",
      "and": [{"call": "paint_test", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "coating_test", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "A truck needs two checks at once, unless it is blue.",
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "truck"]}, {"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "truck"]}, {"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "truck"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "texture", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "truck"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "thickness", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "texture", "args": [{"@id": "var:Car"}]}, {"call": "thickness", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "truck"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "shine", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "kind", "args": [{"@id": "var:Car"}, "truck"]}, {"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "adhesion", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "shine", "args": [{"@id": "var:Car"}]}, {"call": "adhesion", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}]}],
      "then": {"call": "certain", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "coating_test", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "coating_test", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(inspect('beetle'))
certain(inspect('van'))
certain(inspect('truck'))
open_case(coating_test('beetle'), [green('beetle'), inspect('beetle'), matte('beetle'), never(blue('beetle')), never(coating_test('beetle')), paint_test('beetle')])
open_case(coating_test('van'), [green('van'), inspect('van'), matte('van'), never(blue('van')), never(coating_test('van')), never(glossy('van')), paint_test('van')])
```

## What the proof establishes

All three inspections are certain. Naming a specific test would go beyond
the evidence. A green and matte car needs no coating test, whether it is the
Beetle or the van. The truck has no coating test in any rule, so it does
not appear there.

For the truck, both checks of a pair follow from the same colour and finish.
In every case with a green truck one complete pair is present.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-conditional.jsonld
node bin/eyemind.js --explain examples/beetle-conditional.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-conditional.jsonld
```

Swap thickness and adhesion between the two finishes of the truck. Each
finish still calls for two checks, but neither gives a complete pair. Only
the truck’s inspection is no longer certain.
