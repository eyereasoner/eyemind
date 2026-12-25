# Beetle and explicit exclusions

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution)

## The question

How does ruling out beauty settle two successive choices?

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

Blue and pretty each imply beautiful. The fact denying beauty rules
both out. Green follows from green or blue. Its fork gives nice or
pretty. Only nice remains possible in that pair.

The program below supplies the facts and questions. The second file
contains the [rules shared by all seven examples](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "An explicit exclusion eliminates blue and then pretty, leaving green and nice. Run with shared/binary-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "fork", "args": ["beetle", "green", "nice", "pretty"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "blue", "beautiful"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "pretty", "beautiful"]}},
    {"@type": "Fact", "then": {"call": "holds", "args": ["beetle", {"call": "denied", "args": ["beautiful"]}]}},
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
holds('beetle', denied('beautiful'))
holds('beetle', denied('blue'))
holds('beetle', denied('pretty'))
holds('beetle', 'green')
holds('beetle', 'nice')
```

## What the proof establishes

The negative facts have explicit support. The failure to establish
beauty alone would give no reason to reject either blue or pretty.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-resolution.jsonld examples/shared/binary-cases.jsonld
```

Delete the denial of beauty. The query now has no single property to return.
