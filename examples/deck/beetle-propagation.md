# Beetle and two finishes

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-propagation-md)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Intuitive answer

That there is one, but not which. A green car is matte and a blue one is glossy, so one unknown turns into another.
What both finishes share is certain all the same: the car is varnished.

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) explains his rule. Here two implications turn a pair of
colours into a pair of finishes.

## What we tell eyemind

Green implies matte and blue implies glossy. Neither finish is certain, but
one of them must hold. To ask about the two together, give what they have
in common a name. A matte car is varnished and so is a glossy one.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["A colour choice implies a new choice between two finishes without settling either one.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

  "statements": [
    {"@type": "Fact", "then": {"call": "car", "args": ["beetle"]}},

    {
      "comment": "One of the two holds, and nobody says which.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "blue", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "Each colour comes with its own finish.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "matte", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "glossy", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "Either finish makes the car varnished.",
      "@type": "Rule",
      "and": [{"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "varnished", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "varnished", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "glossy", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "glossy", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(varnished('beetle'))
certain(car('beetle'))
open_case(matte('beetle'), [blue('beetle'), glossy('beetle'), never(green('beetle')), never(matte('beetle')), varnished('beetle')])
open_case(glossy('beetle'), [green('beetle'), matte('beetle'), never(blue('beetle')), never(glossy('beetle')), varnished('beetle')])
```

## What the proof establishes

The car is certainly varnished. Each finish alone is open, and for each the
answer describes a car without it. The matte one is green and the glossy one
is blue.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation.jsonld
node bin/eyemind.js --explain examples/beetle-propagation.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-propagation.jsonld
```

Add a rule that makes a blue car matte as well. The matte finish is now
certain.
