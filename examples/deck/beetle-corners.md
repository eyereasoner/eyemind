# Four corners of a Beetle

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-corners.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-corners.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-corners.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-corners.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-corners) · [Logic Markdown](https://eyereasoner.github.io/eyemind/examples/deck/beetle-corners-md)

## The question

A Beetle is green or blue, and matte or glossy. Nobody knows which. What
can we be sure of, and what would we have to look at the car for?

## Intuitive answer

That the car is new and must be inspected. An old car would be rusty, and this one is not, so it is new. And every
combination of colour and finish leads to an inspection. For the paint test we do have to go and look, because a green
and glossy car can do without.

## Historical background

Gerhard Gentzen's natural deduction of 1935 has a rule for reasoning from
"A or B": what follows from each of the two follows from the
disjunction. See the
[Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/entries/natural-deduction/).
In 1961 Martin Davis, George Logemann and Donald Loveland made the search
through such cases practical for a machine. Their
[procedure](https://en.wikipedia.org/wiki/DPLL_algorithm) first follows
every statement that leaves one possibility, and splits the problem in two
only when none is left. This example is decided in the same way.

That a statement can deny as well as assert is the starting point of
[RDF Surfaces](https://w3c-cg.github.io/rdfsurfaces/), which follows
Pat Hayes' 2009 lecture BLOGIC and the existential graphs of Charles
Sanders Peirce. A negative surface there says that what is on it is false.

## What we tell eyemind

A rule may conclude `or`, that at least one of several things holds, and
`never`, that something is false. The questions `certain` and `open_case`
ask about all cases together. Every corner of the table of colours and
finishes leads to an inspection, and two of them through a paint test.

```json
{
  "@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld",
  "@type": "Program",
  "comment": ["The Beetle is green or blue, and matte or glossy, and nobody knows which. Every combination of the two needs an inspection.", "It concludes what holds in every case, the inspection included, and shows a case without the paint test.", "Rules conclude alternatives with or and falsehood with never, and certain and open_case ask what holds in every case."],
  "statements": [
    {
      "@type": "Fact",
      "then": {"call": "car", "args": ["beetle"]}
    },

    {
      "comment": "At least one of the alternatives holds. The rules never say which.",
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [
        {"call": "green", "args": [{"@id": "var:Car"}]},
        {"call": "blue", "args": [{"@id": "var:Car"}]}
      ]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [
        {"call": "matte", "args": [{"@id": "var:Car"}]},
        {"call": "glossy", "args": [{"@id": "var:Car"}]}
      ]}
    },

    {
      "comment": "The four corners of the table each need an inspection. Two of them get there by a paint test.",
      "@type": "Rule",
      "and": [{"call": "green", "args": [{"@id": "var:Car"}]}, {"call": "matte", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "paint_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "blue", "args": [{"@id": "var:Car"}]}, {"call": "glossy", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "paint_test", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "paint_test", "args": [{"@id": "var:Car"}]}],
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
      "comment": "A denial says that something is false, which the absence of a fact does not.",
      "@type": "Fact",
      "then": {"call": "never", "args": [{"call": "rusty", "args": ["beetle"]}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "old", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "rusty", "args": [{"@id": "var:Car"}]}
    },
    {
      "@type": "Rule",
      "and": [{"call": "car", "args": [{"@id": "var:Car"}]}],
      "then": {"call": "or", "args": [
        {"call": "old", "args": [{"@id": "var:Car"}]},
        {"call": "new", "args": [{"@id": "var:Car"}]}
      ]}
    },

    {
      "comment": "What holds in every case, and which case leaves the paint test open?",
      "@type": "Query",
      "and": [{"call": "certain", "args": [{"@id": "var:What"}]}],
      "then": {"call": "certain", "args": [{"@id": "var:What"}]}
    },
    {
      "@type": "Query",
      "and": [{"call": "open_case", "args": [{"call": "paint_test", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}],
      "then": {"call": "open_case", "args": [{"call": "paint_test", "args": [{"@id": "var:Car"}]}, {"@id": "var:Case"}]}
    }
  ]
}
```

## What eyemind concludes

The checked answer terms

```js
certain(struct('new', 'beetle'))
certain(inspect('beetle'))
certain(never(old('beetle')))
certain(never(rusty('beetle')))
certain(car('beetle'))
open_case(paint_test('beetle'), [glossy('beetle'), green('beetle'), inspect('beetle'), never(blue('beetle')), never(matte('beetle')), never(paint_test('beetle'))])
```

The inspection is certain, although no single choice explains it. The car is
new, because an old one would be rusty and it is not. The last answer is a
case without a paint test: a green and glossy car.

## What the proof establishes

For each certain answer the proof assumes the opposite and shows that every
way of settling the alternatives ends in a contradiction. For the paint
test it holds a case that satisfies every rule, so the question is open,
which is more than failing to find an answer. The colour and the finish stay
unknown. The verdict is **checked**.

## Try it

```sh
node bin/eyemind.js examples/beetle-corners.jsonld
node bin/eyemind.js --explain examples/beetle-corners.jsonld
```

The explanation names the statements behind each answer. This is why the car
is new:

```text
Answer certain(struct('new', 'beetle')) [1]
  by considering every case
  because old('beetle') or struct('new', 'beetle') [2]
    Rule in examples/beetle-corners.jsonld, statement 11 (clause 11)
    because car('beetle') [3]
      Fact in examples/beetle-corners.jsonld, statement 1 (clause 1)
  because rusty('beetle') or never(old('beetle')) [4]
    Rule in examples/beetle-corners.jsonld, statement 10 (clause 19)
  because never(rusty('beetle')) [5]
    Fact in examples/beetle-corners.jsonld, statement 9 (clause 9)
```

Remove the rule for a blue and matte car. The inspection is no longer
certain. Ask `open_case` about `inspect` to see which car escapes it.
