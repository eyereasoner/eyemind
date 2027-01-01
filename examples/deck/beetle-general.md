# Beetle and two guarantees

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-general.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-general.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-general.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-general.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-general) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-general-md)

## The question

Can we tell whether the Beetle is beautiful and visible without knowing its colour?

## Intuitive answer

Yes, both. Whichever colour it has, the road leads to beautiful and to visible. Only the roads differ. It is like two
paths up the same hill: you need not know which one somebody took to know where they arrive. "Nice" is another matter,
because only the green path passes there.

## Historical background

Gentzen’s natural deduction in 1935 gave disjunction an elimination
rule. A conclusion reached from both alternatives survives the split.
The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes these rules. Here the two routes to beauty
even have different lengths.

## What we tell eyemind

One rule says that every car is green or blue. Green implies nice, which
implies beautiful. Blue implies beautiful directly, and both colours imply
visible. The question `certain` asks what holds whichever colour it is.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["Both colours guarantee beauty and visibility through different chains of properties.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

  "statements": [
    {"@type": "Fact", "then": {"call": "car", "args": ["beetle"]}},

    {
      "comment": "One of the two holds, and nobody says which.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "blue", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "Green reaches beauty through nice, and blue reaches it directly.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "nice", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "nice", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "beautiful", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "beautiful", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "visible", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "visible", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "nice", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "nice", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(beautiful('beetle'))
certain(visible('beetle'))
certain(car('beetle'))
open_case(nice('beetle'), [beautiful('beetle'), blue('beetle'), never(green('beetle')), never(nice('beetle')), visible('beetle')])
```

## What the proof establishes

Both routes end at beautiful, and both colours lead to visible. Nice needs
green, so it stays open, and the last answer shows why. A blue car is
beautiful and visible without being nice.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-general.jsonld
node bin/eyemind.js --explain examples/beetle-general.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-general.jsonld
```

Remove the rule from nice to beautiful. Visibility is still certain, and
beauty no longer is.
