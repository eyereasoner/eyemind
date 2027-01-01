# Derived backward rule

*An inverse relation becomes a rule that answers questions.*

[derived-backward-rule.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/derived-backward-rule.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/derived-backward-rule.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/derived-backward-rule.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/derived-backward-rule.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=derived-backward-rule)

---

## The question

"Parent of" and "child of" are two sides of the same relationship: if Alice
is Bob's parent, then Bob is Alice's child. Such a pair is called an
*inverse* pair. We tell eyemind that the two relations are inverses, and that
Alice is Bob's parent. We never say that Bob is Alice's child.

**Can eyemind turn the inverse pair into a rule of its own, and use it to
find out who Bob's parent is?**

---

## Intuitive answer

Yes, and it finds Alice. You do the same when somebody says "parent of and child of are each other's opposite". From
then on you can turn any such sentence around. eyemind makes a rule of it. Asked whether Bob is anyone's child, it
turns "Alice is Bob's parent" around.

---

## Historical background

The Web Ontology Language OWL, a W3C Recommendation of 10 February 2004,
lets an ontology declare one property the inverse of another with
`owl:inverseOf`, and uses `hasChild` and `hasParent` as its example: for
every pair (x, y) of one property, the pair (y, x) belongs to the other.
Here the declaration `inv_of('parentOf', 'childOf')` becomes a backward rule
that answers `childOf` questions by reversing `parentOf` facts.
[W3C, OWL Web Ontology Language Reference](https://www.w3.org/TR/owl-ref/)

---

## What we tell eyemind

The Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. This is all of it:

```json
{ "@type": "Fact", "then": { "call": "inv_of", "args": ["parentOf", "childOf"] } },
{ "@type": "Fact", "then": { "call": "t", "args": ["alice", "parentOf", "bob"] } },
{
  "@type": "Rule",
  "comment": "For each pair of inverse relations, a rule that reverses one into the other.",
  "and": [{ "call": "inv_of", "args": [{ "@id": "var:P" }, { "@id": "var:Q" }] }],
  "then": {
    "call": "implied_by",
    "args": [
      { "call": "t", "args": [{ "@id": "var:X" }, { "@id": "var:Q" }, { "@id": "var:Y" }] },
      { "call": "t", "args": [{ "@id": "var:Y" }, { "@id": "var:P" }, { "@id": "var:X" }] }
    ]
  }
},
{
  "@type": "Rule",
  "comment": "A child has its parent as a parent.",
  "and": [{ "call": "t", "args": [{ "@id": "var:X" }, "childOf", { "@id": "var:Y" }] }],
  "then": { "call": "t", "args": [{ "@id": "var:X" }, "hasParent", { "@id": "var:Y" }] }
}
```

- A `Fact` states its `then` as plainly true. A `call` names a relation and
  its `args` are its arguments, so `t` with `["alice", "parentOf", "bob"]`
  is a simple sentence, `t('alice', 'parentOf', 'bob')`: *Alice is parent of
  Bob*. A plain string such as `"alice"` is a name.
- `{ "@id": "var:P" }`, `var:Q`, `var:X` and `var:Y` are variables:
  placeholders that take whatever values make the rule fit.
- A `Rule` is a **forward rule**: whenever the goals of its `and` hold,
  eyemind adds its `then`.
- A call of `implied_by`, with a conclusion and a condition as its `args`,
  is a **backward rule**: a definition that eyemind consults only when a
  question needs it.

The first rule is special: its `then` is itself a backward rule. It reads
*for every inverse pair P and Q, X stands in relation Q to Y whenever Y
stands in relation P to X*. `P` and `Q` are filled in from the inverse pair
when the outer rule fires; `X` and `Y` appear only inside the new rule, so
they stay free and can stand for any two people each time it answers a
question.

The last rule says: *if X is a child of Y, then X has Y as a parent*.

---

## What eyemind concludes

```js
t('bob', 'hasParent', 'alice')
```

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each derived
fact, whose `ls:term` is the fact written as a term. The one conclusion is that
Bob has Alice as a parent. To reach it, the last rule had to ask *is Bob a
child of anyone?* No fact says so; the backward rule made from the inverse
pair answered it by turning *Alice is parent of Bob* around.

---

## How eyemind reads the rule inside a rule

Before reasoning starts, eyemind compiles the potential backward rule as
rule 5 and checks all its dependencies. Its certificate body includes the
outer premise. Written as terms, the way proofs write clauses, rule 3 and
the rule it generates read:

```js
implies(inv_of(P, Q), implied_by(t(X, Q, Y), t(Y, P, X))) // rule 3
implied_by(t(X, Q, Y), [inv_of(P, Q), t(Y, P, X)])        // rule 5
```

The inverse-pair fact supplies the captures `P = parentOf` and `Q = childOf`.
The resulting rule instance answers childOf questions; `X` and `Y` stay fresh
for each call. It searches its own body, not the generating condition again.
The proof cites the inverse-pair fact and the parent triple directly, without
an intermediate enabling fact. All potential rules and their generator
dependencies are analyzed before negation or collection is evaluated.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each conclusion. This is the
complete proof:

```js
// Conclusions: the facts the program derives, in the order derived.
t('bob', 'hasParent', 'alice')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(t('bob', 'hasParent', 'alice'), clause(4), {X: 'bob', Y: 'alice'}, [t('bob', 'childOf', 'alice')])
step(t('bob', 'childOf', 'alice'), clause(5), {X: 'bob', Q: 'childOf', Y: 'alice', P: 'parentOf'}, [inv_of('parentOf', 'childOf'), t('alice', 'parentOf', 'bob')])
step(t('alice', 'parentOf', 'bob'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(t(A, B, C), [t('bob', 'hasParent', 'alice')])
called(t(A, 'hasParent', B), [t('bob', 'hasParent', 'alice')])
called(t(C, 'childOf', D), [t('bob', 'childOf', 'alice')])
called(t(E, 'parentOf', F), [t('alice', 'parentOf', 'bob')])
```

It has three parts:

- **The claim**: the conclusion the proof is about.
- **The steps**: the firing behind the derived fact, and how its use was
  found. A step reads `step(what, by which clause, with which values, using
  what)`, citing clauses by their number in the program: the two facts are
  clauses 1 and 2, the rule inside a rule is 3, the `hasParent` rule 4 and
  the derived backward rule 5, which follows the program's four statements.
- **The certificate**: the **listing** `derived(t(A, B, C), [...])` holds
  every `t` fact forward rules derived, and each **call table**
  `called(Call, Answers)` every answer of a call made while answering the
  question.

Read the steps as sentences:

1. *Bob has Alice as a parent* — by rule 4, because Bob is a child of Alice.
2. *Bob is a child of Alice* — by rule 5, because parentOf and childOf are
   inverses and Alice is parent of Bob.
3. *Alice is parent of Bob* — fact 2; it uses nothing.

`t` is a relation forward rules conclude, so the calls on it rest on derived
facts, and their goals get steps too. The inverse-pair fact is answered
straight from the program and needs none.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers the question
`t(X, 'hasParent', Y)` from its call table, checks each table by applying the
program one level against the tables below it, requires the listing to be
closed under the forward rules, and replays the step of the listed fact:
rule 4 again, following the steps of its use through rule 5 to fact 2. A
step or table the check does not use fails it. This is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
t('bob', 'hasParent', 'alice')

verdict('checked')
```

The verdict is **checked**: the recorded claim follows from the source
program, and it is every answer of the original question. Rule 5 is read
from the program, so its instance answers only through a solution of its
generating premise, the inverse-pair fact.

---

## Try it

```sh
eyemind examples/derived-backward-rule.jsonld
eyemind --proof examples/derived-backward-rule.jsonld
eyemind -c examples/derived-backward-rule.jsonld
eyemind --check-proof examples/proof/derived-backward-rule.jsonld examples/derived-backward-rule.jsonld
```

Remove the inverse-pair fact: rule 5 is never switched on, nobody is known to
be anyone's child, and eyemind reports no conclusions. Add a `Fact` whose `then` is
`{ "call": "t", "args": ["alice", "parentOf", "carol"] }` instead: the same derived rule now
also concludes `t('carol', 'hasParent', 'alice')`.

---

## Takeaway

A rule can teach eyemind a new way to answer questions. The new rule is part
of the program from the start, so every answer it gives comes with steps the
checker can trace back to the rule that created it.
