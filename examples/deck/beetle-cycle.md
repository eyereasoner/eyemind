# Beetle and a loop

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-cycle.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-cycle.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-cycle.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-cycle.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-cycle) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-cycle-md)

## The question

Can circular implications manufacture a fact?

## Intuitive answer

No. "It is large because it is heavy, and heavy because it is large" gives no reason for either. Two people who only
vouch for each other do not convince anyone. A chain that starts at something known does work: green or blue, the car
ends up visible.

## Historical background

[Krom’s 1967 procedure](https://en.wikipedia.org/wiki/2-satisfiability) for binary clauses repeatedly combines implications.
It stops when no new clause is available. The two loops here illustrate
why revisiting a link need not add a new fact.

## What we tell eyemind

Green implies bright and bright implies green. Bright and blue each imply
visible. A second loop connects large and heavy, and nothing else leads to
either one.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["A loop passes on a guarantee while an unrelated loop establishes no property.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

  "statements": [
    {"@type": "Fact", "then": {"call": "car", "args": ["beetle"]}},

    {
      "comment": "One of the two holds, and nobody says which.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "blue", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "This loop is reached from a colour.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "bright", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "bright", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "green", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "bright", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "visible", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "visible", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "Nothing leads into this loop.",
      "@type": "Rule",
      "and": [{"call": "large", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "heavy", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "heavy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "large", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "bright", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "bright", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(visible('beetle'))
certain(car('beetle'))
open_case(bright('beetle'), [blue('beetle'), never(bright('beetle')), never(green('beetle')), visible('beetle')])
```

## What the proof establishes

Green reaches visible through bright and blue reaches it directly. Large
and heavy support only each other. No rule can establish either one, so
`certain` has no answer about them. Bright is open, since a blue
car need not be bright.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-cycle.jsonld
node bin/eyemind.js --explain examples/beetle-cycle.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-cycle.jsonld
```

Remove the rule from bright to visible. The loop cannot replace that
missing link, and visible is no longer certain.
