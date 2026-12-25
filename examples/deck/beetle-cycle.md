# Beetle and a loop

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle)

## The question

Can circular implications manufacture a fact?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

Green implies bright and bright implies green. Bright and blue each
imply visible. A second loop connects large and heavy without any fact
to establish either one.

The program below supplies the facts and questions. The second file
contains the [rules shared by all seven examples](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "A loop passes on a guarantee while an unrelated loop establishes no property. Run with shared/binary-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "either", "args": ["beetle", "green", "blue"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "green", "bright"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "bright", "green"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "bright", "visible"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "blue", "visible"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "large", "heavy"]}},
    {"@type": "Fact", "then": {"call": "leads", "args": ["beetle", "heavy", "large"]}},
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
holds('beetle', 'visible')
```

## What the proof establishes

Both colours support visibility. Neither loop supplies its own
starting fact, so the only single property returned is visible.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-cycle.jsonld examples/shared/binary-cases.jsonld
```

Remove the link from bright to visible. The loop cannot replace that missing link.
