# Variable predicates

*One rule that renames many fields at once, driven by a small mapping table.*

[variable-predicates.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/variable-predicates.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/variable-predicates.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/variable-predicates.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/variable-predicates.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=variable-predicates)

---

## The question

Data often arrives with someone else's field names. A source system sends
Alice's record with fields called `source_name` and `source_age`; we want
them called `name` and `age`.

**Can we translate the field names with a lookup table, instead of writing
one rule per field, and still see where each translated value came from?**

---

## Intuitive answer

Yes. The table is a small dictionary: "source_name" means "name". One rule looks up each field and writes the value
under the new word. A new field asks for a new line in the dictionary, not for a new rule. And for each value you can
point to the line that was used.

---

## Historical background

Weidong Chen, Michael Kifer and David S. Warren first described HiLog in
1989, a logic programming language with higher-order syntax and a
first-order model theory: arbitrary terms, variables among them, may
appear in predicate positions. Storing every statement as
`t(Subject, Property, Value)` gives a similar freedom here, since the
property is an argument that a variable can match.
[HiLog](https://en.wikipedia.org/wiki/HiLog)

---

## Facts as triples

Here every fact is a *triple*: a subject, a property, and a value.

```json
{ "@type": "Fact", "then": { "call": "t", "args": ["alice", "source_age", 30] } },
```

reads *alice has source_age 30*: a `Fact` states its `then` as true, and the
`call` `t` has the three `args` subject, property and value.

The trick is that the property in the middle is just data, so a rule can put
a variable there and treat the property name like any other value.

---

## What we tell eyemind

A Logic Script file is a JSON-LD document with a list of `statements`. This one has
four facts, one rule and two queries:

```json
{
  "@type": "Fact",
  "comment": "t(Subject, Property, Value) statements, and the source-to-target mapping.",
  "then": { "call": "t", "args": ["alice", "source_name", "Alice"] }
},
{ "@type": "Fact", "then": { "call": "t", "args": ["alice", "source_age", 30] } },
{ "@type": "Fact", "then": { "call": "maps", "args": ["source_name", "name"] } },
{ "@type": "Fact", "then": { "call": "maps", "args": ["source_age", "age"] } },
{
  "@type": "Rule",
  "and": [
    { "call": "t", "args": [{ "@id": "var:S" }, { "@id": "var:Source" }, { "@id": "var:O" }] },
    { "call": "maps", "args": [{ "@id": "var:Source" }, { "@id": "var:Target" }] }
  ],
  "then": {
    "call": "t",
    "args": [{ "@id": "var:S" }, { "@id": "var:Target" }, { "@id": "var:O" }]
  }
},
{
  "@type": "Query",
  "and": [{ "call": "t", "args": ["alice", "name", { "@id": "var:Name" }] }],
  "then": { "call": "t", "args": ["alice", "name", { "@id": "var:Name" }] }
},
```

- The four `Fact` statements state two fields of Alice's record, and two
  rows of the mapping table (`maps` with `"source_name"` and `"name"` reads
  *source_name is renamed to name*). A plain string such as `"alice"` is a
  name.
- A `Rule` is a **forward rule**: whenever all the goals in its `and` hold,
  eyemind adds its `then`.
- `{ "@id": "var:S" }` is a variable, and so are `var:Source`, `var:O` and
  `var:Target`: placeholders that take whatever values make the rule fit,
  the same value wherever the statement repeats them. `var:Source` sits in
  the property position, so it can match any field name.
- A `Query` asks a question and reports its `then` for each way its `and`
  holds; `var:Name` is the blank to fill in. A second query asks for
  `var:Age` the same way.

The rule reads: *if S has value O under the Source name, and Source maps to
Target, then S has value O under the Target name.* One rule covers every row
of the mapping table.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term:

```js
t('alice', 'name', 'Alice')
t('alice', 'age', 30)
```

These are the answers to the two queries. Alice's name and age are now under
the field names we wanted. The original facts are left as they were.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each answer. This is the
complete proof:

```js
// Answers: each instance of a query() that holds.
t('alice', 'name', 'Alice')
t('alice', 'age', 30)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(t('alice', 'name', 'Alice'), clause(5), {S: 'alice', Source: 'source_name', O: 'Alice', Target: 'name'}, [t('alice', 'source_name', 'Alice'), maps('source_name', 'name')])
step(t('alice', 'source_name', 'Alice'), clause(1), {}, [])
step(t('alice', 'age', 30), clause(5), {S: 'alice', Source: 'source_age', O: 30, Target: 'age'}, [t('alice', 'source_age', 30), maps('source_age', 'age')])
step(t('alice', 'source_age', 30), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(t(A, B, C), [t('alice', 'name', 'Alice'), t('alice', 'age', 30)])
called(t('alice', 'name', A), [t('alice', 'name', 'Alice')])
called(t(B, C, D), [t('alice', 'name', 'Alice'), t('alice', 'age', 30), t('alice', 'source_name', 'Alice'), t('alice', 'source_age', 30)])
called(t('alice', 'age', E), [t('alice', 'age', 30)])
```

It has three parts:

- **The claims**: the two answers the proof is about.
- **The steps**: one per derived fact, and for each use of `t` the rule
  rests on. A step reads
  `step(what, by which clause, with which values, using what)`. Clauses are
  numbered in program order: the four facts 1 to 4 and the rule as clause 5.
- **The certificate**: the *listing* `derived(t(A, B, C), ...)` of every `t`
  fact the rule derived, and three *call tables*, each with every answer of
  its call: the two queries, and the call `t(S, Source, O)` the rule's body
  makes when the checker closes the listing.

Read the lines as sentences:

1. *alice has name 'Alice'* — by rule 5, with `S` = alice, `Source` =
   source_name, `O` = 'Alice' and `Target` = name, because alice has
   source_name 'Alice' and source_name maps to name.
2. *alice has source_name 'Alice'* — fact 1. It gets a step because the rule
   concludes `t` facts, so a `t` goal it uses is followed to how it was
   established. `maps` comes only from facts, so it needs no step.
3. *alice has age 30* — by rule 5 again, now with `Source` = source_age and
   `Target` = age, because alice has source_age 30 and source_age maps to
   age.
4. *alice has source_age 30* — fact 2.
5. *The rule derived exactly two `t` facts*, and *each query has exactly one
   answer*. The table for `t(B, C, D)` lists all four `t` facts: the two
   derived ones first, then the two stated ones.

The values in steps 1 and 3 show which mapping row produced each answer.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself: it reads the clauses from
the program and confirms the proof against them in one procedure. It
answers each query one level against the program: the listed facts, then
facts 1 and 2. It checks that the listing is closed: applying rule 5 to
every `t` fact in the table for `t(B, C, D)` and every mapping gives only
the two listed facts, because no mapping applies to `name` or `age`. It
replays each listed fact, re-running rule 5 from scratch against its step;
filling it with the values of step 1 gives exactly *alice has name 'Alice'*.
Finally the claims must be exactly the answers, and every step, listing and
table must have been used. This is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
t('alice', 'name', 'Alice')
t('alice', 'age', 30)

verdict('checked')
```

The verdict is **checked**: both answers follow from the program, and they
are every answer of the original questions.

---

## Try it

```sh
eyemind examples/variable-predicates.jsonld            # the answers
eyemind --proof examples/variable-predicates.jsonld    # answers with their proof
```

Or open it in the [playground](https://eyereasoner.github.io/eyemind/playground/#example=variable-predicates).
Add a new field and a mapping row, a `Fact` whose `then` is `t` with `args`
`["alice", "source_city", "Gent"]` and one whose `then` is `maps` with
`["source_city", "city"]`, plus a `Query` whose `and` and `then` are both
`t` with `["alice", "city", { "@id": "var:City" }]`. The same rule answers
`t('alice', 'city', 'Gent')`. Or add a second person, a `Fact` of `t` with
`["bob", "source_age", 41]`, and ask `t(Who, 'age', Age)` with `--goal`: the
answers are Alice's 30 and Bob's 41, from the same mapping row.

---

## Takeaway

When relation names are data, one general rule plus a table can replace a
pile of special cases — and the proof still tells you exactly which table
row was used.
