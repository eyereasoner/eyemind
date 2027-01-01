# Expression evaluation

*Working out (2 × 3) + (10 − 4), and showing every intermediate result.*

[expression-eval.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/expression-eval.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/expression-eval.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/expression-eval.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/expression-eval.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=expression-eval)

---

## The question

A formula like **(2 × 3) + (10 − 4)** is really a little tree: the `+` at the
top, a multiplication and a subtraction below it, and plain numbers at the
bottom. Spreadsheets and calculators work through such trees all the time.

```text
          total (+)
         /         \
  product (×)   difference (−)
    /    \         /     \
   2      3      10       4
```

**What is the value of this formula, and can we see how each part was
computed?**

---

## Intuitive answer

It is 12. Start at the bottom of the tree: 2 × 3 is 6, and 10 − 4 is 6 as well. Each answer moves up one branch, and
at the top 6 + 6 remains. Every part waits for the parts below it.

---

## Historical background

John McCarthy described Lisp in "Recursive Functions of Symbolic Expressions
and Their Computation by Machine, Part I" (*Communications of the ACM*,
1960), where programs are themselves lists and a function eval evaluates
them. McCarthy meant that eval for reading, but Steve Russell compiled it
into IBM 704 machine code and so had a working Lisp interpreter. The
evaluator here follows the same recursive pattern: a node's value is found
by first evaluating its children.
[Lisp (programming language), Wikipedia](https://en.wikipedia.org/wiki/Lisp_(programming_language))

---

## What we tell eyemind

A Logic Script file is a JSON-LD document with a list of `statements`, each with a
`@type` that says what kind of statement it is. Every part of the formula
gets a name, called a **node**. These are the facts, numbered 1 to 8:

```json
{
  "@type": "Fact",
  "comment": "the leaves: literal(Node, Number)",
  "then": { "call": "literal", "args": ["n2", 2] }
},
{ "@type": "Fact", "then": { "call": "literal", "args": ["n3", 3] } },
{ "@type": "Fact", "then": { "call": "literal", "args": ["n10", 10] } },
{ "@type": "Fact", "then": { "call": "literal", "args": ["n4", 4] } },
{
  "@type": "Fact",
  "comment": "the inner nodes: expression(Node, Operation, Left, Right)",
  "then": { "call": "expression", "args": ["product", "mul", "n2", "n3"] }
},
{
  "@type": "Fact",
  "then": { "call": "expression", "args": ["difference", "sub", "n10", "n4"] }
},
{
  "@type": "Fact",
  "then": { "call": "expression", "args": ["total", "add", "product", "difference"] }
},
{ "@type": "Fact", "then": { "call": "root", "args": ["example", "total"] } },
```

A `Fact` states its `then` as true: a `call` names a relation and its `args`
are its arguments. `product` multiplies `n2` and `n3`; `difference`
subtracts `n4` from `n10`; `total` adds those two. The formula called
`example` starts at `total`.

Then the rules, numbered 9 to 14. The first two say how to find a node's
value:

```json
{
  "@type": "BackwardRule",
  "comment": "A node's value is its literal, or its operation applied to its children's values.",
  "and": [{ "call": "literal", "args": [{ "@id": "var:Node" }, { "@id": "var:Value" }] }],
  "then": { "call": "value", "args": [{ "@id": "var:Node" }, { "@id": "var:Value" }] }
},
{
  "@type": "BackwardRule",
  "and": [
    {
      "call": "expression",
      "args": [
        { "@id": "var:Node" },
        { "@id": "var:Operation" },
        { "@id": "var:Left" },
        { "@id": "var:Right" }
      ]
    },
    { "call": "value", "args": [{ "@id": "var:Left" }, { "@id": "var:L" }] },
    { "call": "value", "args": [{ "@id": "var:Right" }, { "@id": "var:R" }] },
    {
      "call": "calculate",
      "args": [
        { "@id": "var:Operation" },
        { "@id": "var:L" },
        { "@id": "var:R" },
        { "@id": "var:Value" }
      ]
    }
  ],
  "then": { "call": "value", "args": [{ "@id": "var:Node" }, { "@id": "var:Value" }] }
},
```

`{ "@id": "var:Node" }`, `var:Value`, `var:L` and the like are
**variables**: blanks that stand for whatever fits, the same value wherever a
statement repeats them. A `BackwardRule` is used on demand: when eyemind
needs its `then`, it tries to show every goal of its `and`, in order. Rule
9: a number node's value is its number. Rule 10: an expression node's value
is found by evaluating its left and right children, then calculating.

The next three rules, one per operation name, say what each operation
means; the one for `add` reads:

```json
{
  "@type": "BackwardRule",
  "comment": "One clause per operation name.",
  "and": [
    {
      "call": "is",
      "args": [
        { "@id": "var:Value" },
        { "call": "add", "args": [{ "@id": "var:L" }, { "@id": "var:R" }] }
      ]
    }
  ],
  "then": {
    "call": "calculate",
    "args": ["add", { "@id": "var:L" }, { "@id": "var:R" }, { "@id": "var:Value" }]
  }
},
…
```

An `is` call is eyemind's arithmetic: it computes its second argument, here
the term `add` of L and R, and makes its first, `var:Value`, the result.
Rules 12 and 13 do the same with `sub`, which subtracts, and `mul`, which
multiplies.

The last rule and the question:

```json
{
  "@type": "Rule",
  "and": [
    { "call": "root", "args": [{ "@id": "var:Name" }, { "@id": "var:Node" }] },
    { "call": "value", "args": [{ "@id": "var:Node" }, { "@id": "var:Value" }] }
  ],
  "then": { "call": "result", "args": [{ "@id": "var:Name" }, { "@id": "var:Value" }] }
},
{
  "@type": "Query",
  "and": [{ "call": "result", "args": [{ "@id": "var:Name" }, { "@id": "var:Value" }] }],
  "then": { "call": "result", "args": [{ "@id": "var:Name" }, { "@id": "var:Value" }] }
}
```

Rule 14 is a **forward rule**, a `Rule`: once the root node of a formula has
a value, it records that as the formula's result. The `Query` asks for every
`result` and reports each answer as its `then` term.

Rule 10 uses itself on the children. This is **recursion**: the same rule
applied to smaller and smaller pieces until it reaches plain numbers.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
result('example', 12)
```

(2 × 3) + (10 − 4) = 6 + 6 = **12**.

---

## The proof, line by line

`eyemind --proof` writes down how it reached the answer. This is the complete
proof:

```js
// Answers: each instance of a query() that holds.
result('example', 12)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(result('example', 12), clause(14), {Name: 'example', Node: 'total', Value: 12}, [root('example', 'total'), value('total', 12)])

// Certificate: the derived facts and every answer of each call the questions make.
derived(result(A, B), [result('example', 12)])
called(result(A, B), [result('example', 12)])
called(value('total', C), [value('total', 12)])
called(value('product', D), [value('product', 6)])
called(value('n2', E), [value('n2', 2)])
called(value('n3', F), [value('n3', 3)])
called(calculate('mul', 2, 3, G), [calculate('mul', 2, 3, 6)])
called(value('difference', H), [value('difference', 6)])
called(value('n10', I), [value('n10', 10)])
called(value('n4', J), [value('n4', 4)])
called(calculate('sub', 10, 4, K), [calculate('sub', 10, 4, 6)])
called(calculate('add', 6, 6, L), [calculate('add', 6, 6, 12)])
```

It has three parts:

- **The claim**: the one answer the proof is about.
- **The step**: `result` is concluded by a forward rule, so its one fact has
  a step. It reads `step(what, by which clause, with which values, using
  what)`: *the formula `example` is 12, by rule 14 (the 14th clause of the
  program), with `Node` = total and `Value` = 12, because the root of
  `example` is `total` and `total` is 12.*
- **The certificate**: the **listing** `derived(result(A, B), [...])` says
  that `result('example', 12)` is every `result` fact the forward rules
  derived. Each **call table** `called(Call, Answers)` says that a call made
  while answering the question has exactly these answers.

Read the call tables as sentences, top down through the tree:

1. *Asking for any `result` gives exactly `result('example', 12)`.*
2. *Asking for the value of `total` gives exactly 12.* Rule 10 asks this
   while firing rule 14.
3. *`product` is 6*, by rule 10: it multiplies `n2` and `n3`.
4. –5. *`n2` is 2 and `n3` is 3*, by rule 9 from their numbers.
6. *Multiplying 2 and 3 gives 6*, by rule 13.
7. –10. *`difference` is 6*: `n10` is 10, `n4` is 4, and subtracting 4 from
   10 gives 6, by rule 12.
11. *Adding 6 and 6 gives 12*, by rule 11.

The facts of the tree (`literal`, `expression`, `root`) need no table: the
checker reads them from the program. The calculations 2 × 3, 10 − 4 and
6 + 6 are not written down at all: the checker computes them itself.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers the question
by applying the program's rules one level at a time, taking the answer of
every inner call from its table and computing every calculation itself, and
checks each table it consults the same way, so a wrong table shows up as a
disagreement. It requires the listing to be closed under the forward rule and
replays the step: rule 14 is run again from no bindings, and must give
`result('example', 12)`. A step, table or listing the check does not use
fails it. This is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
result('example', 12)

verdict('checked')
```

The verdict is **checked**: the formula's value 12 follows from the program,
and it is every answer of the question. Had the proof claimed
`result('example', 13)`, or left the answer out, the report would list each
`failure(...)` and end with `verdict(failed(N))`.

---

## Try it

```sh
eyemind examples/expression-eval.jsonld
eyemind --proof examples/expression-eval.jsonld
eyemind -c examples/expression-eval.jsonld
eyemind --check-proof examples/proof/expression-eval.jsonld examples/expression-eval.jsonld
```

Or open it in the [playground](https://eyereasoner.github.io/eyemind/playground/#example=expression-eval).

Change the `args` of the `literal` fact for `n4` from `["n4", 4]` to
`["n4", 1]` and run again: the difference becomes 9 and the answer
`result('example', 15)`. Change `"add"` to `"mul"` in the `total` node: the answer becomes
`result('example', 36)`. Change it to `"div"` instead: no rule says what
`div` means, so eyemind reports no answers.

---

## Takeaway

Even simple arithmetic is a chain of small steps. When each intermediate
result is written down and rechecked, a wrong input is easy to find, and a right answer is
easy to trust.
