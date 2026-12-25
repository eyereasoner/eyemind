# Beetle and the missing conclusion

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit)

## The question

What happens when the reasoner needs two independent choices at once?

## Historical background

The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) discusses the trade-off between the power of
an inference system and its cost. Robinson’s resolution rule can
produce longer clauses. Here the shared theory deliberately keeps
only single literals and pairs as new conclusions.

## What we tell eyemind

There are two colours and two finishes. Every colour and finish
combination requires inspection. The pairs have no common alternative.
A complete case analysis would first show that green implies inspection
using both finishes, then repeat that argument for blue.

The program below supplies the facts and questions. The second file
contains the [shared rules for pairs](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Two independent choices cover all four routes to inspection but binary propagation misses the conclusion. Run with shared/binary-cases.jsonld.",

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

The checked answer terms

```js
ls_result(unresolved('beetle', 'inspect'))
```

## What the proof establishes

The output says `unresolved`. The two absence tests establish that
neither inspection nor its explicit denial occurs in the bounded closure.
They say nothing about whether inspection holds in reality. In fact,
all nine satisfying assignments require it. Each pair allows three
nonempty selections, and every selection of a colour and a finish
activates a joint rule. The test suite checks those assignments separately.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-limit.jsonld examples/shared/binary-cases.jsonld
```

Add the fact `holds(beetle, green)` using the JSON-LD call form. The remaining finish pair now suffices to derive inspection.

Keep all the facts as they are and add the [extra rules for covered cases](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered).
The same question now returns inspection. The [book](https://eyereasoner.github.io/eyemind/BOOK#81-either-way) gives the command.
