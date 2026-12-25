# Beetle and a recovered conclusion

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-covered.jsonld) · [Pairs](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Covered cases](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/covered-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-covered.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-covered.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-covered.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered)

## The question

Can we recover the missing conclusion without choosing a colour or a finish?

## Historical background

Gentzen’s natural deduction in 1935 gave a rule for reasoning by cases.
A premise common to both cases can remain in force while we examine
each alternative. Here we keep the colour fixed as we consider the
two finishes, then use the resulting implication for each colour.
[Automated Reasoning, Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/reasoning-automated/)

## What we tell eyemind

The facts and questions are exactly those of [the missing conclusion](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit).
Every cell in the table gives the same requirement.

| Colour | Matte | Glossy |
| --- | --- | --- |
| Green | Inspection | Inspection |
| Blue | Inspection | Inspection |

Read across the green row. Either finish requires inspection if the
car is green. Record that implication and do the same for blue. The
original rules can now use the colour pair to establish inspection.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "The same facts and questions as beetle-limit. Both finishes require inspection for each colour. The extra rules derive inspection without guessing a colour or finish. Run with shared/binary-cases.jsonld and shared/covered-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "matte", "glossy"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "green", "matte", "inspect"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "green", "glossy", "inspect"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "blue", "matte", "inspect"]}},
    {"@type": "Fact", "then": {"call": "joint", "args": ["beetle", "blue", "glossy", "inspect"]}},
    {
      "@type": "Query",
      "and": [
        {"call": "not", "args": [{"call": "holds", "args": ["beetle", "inspect"]}]},
        {"call": "not", "args": [{"call": "holds", "args": ["beetle", {"call": "denied", "args": ["inspect"]}]}]}
      ],
      "then": {"call": "unresolved", "args": ["beetle", "inspect"]}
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
holds('beetle', 'inspect')
```

## What the proof establishes

The 34 steps establish inspection and leave the colour and finish
open. The query that reports an unresolved question has no answer
because inspection is now established.

The verdict is **checked**. The second and third files supply the
[shared rules](https://eyereasoner.github.io/eyemind/BOOK#81-either-way) used in the proof.

## Try it

```sh
node bin/eyemind.js examples/beetle-covered.jsonld examples/shared/binary-cases.jsonld examples/shared/covered-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-covered.jsonld examples/shared/binary-cases.jsonld examples/shared/covered-cases.jsonld
```

Delete just the blue and glossy condition. A blue glossy car could
then escape inspection. The answer returns to `unresolved`.
