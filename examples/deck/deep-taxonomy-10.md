# Deep taxonomy (10 levels)

*Ten levels down a family tree of categories, ignoring every dead end on the way.*

[deep-taxonomy-10.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-10.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-10.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-10.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-10.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-10)

---

## The question

A **taxonomy** is a tree of categories: a poodle is a dog, a dog is a mammal,
a mammal is an animal. Knowing something's lowest category tells you all the
higher ones.

Here we have one individual, `ind`, in category `n0`, and a chain of ten
levels above it. At every level the chain also branches into two side
categories that lead nowhere.

**Does `ind` belong to `n10`, the top of the chain?**

---

## Intuitive answer

Yes. Climb a ladder: whoever is on one rung can reach the next, ten times. The side categories are balconies without
an exit. eyemind starts from the top and asks how to get there, so it never steps onto them.

---

## Historical background

The Deep Taxonomy benchmark grew out of the 2009 WellnessRules work on
exchanging rules between systems. It uses a small factual starting point and
varies the depth of inference. Ten levels make the benchmark's structure easy
to follow by hand.
[Boley, Osmun and Craig, WellnessRules](https://link.springer.com/chapter/10.1007/978-3-642-04985-9_7) · [Notation3 as an Existential Rule Language](https://iccl.inf.tu-dresden.de/w/images/4/49/RR23-N3Rules.pdf)

---

## What we tell eyemind

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. This one has one fact, three
rules per level, and a question:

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
  "@type": "Query",
  "and": [{ "call": "type", "args": [{ "@id": "var:X" }, "n10"] }],
  "then": { "call": "type", "args": [{ "@id": "var:X" }, "n10"] }
}
```

- A `Fact` states its `then` as true outright: `ind` is of type `n0`. A
  `call` names a relation and its `args` are its arguments; a plain string
  such as `"ind"` is a name.
- A `BackwardRule` is used on demand: *its `then` holds whenever every goal
  of its `and` holds*. The first rule of level 1 reads *"X is an `n1` if X
  is an `n0`"*.
- `{ "@id": "var:X" }` is a **variable**: it stands for whatever value makes
  the rule fit. Each statement gets its own fresh `X`.
- The `n` rules are the real chain; `i` and `j` are the side branches. The
  `…` stands for levels 2 to 10, stated the same way, three statements
  each. In all, the program has 30 rules, so with the fact it has 31
  numbered **clauses** (a clause is one fact or one rule, one statement
  each): the fact is clause 1, and level K's three rules are clauses 3K−1,
  3K and 3K+1.
- The `Query` is the question: *"which X are of type `n10`?"*, reporting
  each answer as its `then` term. eyemind works backward from it: to show
  `n10` it looks for a rule that concludes `n10`, then tries to show that
  rule's condition, and so on.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
type('ind', 'n10')
```

There is one answer: `ind` is an `n10`. The side categories are never needed, so they never
appear in the answer.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each answer. This is the
complete proof:

```js
// Answers: each instance of a query() that holds.
type('ind', 'n10')

// Certificate: the derived facts and every answer of each call the questions make.
called(type(A, 'n10'), [type('ind', 'n10')])
called(type(B, 'n9'), [type('ind', 'n9')])
called(type(C, 'n8'), [type('ind', 'n8')])
called(type(D, 'n7'), [type('ind', 'n7')])
called(type(E, 'n6'), [type('ind', 'n6')])
called(type(F, 'n5'), [type('ind', 'n5')])
called(type(G, 'n4'), [type('ind', 'n4')])
called(type(H, 'n3'), [type('ind', 'n3')])
called(type(I, 'n2'), [type('ind', 'n2')])
called(type(J, 'n1'), [type('ind', 'n1')])
called(type(K, 'n0'), [type('ind', 'n0')])
```

It has two parts:

- **The claim**: the answer the proof is about, `type('ind', 'n10')`.
- **The certificate**: one **call table** per question asked along the way.
  `called(Call, Answers)` says: *this call has exactly these answers*. The
  variable in each call (`A`, `B`, …) is the unknown still open when the
  call was made.

A proof can also hold `step(...)` records, for facts that forward rules
derive. Every rule here is a backward rule, worked out only when asked, so
this proof has none.

Read the tables as sentences:

1. *Which X are `n10`? Exactly `ind`.* Clause 29 asks this of `n9`.
2. *Which X are `n9`? Exactly `ind`.* Clause 26 asks this of `n8`.
3. –10. The same, one level lower each time, by clauses 23, 20, …, 2.
11. *Which X are `n0`? Exactly `ind`*: fact 1.

Only the `n` rules lead to a table. The side branches `i` and `j` conclude
other categories, so none of the questions ever calls them.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers the query by
applying the program's clauses one level at a time, taking the answer of
every inner call from its table, and checks each table it consults the same
way: `type(X, 'n1')` must give exactly what clause 2 gives from the answers
of `type(X, 'n0')`, and so on up the ladder. A wrong or missing table shows
up as a disagreement, and a table the check does not use fails it too. This
is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
type('ind', 'n10')

verdict('checked')
```

The verdict is **checked**: `ind` is an `n10` follows from the program, and
it is every answer of the original question. A wrong claim, or a left-out
answer, would instead be listed as a `failure(...)` and end the report with
`verdict(failed(N))`.

---

## One of five sizes

This is the smallest of a well-known benchmark, the deep taxonomy, that
eyemind ships at five sizes:

- `deep-taxonomy-10` (this one), `-100`, `-1000`, `-10000` and `-100000` levels.

eyemind answers by working backward from the question, one step per level,
so the benchmark tests how deep goal-directed search, and its proof, can go.
Each size costs exactly one call table per level, plus one for the fact. The
hundred-thousand-level version checks 100001 tables. Time, proof size and
checking all grow in proportion to the depth, so a longer chain costs
more, but never disproportionately more.

---

## Try it

```sh
eyemind examples/deep-taxonomy-10.jsonld
eyemind --stats examples/deep-taxonomy-10.jsonld
eyemind --proof examples/deep-taxonomy-10.jsonld
eyemind -c examples/deep-taxonomy-10.jsonld
eyemind --check-proof examples/proof/deep-taxonomy-10.jsonld examples/deep-taxonomy-10.jsonld
```

`--stats` adds a line counting the work: 11 inferences, one per step of the
ladder. In the [playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-10),
change `"n10"` in the `Query`'s `and` and `then` to `"j7"`, and the answer becomes
`type('ind', 'j7')`: a side branch, reached by climbing six levels first. Its
proof has 8 call tables: for `j7`, and for `n6` down to `n0`.

---

## Takeaway

A long chain of reasoning stays easy to trust when every link is written
down and checked, and the dead ends stay out of the explanation.
