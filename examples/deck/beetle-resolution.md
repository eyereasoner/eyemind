# Beetle and explicit exclusions

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-resolution.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-resolution.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-resolution.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-resolution.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-resolution) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-resolution-md)

## The question

How does ruling out beauty settle two successive choices?

## Intuitive answer

By crossing things out, as a detective does. The car is not beautiful. Blue cars are, so it is not blue, and then it
must be green. A green car is nice or pretty. Pretty cars are beautiful too, so it is not pretty, and then it must be
nice. One "no" settles both choices.

## Historical background

The resolution principle described by Robinson in 1965 also works
when one premise contains a single literal. The account in [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/)
explains why removing the complementary pair leaves a valid conclusion.
Here that step applies to colours and then to qualities.

## What we tell eyemind

Blue and pretty each imply beautiful, and a statement with `never` says that
the Beetle is not beautiful. That is more than leaving beauty out. It rules
out whatever would lead there. A green car is nice or pretty.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["An explicit exclusion eliminates blue and then pretty, leaving green and nice.", "Rules conclude alternatives with or and falsehood with never, and certain asks what holds in every case."],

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
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "nice", "args": [{"@id": "var:Car"}]}, {"call": "pretty", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "Two properties would make the car beautiful, and it is not.",
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "beautiful", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "pretty", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "beautiful", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Fact",
      "then": {"call": "never", "args": [{"call": "beautiful", "args": ["beetle"]}]}
    },

    {
      "comment": "What holds in every case?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(green('beetle'))
certain(nice('beetle'))
certain(never(blue('beetle')))
certain(never(pretty('beetle')))
certain(never(beautiful('beetle')))
certain(car('beetle'))
```

## What the proof establishes

Blue and pretty would both make the car beautiful, so neither holds. Not blue
leaves green, and green without pretty leaves nice. Without the denial, the
lack of a proof of beauty would rule out nothing.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-resolution.jsonld
node bin/eyemind.js --explain examples/beetle-resolution.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-resolution.jsonld
```

Delete the statement with `never`. The colour and the quality are both open
again.
