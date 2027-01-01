# Dog license

*A rule that depends on counting, and an honest note about the count.*

[dog-license.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/dog-license.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/dog-license.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/dog-license.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/dog-license.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=dog-license)

---

## The question

Imagine a town rule: anyone who owns more than four dogs needs a dog license.
The threshold is made up for this example, not taken from any real town's
rules.

Alice owns five dogs, Bob owns two. To apply the rule we must *count* each
person's dogs, and counting means being sure we saw every dog.

**Who needs a dog license?**

---

## Intuitive answer

Alice, because five is more than four. Counting looks easy, but it asks for something extra: you must be sure that you
saw all the dogs. So eyemind first lets every fact about dogs come in, and only then counts.

---

## Historical background

In Great Britain the Dog Licences Act 1867 took effect in England and
Wales on 5 April 1867, though only about half of owners had a licence. The
Dog Licences Act 1959 replaced it, and the Local Government Act 1988
abolished dog licensing there; Northern Ireland still requires licences
under the Dogs (Northern Ireland) Order 1983. The rule here is made up for
this example and depends on how many dogs an owner has, so the program must
see all of an owner's dogs before it can count them.
[Dog licence](https://en.wikipedia.org/wiki/Dog_licence)

---

## What we tell eyemind

The Logic Script file is a JSON-LD document; these are all its `statements`:

```json
{ "@type": "Fact", "then": { "call": "owns", "args": ["alice", "dog1"] } },
{ "@type": "Fact", "then": { "call": "owns", "args": ["alice", "dog2"] } },
{ "@type": "Fact", "then": { "call": "owns", "args": ["alice", "dog3"] } },
{ "@type": "Fact", "then": { "call": "owns", "args": ["alice", "dog4"] } },
{ "@type": "Fact", "then": { "call": "owns", "args": ["alice", "dog5"] } },
{ "@type": "Fact", "then": { "call": "owns", "args": ["bob", "dog6"] } },
{ "@type": "Fact", "then": { "call": "owns", "args": ["bob", "dog7"] } },
{ "@type": "Fact", "then": { "call": "owner", "args": ["alice"] } },
{ "@type": "Fact", "then": { "call": "owner", "args": ["bob"] } },
{
  "@type": "Fact",
  "comment": "The length of a list, counted recursively.",
  "then": { "call": "length", "args": ["[]", 0] }
},
{
  "@type": "BackwardRule",
  "and": [
    { "call": "length", "args": [{ "@id": "var:Xs" }, { "@id": "var:Before" }] },
    {
      "call": "is",
      "args": [{ "@id": "var:N" }, { "call": "add", "args": [{ "@id": "var:Before" }, 1] }]
    }
  ],
  "then": {
    "call": "length",
    "args": [{ "list": [{ "@id": "var:_0" }], "tail": { "@id": "var:Xs" } }, { "@id": "var:N" }]
  }
},
{
  "@type": "Rule",
  "and": [
    { "call": "owner", "args": [{ "@id": "var:Owner" }] },
    {
      "call": "findall",
      "args": [
        { "@id": "var:Dog" },
        { "call": "owns", "args": [{ "@id": "var:Owner" }, { "@id": "var:Dog" }] },
        { "@id": "var:Dogs" }
      ]
    },
    { "call": "length", "args": [{ "@id": "var:Dogs" }, { "@id": "var:N" }] }
  ],
  "then": { "call": "dog_count", "args": [{ "@id": "var:Owner" }, { "@id": "var:N" }] }
},
{
  "@type": "Rule",
  "and": [
    { "call": "dog_count", "args": [{ "@id": "var:Owner" }, { "@id": "var:N" }] },
    { "call": "gt", "args": [{ "@id": "var:N" }, 4] }
  ],
  "then": { "call": "requires", "args": [{ "@id": "var:Owner" }, "dog_license"] }
}
```

- The `Fact` statements say who owns which dog, and who the owners are. A
  `call` names a relation and its `args` are its arguments, so the first
  fact reads *Alice owns `dog1`*.
- `length` counts a list. The empty list `"[]"` has length 0. The
  `BackwardRule` is used on demand: a list made of a first item followed
  by the rest `Xs` (a `list` with a `tail`) is one longer than the rest.
  `{ "@id": "var:Xs" }` is a variable, a placeholder for any value;
  `var:_0` is "any item, we don't care which". The `is` goal is a
  **built-in calculation**: eyemind adds 1 to `Before` and gives the result
  to `N`.
- A `Rule` is a forward rule: whenever every goal of its `and` holds,
  eyemind concludes its `then`. The first one uses `findall`, with
  arguments `Dog`, an `owns` goal and `Dogs`: it **collects** every dog of
  that owner into one list, `Dogs`, whose length is the count.
- The last rule applies the threshold: `gt` with `N` and 4 is another
  built-in test, "N is greater than 4".

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each, whose
`ls:term` is the fact written as a term:

```js
dog_count('alice', 5)
dog_count('bob', 2)
requires('alice', 'dog_license')
```

The program has no `Query`, so eyemind lists every fact it derived. Alice has
5 dogs and needs a license. Bob has 2 and does not: since 2 is not more than
4, no license conclusion is drawn for him.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each conclusion. This is the
complete proof:

```js
// Conclusions: the facts the program derives, in the order derived.
dog_count('alice', 5)
dog_count('bob', 2)
requires('alice', 'dog_license')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(dog_count('alice', 5), clause(12), {Owner: 'alice', Dog: A, Dogs: ['dog1', 'dog2', 'dog3', 'dog4', 'dog5'], N: 5}, [owner('alice'), findall(A, owns('alice', A), ['dog1', 'dog2', 'dog3', 'dog4', 'dog5']), length(['dog1', 'dog2', 'dog3', 'dog4', 'dog5'], 5)])
step(dog_count('bob', 2), clause(12), {Owner: 'bob', Dog: A, Dogs: ['dog6', 'dog7'], N: 2}, [owner('bob'), findall(A, owns('bob', A), ['dog6', 'dog7']), length(['dog6', 'dog7'], 2)])
step(requires('alice', 'dog_license'), clause(13), {Owner: 'alice', N: 5}, [dog_count('alice', 5), gt(5, 4)])

// Certificate: the derived facts and every answer of each call the questions make.
derived(dog_count(B, C), [dog_count('alice', 5), dog_count('bob', 2)])
derived(requires(B, C), [requires('alice', 'dog_license')])
called(dog_count(A, B), [dog_count('alice', 5), dog_count('bob', 2)])
called(length(['dog1', 'dog2', 'dog3', 'dog4', 'dog5'], C), [length(['dog1', 'dog2', 'dog3', 'dog4', 'dog5'], 5)])
called(length(['dog2', 'dog3', 'dog4', 'dog5'], D), [length(['dog2', 'dog3', 'dog4', 'dog5'], 4)])
called(length(['dog3', 'dog4', 'dog5'], E), [length(['dog3', 'dog4', 'dog5'], 3)])
called(length(['dog4', 'dog5'], F), [length(['dog4', 'dog5'], 2)])
called(length(['dog5'], G), [length(['dog5'], 1)])
called(length([], H), [length([], 0)])
called(length(['dog6', 'dog7'], C), [length(['dog6', 'dog7'], 2)])
called(length(['dog7'], I), [length(['dog7'], 1)])
called(requires(J, 'dog_license'), [requires('alice', 'dog_license')])
```

It has three parts:

- **The claims**: the three conclusions the proof is about.
- **The steps**: one per derived fact, recording the firing behind it. A
  step reads `step(what, by which rule, with which values, using what)`.
  Rules are cited by their place in the program: the seven `owns` facts are
  statements 1 to 7, the owners 8 and 9, the `length` statements 10 and 11,
  and the two forward rules 12 and 13. The values in curly braces say what each variable
  of the rule stood for. The `A` in the collections is not a value: it is the
  open placeholder, "any dog".
- **The certificate**: the **listings** `derived(Pattern, Facts)` hold every
  `dog_count` and `requires` fact the forward rules derived, and the **call
  tables** `called(Call, Answers)` every answer of each call made while
  answering the questions: the counts, the license question and each
  `length` call, one dog shorter each time.

Read the steps as sentences:

- **Step 1.** *Alice has 5 dogs* — by rule 12, because Alice is an owner,
  her collected dogs are `dog1` to `dog5`, and that list has length 5.
- **Step 2.** *Bob has 2 dogs* — by rule 12, in the same way.
- **Step 3.** *Alice requires a dog license* — by rule 13, because she has
  5 dogs and 5 is greater than 4.

The owners, the collections, the lengths and the comparison have no steps of
their own. Owners are stated facts. Each `length` call is answered by its
table, and the additions of 1 in between are computed by the checker. The
collection is the interesting part: "Alice's dogs are exactly `dog1` to
`dog5`" includes "there are no other dogs", which no list of steps could
show. Here none is needed: `owns` is defined only by facts, so the checker
scans those facts itself and finds exactly the dogs in the list, in the same
order.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers each question
from its call table and checks each table by applying the program one level,
computing the additions itself. It requires each listing to be closed under
the forward rules: every count and license the rules give must be listed.
And it replays each listed fact's step from its rule, re-running the
`findall` over the `owns` facts and the test 5 > 4. A step, table or listing
the check does not use fails it. This is the complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
dog_count('alice', 5)
dog_count('bob', 2)
requires('alice', 'dog_license')

verdict('checked')
```

Neither collection is taken on trust: the checker reads the facts and
confirms that Alice's dogs are exactly `dog1` to `dog5`, and Bob's exactly
`dog6` and `dog7`. "Complete" means complete with respect to this program:
add a dog and the list changes. The verdict is **checked**: the conclusions
follow from the program, and they are every answer of the original
questions.

---

## Try it

```sh
eyemind examples/dog-license.jsonld
eyemind --check-proof examples/proof/dog-license.jsonld examples/dog-license.jsonld
```

The second command checks the saved proof and prints the report above,
ending with `verdict('checked')`.

Or open it in the [playground](https://eyereasoner.github.io/eyemind/playground/#example=dog-license).
Add three facts such as
`{ "@type": "Fact", "then": { "call": "owns", "args": ["bob", "dog8"] } }`,
for `dog8`, `dog9` and `dog10`, and run again: Bob's count becomes 5 and he
needs a license too. Or lower the threshold by changing the 4 in the `gt`
goal to 1: Bob's two dogs are then enough.

---

## Takeaway

Counting is a claim about *everything* you know. eyemind does the count, shows
it, and tells you plainly which part rests on "that was the full list".
