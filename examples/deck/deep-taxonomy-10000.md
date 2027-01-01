# Deep taxonomy 10000

*Ten thousand steps of reasoning, every one written down and checked.*

[deep-taxonomy-10000.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-10000.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-10000.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-10000.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-10000.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-10000)

---

## The question

A *taxonomy* is a tree of categories: a robin is a bird, a bird is an
animal, and so on. Here the tree is ten thousand levels deep, and at every
level it also splits into two side branches that go nowhere.

We know one thing: an individual, `'ind'`, is in the top category `'n0'`.

**Is `'ind'` in category `'n10000'`, at the very bottom?** And can the
computer show all ten thousand steps, and have them checked?

---

## Intuitive answer

Yes, and the computer can show every step. Ten thousand steps are ten times the work of a thousand, and not more than
that, because each step is the same and the side branches are never entered. That is why such a long argument can
still be checked, link by link.

---

## Historical background

In 1969 Allan Collins and M. Ross Quillian measured how long people take to
decide whether a sentence is true. Their model stored "is yellow" with the
canary, "has wings" with the bird and "can move" with the animal, so some
answers need more steps up the hierarchy. This example is that question for
a machine: ten thousand steps up, with every one of them checked.
[Allan M. Collins](https://en.wikipedia.org/wiki/Allan_M._Collins) · [Semantic memory](https://en.wikipedia.org/wiki/Semantic_memory)

---

## A benchmark, at five sizes

This is the *deep-taxonomy benchmark*, a standard stress test for reasoners.
The collection has it at five depths:

| Example | Levels | Call tables |
| --- | --- | --- |
| deep-taxonomy-10 | 10 | 11 |
| deep-taxonomy-100 | 100 | 101 |
| deep-taxonomy-1000 | 1000 | 1001 |
| **deep-taxonomy-10000** | **10000** | **10001** |
| deep-taxonomy-100000 | 100000 | 100001 |

Same shape each time; only the length of the chain changes.

---

## What we tell eyemind

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. This one has one fact, then
three rules per level, 30,000 rules in all, and a question:

```json
{ "@type": "Fact", "then": { "call": "type", "args": ["ind", "n0"] } },
{
  "@type": "BackwardRule",
  "and": [{ "call": "type", "args": [{ "@id": "var:X" }, "n0"] }],
  "then": { "call": "type", "args": [{ "@id": "var:X" }, "n1"] }
},
{
  "@type": "BackwardRule",
  "and": [{ "call": "type", "args": [{ "@id": "var:X" }, "n0"] }],
  "then": { "call": "type", "args": [{ "@id": "var:X" }, "i1"] }
},
{
  "@type": "BackwardRule",
  "and": [{ "call": "type", "args": [{ "@id": "var:X" }, "n0"] }],
  "then": { "call": "type", "args": [{ "@id": "var:X" }, "j1"] }
},
…
{
  "@type": "BackwardRule",
  "and": [{ "call": "type", "args": [{ "@id": "var:X" }, "n9999"] }],
  "then": { "call": "type", "args": [{ "@id": "var:X" }, "n10000"] }
},
…
{
  "@type": "Query",
  "and": [{ "call": "type", "args": [{ "@id": "var:X" }, "n10000"] }],
  "then": { "call": "type", "args": [{ "@id": "var:X" }, "n10000"] }
}
```

- The `Fact` states that `ind` is in category `n0`: a `call` names the
  relation `type`, and its `args` are its two arguments. A plain string such
  as `"ind"` is a name.
- A `BackwardRule` is a definition eyemind consults when a question needs
  its `then`: it then tries to show the goals of its `and`. The first rule
  reads: *anything in n0 is also in n1*. The `i` and `j` rules are the
  dead-end side branches.
- `{ "@id": "var:X" }` is a variable: a placeholder for whichever
  individual fits; each statement has its own.
- The `…` stand for the other levels, stated the same way, three statements
  each. Each statement is one numbered clause: the fact is clause 1, level 1
  gives clauses 2, 3 and 4, and level 10000 clauses 29999, 30000 and 30001.
- The `Query` asks the question: *who is in n10000?* Each answer is reported
  as its `then` term.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term. There is one:

```js
type('ind', 'n10000')
```

Yes, `'ind'` is in `'n10000'`.

eyemind works backward from the question (backward rules are explored only
when a question needs them): to be in `n10000`, be in `n9999`; to be in
`n9999`, be in `n9998`; … all the way up to the fact we gave. The search is
an explicit machine inside eyemind rather than a chain of nested function
calls, so ten thousand levels deep is no problem.

---

## The proof, line by line

`eyemind --proof` writes down how it reached the answer. The proof is about
515 KB: the claim and 10,001 call tables, one per level. Here is its
beginning and its end, with the middle left out; the
[full proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-10000.jsonld)
is linked above.

```js
// Answers: each instance of a query() that holds.
type('ind', 'n10000')

// Certificate: the derived facts and every answer of each call the questions make.
called(type(A, 'n10000'), [type('ind', 'n10000')])
called(type(B, 'n9999'), [type('ind', 'n9999')])
called(type(C, 'n9998'), [type('ind', 'n9998')])
called(type(D, 'n9997'), [type('ind', 'n9997')])
// … tables 5 to 9997: one per level, from n9996 down to n4
called(type(N384, 'n3'), [type('ind', 'n3')])
called(type(O384, 'n2'), [type('ind', 'n2')])
called(type(P384, 'n1'), [type('ind', 'n1')])
called(type(Q384, 'n0'), [type('ind', 'n0')])
```

It has two parts:

- **The claim**: the answer.
- **The certificate**: one **call table** per question asked along the way.
  `called(Call, Answers)` says: *this call has exactly these answers*. The
  variable in each call (`A`, `B`, …, `Q384`) is the unknown still open when
  the call was made. The 20,000 side-branch rules (`i` and `j`) lead to no
  table: no question calls them.

A proof can also hold `step(...)` records, for facts that forward rules
derive. Every rule here is a backward rule, worked out only when asked, so
this proof has none.

Read the tables as sentences:

1. *Who is in `'n10000'`? Exactly `'ind'`.* Rule 29999 asks this of
   `'n9999'`.
2. *Who is in `'n9999'`? Exactly `'ind'`.* Rule 29996 asks this of
   `'n9998'`.
3. … one table per level, each call made by the rule three clause numbers
   higher …
4. *Who is in `'n1'`? Exactly `'ind'`.* Rule 2 asks this of `'n0'`.
5. *Who is in `'n0'`? Exactly `'ind'`*: fact 1.

Every table rests only on the one listed right below it, down to the fact.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers the query by
applying the program's rules one level at a time, taking the answer of every
inner call from its table, and checks each of the 10,001 tables it consults
the same way, down to the fact. A wrong or missing table shows up as a
disagreement, and a table the check does not use fails it too. This is the
complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
type('ind', 'n10000')

verdict('checked')
```

The verdict is **checked**: `'ind'` is in `'n10000'` follows from the
program, and it is every answer of the original questions.

The program states 30,002 statements and its proof is about 515 KB: a proof
records every call its answer rests on, and here that is only the 10,001
calls of the productive chain.

---

## Try it

```sh
eyemind examples/deep-taxonomy-10000.jsonld            # the answer
eyemind --stats examples/deep-taxonomy-10000.jsonld    # and its cost
```

`--stats` reports `"inferences":10001`: one step per level, plus the fact.

Change `"n10000"` in the `Query`'s `and` and `then` to `"j5000"` and run
with `--stats` again: the answer is `type('ind', 'j5000')`, a side branch
halfway down, reached in 5001 inferences.

---

## Takeaway

Going from ten levels to ten thousand changes the cost, not the kind of
answer. Time, proof size and checking all grow in step with the depth, so a
ten-thousand-step argument is just as followable — and just as checkable —
as a ten-step one.
