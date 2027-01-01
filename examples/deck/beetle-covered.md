# Beetle and all four corners

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered-md)

## The question

Every combination of colour and finish now requires an inspection. Can we
settle the question without choosing a colour or a finish?

## Intuitive answer

Yes. Try to find a car that escapes: green and matte, green and glossy, blue and matte, blue and glossy. Each of them
has to be inspected, and there is no fifth. So the inspection is certain, and nobody needs to look at the car.

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. One can keep the colour fixed while looking at the
two finishes, and then do the same for the other colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

This is the program of [the missing corner](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit) with one more rule.
Every cell in the table gives the same requirement.

| Colour | Matte | Glossy |
| --- | --- | --- |
| Green | Inspection | Inspection |
| Blue | Inspection | Inspection |

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["Every combination of colour and finish leads to an inspection, which is certain although both stay open.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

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
      "then": {"call": "or", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "Every colour and every finish.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(inspect('beetle'))
certain(car('beetle'))
open_case(green('beetle'), [blue('beetle'), never(green('beetle'))])
```

## What the proof establishes

The proof supposes that no inspection is needed. With each of the four rules
that excludes one combination of colour and finish. No combination is left,
so the inspection is certain and the second question has no answer. The
colour stays open.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered.jsonld
node bin/eyemind.js --explain examples/beetle-covered.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-covered.jsonld
```

Delete just the rule for a blue and glossy car. That car escapes the
inspection, and the question is open again.
