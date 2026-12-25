# Beetle and two finishes

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-propagation.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-propagation.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-propagation.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-propagation.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-propagation)

## The question

What can we say about the finish if green means matte and blue means glossy?

## Historical background

J. A. Robinson described machine deduction by resolution in 1965.
The example uses the ground rule in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) twice, passing from a pair
of colours to a pair of finishes.

## What we tell eyemind

Read each implication as a pair. Green implies matte means either
green is excluded or the finish is matte. Resolve this against green
or blue to obtain matte or blue. The other implication replaces blue
with glossy.

The program below supplies the facts and questions. The second file
contains the [rules shared by all seven examples](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "A colour choice implies a new choice between two finishes without settling either one. Run with shared/binary-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "green", "matte"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "blue", "glossy"]}},
    {
      "@type": "Query",
      "and": [
        {"call": "either", "args": ["beetle", "matte", "glossy"]}
      ],
      "then": {"call": "either", "args": ["beetle", "matte", "glossy"]}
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
either('beetle', 'matte', 'glossy')
```

## What the proof establishes

The pair is established. The second query asks for individual properties
and has no answers. Either finish could occur alone, and the rules
allow both.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-propagation.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-propagation.jsonld examples/shared/binary-cases.jsonld
```

Change glossy to matte in the implication. The individual finish matte now follows.
