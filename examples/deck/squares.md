# Squares

*A forward rule binds a square by arithmetic, then concludes a relation.*

[squares.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/squares.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/squares.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/squares.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/squares.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=squares)

## The question

The supplied integers are −3, 0 and 4. What is the square of each? The rule
computes a square for each supplied integer; it does not enumerate the
integers.

## Intuitive answer

They are 9, 0 and 16. Multiply each number by itself. Minus three times minus three is *plus* nine: two turns around
and you face the same way as before. The rule waits for a number, and it does its work once for each one that comes
in.

## Historical background

Babylonian scribes worked with pre-calculated tables, among them tables of
squares, which could also be read in reverse to find square roots. Most
recovered Babylonian clay tablets date from 1800 to 1600 BC. A table lists
the squares of a whole range of numbers; the rule here computes a square
only for each integer it is given.
[Babylonian mathematics](https://en.wikipedia.org/wiki/Babylonian_mathematics)

## What we tell eyemind

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. Three facts, one forward
rule and a query:

```json
{ "@type": "Fact", "then": { "call": "integer", "args": [-3] } },
{ "@type": "Fact", "then": { "call": "integer", "args": [0] } },
{ "@type": "Fact", "then": { "call": "integer", "args": [4] } },
{
  "@type": "Rule",
  "comment": "The integer facts supply X; the calculation supplies Y for the conclusion.",
  "and": [
    { "call": "integer", "args": [{ "@id": "var:X" }] },
    {
      "call": "is",
      "args": [
        { "@id": "var:Y" },
        { "call": "mul", "args": [{ "@id": "var:X" }, { "@id": "var:X" }] }
      ]
    }
  ],
  "then": { "call": "square", "args": [{ "@id": "var:Y" }, { "@id": "var:X" }] }
},
{
  "@type": "Query",
  "and": [{ "call": "square", "args": [{ "@id": "var:Y" }, { "@id": "var:X" }] }],
  "then": { "call": "square", "args": [{ "@id": "var:Y" }, { "@id": "var:X" }] }
}
```

A `Fact` states its `then` as true: a `call` names a relation and its `args`
are its arguments, here JSON integers. The `Rule` concludes its `then`
whenever all the goals of its `and` hold; `{ "@id": "var:X" }` and
`{ "@id": "var:Y" }` are variables. Its `is` call evaluates the product
`mul` of `X` with itself and binds `Y`, so the conclusion is ground. The
`Query` reports every `square(Y, X)` that holds. In Logical English, with
the templates `*a number* is an integer` and `*a number* is the square of
*a number*`, the same rule reads
`a number Y is the square of a number X if X is an integer and Y = X * X.`

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
square(9, -3)
square(0, 0)
square(16, 4)
```

## What the proof establishes

The saved proof is **checked** against the program. It establishes each
square from the supplied facts and the rule, with exact integer
multiplication.

## Try it

```sh
node bin/eyemind.js examples/squares.jsonld
node bin/eyemind.js --check-proof examples/proof/squares.jsonld examples/squares.jsonld
```

Add an `integer` fact whose argument is
`{ "@value": "9007199254740993", "@type": "xsd:integer" }`: its square,
81129638414606699710187514626049, is computed exactly. An integer beyond
2^53 is written as an `xsd:integer` value in a Logic Script file: eyemind
rejects a JSON number that large, which reading JSON may already have
rounded. Logical English reads `9007199254740993` exactly as written.
