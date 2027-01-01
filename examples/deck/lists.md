# Lists

*Joining, squaring and adding up lists, one small step at a time.*

[lists.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/lists.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/lists.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/lists.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/lists.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=lists)

---

## The question

Lists are everywhere: a shopping list, a playlist, a row of numbers. Three
everyday jobs:

- **Join** `['a', 'b']` and `['c', 'd']` into one list.
- **Square** every number in `[1, 2, 3, 4]`.
- **Add up** `[1, 2, 3, 4]`.

eyemind has no special list commands for these.

**Can we define all three from scratch, and see every step eyemind takes?**

---

## Intuitive answer

Yes. A list is a first item and the rest. That is all you need. To add up a list, add the first number to the sum of
the rest. To square it, square the first and do the same with the rest. To join two lists, take the first item of the
one and join the rest. The empty list is where it stops.

---

## Historical background

Lisp, first implemented on the IBM 704 in the late 1950s, built lists
from cons cells of two pointers. Its `car` operation returns the first
element of a list and `cdr` the rest. The clauses here follow the same
split: one for the empty list, one for the first item and the rest.
[CAR and CDR](https://en.wikipedia.org/wiki/CAR_and_CDR)

---

## The idea: first item, then the rest

Every list is either *empty*, or a *first item followed by the rest*. The
program writes that as `{ "list": [{ "@id": "var:X" }], "tail": { "@id":
"var:Xs" } }`: `X` is the first item, `Xs` the rest. Answers and proofs
write the same list as `[X, ...Xs]`. For `[1, 2, 3, 4]`, `X` is 1 and `Xs`
is `[2, 3, 4]`.

So each job needs just two rules:

- what to do with an empty list, and
- what to do with the first item, after handling the rest the same way.

A rule that uses itself on a smaller piece is called *recursive*. Each time
the list gets one item shorter, until it is empty.

---

## What we tell eyemind

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. These are the six
statements that define the three jobs:

```json
{
  "@type": "Fact",
  "then": { "call": "append", "args": ["[]", { "@id": "var:Ys" }, { "@id": "var:Ys" }] }
},
{
  "@type": "BackwardRule",
  "and": [
    {
      "call": "append",
      "args": [{ "@id": "var:Xs" }, { "@id": "var:Ys" }, { "@id": "var:Zs" }]
    }
  ],
  "then": {
    "call": "append",
    "args": [
      { "list": [{ "@id": "var:X" }], "tail": { "@id": "var:Xs" } },
      { "@id": "var:Ys" },
      { "list": [{ "@id": "var:X" }], "tail": { "@id": "var:Zs" } }
    ]
  }
},
{
  "@type": "Fact",
  "comment": "Squaring preserves the list shape while computing one new value per item.",
  "then": { "call": "squares", "args": ["[]", "[]"] }
},
{
  "@type": "BackwardRule",
  "and": [
    {
      "call": "is",
      "args": [
        { "@id": "var:Y" },
        { "call": "mul", "args": [{ "@id": "var:X" }, { "@id": "var:X" }] }
      ]
    },
    { "call": "squares", "args": [{ "@id": "var:Xs" }, { "@id": "var:Ys" }] }
  ],
  "then": {
    "call": "squares",
    "args": [
      { "list": [{ "@id": "var:X" }], "tail": { "@id": "var:Xs" } },
      { "list": [{ "@id": "var:Y" }], "tail": { "@id": "var:Ys" } }
    ]
  }
},
{
  "@type": "Fact",
  "comment": "The empty list supplies zero; each recursive step adds one item.",
  "then": { "call": "sum", "args": ["[]", 0] }
},
{
  "@type": "BackwardRule",
  "and": [
    { "call": "sum", "args": [{ "@id": "var:Xs" }, { "@id": "var:Rest" }] },
    {
      "call": "is",
      "args": [
        { "@id": "var:Total" },
        { "call": "add", "args": [{ "@id": "var:X" }, { "@id": "var:Rest" }] }
      ]
    }
  ],
  "then": {
    "call": "sum",
    "args": [
      { "list": [{ "@id": "var:X" }], "tail": { "@id": "var:Xs" } },
      { "@id": "var:Total" }
    ]
  }
},
```

and the three questions:

```json
{
  "@type": "Query",
  "and": [
    {
      "call": "append",
      "args": [{ "list": ["a", "b"] }, { "list": ["c", "d"] }, { "@id": "var:Joined" }]
    }
  ],
  "then": {
    "call": "append",
    "args": [{ "list": ["a", "b"] }, { "list": ["c", "d"] }, { "@id": "var:Joined" }]
  }
},
{
  "@type": "Query",
  "and": [{ "call": "squares", "args": [{ "list": [1, 2, 3, 4] }, { "@id": "var:Squared" }] }],
  "then": { "call": "squares", "args": [{ "list": [1, 2, 3, 4] }, { "@id": "var:Squared" }] }
},
{
  "@type": "Query",
  "and": [{ "call": "sum", "args": [{ "list": [1, 2, 3, 4] }, { "@id": "var:Total" }] }],
  "then": { "call": "sum", "args": [{ "list": [1, 2, 3, 4] }, { "@id": "var:Total" }] }
}
```

- A `Fact` states its `then` as plainly true: joining the empty list to
  `Ys` gives `Ys`; the squares of nothing are nothing; the sum of nothing
  is 0. The string `"[]"` is the empty list.
- A `call` names a relation and its `args` are its arguments.
- A `BackwardRule` is a definition eyemind consults when a question needs
  its `then`; its `and` lists goals that must all hold.
- `{ "@id": "var:X" }`, `{ "@id": "var:Ys" }` or `{ "@id": "var:Total" }`
  are variables: placeholders that take whatever values make the rule fit.
- The `is` goal is a **built-in** calculation: it computes `mul` of X and X,
  X × X, and calls the result `Y`. `add` is addition.
- A `Query` asks a question and reports its `then` term, with its variable
  (`Joined`, `Squared` or `Total`) filled in.

In words: joining the list of `X` followed by `Xs` to `Ys` gives `X` followed by the join of `Xs`
and `Ys`. The squares of such a list are X × X followed by the squares of
the rest. The sum of such a list is X plus the sum of the rest.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
append(['a', 'b'], ['c', 'd'], ['a', 'b', 'c', 'd'])
squares([1, 2, 3, 4], [1, 4, 9, 16])
sum([1, 2, 3, 4], 10)
```

Each answer repeats the question with the blank filled in: the joined list is
`['a', 'b', 'c', 'd']`, the squares are `[1, 4, 9, 16]`, and the sum is 10.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each answer. This is the
complete proof:

```js
// Answers: each instance of a query() that holds.
append(['a', 'b'], ['c', 'd'], ['a', 'b', 'c', 'd'])
squares([1, 2, 3, 4], [1, 4, 9, 16])
sum([1, 2, 3, 4], 10)

// Certificate: the derived facts and every answer of each call the questions make.
called(append(['a', 'b'], ['c', 'd'], A), [append(['a', 'b'], ['c', 'd'], ['a', 'b', 'c', 'd'])])
called(append(['b'], ['c', 'd'], B), [append(['b'], ['c', 'd'], ['b', 'c', 'd'])])
called(append([], ['c', 'd'], C), [append([], ['c', 'd'], ['c', 'd'])])
called(squares([1, 2, 3, 4], D), [squares([1, 2, 3, 4], [1, 4, 9, 16])])
called(squares([2, 3, 4], E), [squares([2, 3, 4], [4, 9, 16])])
called(squares([3, 4], F), [squares([3, 4], [9, 16])])
called(squares([4], G), [squares([4], [16])])
called(squares([], H), [squares([], [])])
called(sum([1, 2, 3, 4], I), [sum([1, 2, 3, 4], 10)])
called(sum([2, 3, 4], J), [sum([2, 3, 4], 9)])
called(sum([3, 4], K), [sum([3, 4], 7)])
called(sum([4], L), [sum([4], 4)])
called(sum([], M), [sum([], 0)])
```

It has two parts:

- **The claims**: the three answers the proof is about.
- **The certificate**: one *call table* per call the three questions make,
  directly or inside another call's search. A table reads
  `called(call, answers)`: the call as it was made, with its open places
  shown as variables `A`, `B`, ..., and every answer it gave.

There are no steps. Steps record the firings of forward rules, and this
program has none: `append`, `squares` and `sum` are backward rules, so every
call is answered by its table, and the tables are checked against the rules
directly. The program's clauses are numbered 1 to 6 in the order they
appear: the empty `append` fact and its rule, the empty `squares` fact and
its rule, the empty `sum` fact and its rule.

Read the 13 tables as sentences. Joining:

1. *`['a', 'b']` joined to `['c', 'd']` gives exactly one list,
   `['a', 'b', 'c', 'd']`*.
2. *`['b']` joined to `['c', 'd']` gives exactly `['b', 'c', 'd']`*: the
   call rule 2 makes for the rest of the first list.
3. *`[]` joined to `['c', 'd']` gives exactly `['c', 'd']`*: fact 1.

Squaring:

4. *The squares of `[1, 2, 3, 4]` are exactly `[1, 4, 9, 16]`*.
5. to 8. *The squares of `[2, 3, 4]`, `[3, 4]`, `[4]` and `[]` are
   `[4, 9, 16]`, `[9, 16]`, `[16]` and `[]`*: rule 4 squares one item and
   calls itself on the rest, down to fact 3.

Adding up:

9. *The sum of `[1, 2, 3, 4]` is exactly 10*.
10. to 13. *The sums of `[2, 3, 4]`, `[3, 4]`, `[4]` and `[]` are 9, 7, 4
    and 0*: rule 6 sums the rest and adds the first item, down to fact 5.

Each answer works through its list one item per table, down to the empty
list.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself: it reads the clauses from
the program and confirms the proof against them in one procedure:

- **It answers the questions.** It expands each of the three queries one
  level against the program, with every inner call answered from its table.
  For `sum([1, 2, 3, 4], X)`, rule 6 calls `sum([2, 3, 4], Rest)`, answered
  from table 10 as 9, and the checker computes 1 + 9 = 10: the answer of
  table 9.
- **It checks each table the same way.** Each table must equal its own
  expansion, answer for answer: the squares and sums are computed, and
  `append([], ['c', 'd'], C)` matches fact 1 and nothing else. No table may
  rest on itself.
- **It compares the claims with the answers.** The three claims are exactly
  the answers of the three queries, and every table was used.

This is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
append(['a', 'b'], ['c', 'd'], ['a', 'b', 'c', 'd'])
squares([1, 2, 3, 4], [1, 4, 9, 16])
sum([1, 2, 3, 4], 10)

verdict('checked')
```

The verdict is **checked**: all three answers follow from the program, and
they are every answer of the original questions.

---

## Try it

```sh
eyemind examples/lists.jsonld            # the answers
eyemind --proof examples/lists.jsonld    # answers with their proof
```

Or open it in the [playground](https://eyereasoner.github.io/eyemind/playground/#example=lists).
Add a `Query` whose `and` and `then` are both
`{ "call": "append", "args": [{ "@id": "var:X" }, { "@id": "var:Y" }, { "list": ["a", "b"] }] }`,
which asks the question *backward*:
which two lists join to give `['a', 'b']`? eyemind lists all three ways to
split it: `[]` and `['a', 'b']`, `['a']` and `['b']`, `['a', 'b']` and `[]`.
Or change the list of the last query, in its `and` and its `then`, to
`{ "list": [10, 20, 30] }`: the answer is
`sum([10, 20, 30], 60)`.

---

## Takeaway

Two plain rules per job are enough, and the proof follows the list item by
item. Nothing is hidden inside a library: what you read is what ran.
