# Beetle and the missing corner

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-limit.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-limit.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-limit.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-limit.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-limit-md)

## The question

Three of the four combinations of colour and finish require an inspection.
Must we inspect the car now? If not, which car would escape?

## Intuitive answer

No, we need not. Three doors lead to the inspection, but there is a fourth: a blue and glossy car walks past. One such
car is enough to say that the inspection is not certain, and eyemind shows it to us.

## Historical background

The survey [Automated Reasoning](https://plato.stanford.edu/entries/reasoning-automated/) describes how a program can look for a proof and
for a counterexample. The [procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) that Martin Davis, George Logemann and
Donald Loveland introduced in 1961 settles one property at a time. When it ends
without a contradiction, the properties it settled describe an example.
Here that example is the car we were missing.

## What we tell eyemind

There are two colours and two finishes, and nobody says which this car has.
Three rules require an inspection. No rule mentions a car that is both blue
and glossy. We ask whether the inspection is certain, and also for a case
in which it is not needed.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["Three of the four combinations lead to an inspection, and the open case names the car that escapes.", "Rules conclude alternatives with or, and certain asks what holds in every case."],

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
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [{"call": "matte", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}]}
    },

    {
      "comment": "There is no rule for a blue and glossy car.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "inspect", "args": [{"@id": "var:Car"}]}
    },

    {
      "comment": "What holds in every case, and which case leaves a question open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "inspect", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(car('beetle'))
open_case(inspect('beetle'), [blue('beetle'), glossy('beetle'), never(green('beetle')), never(inspect('beetle')), never(matte('beetle'))])
```

## What the proof establishes

The inspection is open. The answer is a car that satisfies every rule and
needs no inspection, blue and glossy. That says more than the lack of a
proof, because the checker has followed the rules for that very car.

The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-limit.jsonld
node bin/eyemind.js --explain examples/beetle-limit.jsonld
node bin/eyemind.js --prove-and-check examples/beetle-limit.jsonld
```

Add the fourth rule, for a blue and glossy car. The inspection becomes
certain, as in
[all four corners](https://eyereasoner.github.io/eyemind/examples/deck/beetle-covered).
