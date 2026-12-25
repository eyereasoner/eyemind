# Beetle and 256 cars

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-independent.jsonld) · [Shared rules](https://github.com/eyereasoner/eyemind/blob/main/examples/shared/binary-cases.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-independent.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-independent.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-independent.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-independent)

## The question

How much work is recorded when the same uncertainty occurs on 256 cars?

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) showed how binary clauses can be processed by combining
pairs. This fleet illustrates a further simplification. Facts about
different cars have no common proposition on which to resolve.

## What we tell eyemind

Number the cars from 1 to 256. Give each a colour pair and two
implications. The subject in every shared rule must agree throughout
the rule, so a colour of car 7 cannot affect car 8.

The program below supplies the facts and questions. The second file
contains the [rules shared by all seven examples](https://eyereasoner.github.io/eyemind/BOOK#81-either-way).

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": "Each of 256 cars needs inspection regardless of its colour, with a separate pair per car. Run with shared/binary-cases.jsonld.",

  "statements": [
    {"@type": "Fact", "then": {"call": "car", "args": [1]}},
    {
      "@type": "Rule",
      "comment": "Number the cars from 1 through 256.",
      "and": [
        {"call": "car", "args": [{"@id": "var:I"}]},
        {"call": "lt", "args": [{"@id": "var:I"}, 256]},
        {"call": "is", "args": [{"@id": "var:J"}, {"call": "add", "args": [{"@id": "var:I"}, 1]}]}
      ],
      "then": {"call": "car", "args": [{"@id": "var:J"}]}
    },
    {
      "@type": "Rule",
      "and": [
        {"call": "car", "args": [{"@id": "var:I"}]}
      ],
      "then": {"call": "either", "args": [{"@id": "var:I"}, "green", "blue"]}
    },
    {
      "@type": "Rule",
      "and": [
        {"call": "car", "args": [{"@id": "var:I"}]}
      ],
      "then": {"call": "leads", "args": [{"@id": "var:I"}, "green", "inspect"]}
    },
    {
      "@type": "Rule",
      "and": [
        {"call": "car", "args": [{"@id": "var:I"}]}
      ],
      "then": {"call": "leads", "args": [{"@id": "var:I"}, "blue", "inspect"]}
    },
    {
      "@type": "Query",
      "and": [
        {"call": "holds", "args": [{"@id": "var:I"}, {"@id": "var:IProperty"}]}
      ],
      "then": {"call": "holds", "args": [{"@id": "var:I"}, {"@id": "var:IProperty"}]}
    }
  ]
}
```

## What eyemind concludes

Three of the 256 checked answers

```js
holds(1, 'inspect')
holds(128, 'inspect')
holds(256, 'inspect')
```

## What the proof establishes

Every car requires inspection. No colour is chosen. The saved report
counts 3,840 steps for 256 claims. At fleet sizes 1, 8, 16, 32, 64,
128 and 256 the checker verifies 15 steps per car. This measures the
number of recorded steps for these rules. It says nothing about the
time needed for arbitrary inputs. Choosing exactly one colour per car
would already give 2²⁵⁶ assignments. Inclusive or also permits both.

The verdict is **checked** for the questions under these rules.

## Try it

```sh
node bin/eyemind.js examples/beetle-independent.jsonld examples/shared/binary-cases.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-independent.jsonld examples/shared/binary-cases.jsonld
```

Change the upper bound to 8. The result contains eight inspections.
