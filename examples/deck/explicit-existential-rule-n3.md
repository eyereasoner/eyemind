# Explicit variables and Skolem mothers

*A universally quantified rule computes a named mother for each human.*

[N3 source](https://github.com/eyereasoner/eyemind/blob/main/examples/explicit-existential-rule-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/explicit-existential-rule-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/explicit-existential-rule-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/explicit-existential-rule-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=explicit-existential-rule-n3)

---

## The question

Tom and Ann are humans. How can a rule with explicitly declared variables
give each a deterministically named mother?

---

## Intuitive answer

By making the name out of the person. "The mother of Tom" goes through a recipe that always gives the same result, so
whoever asks again gets the same name. Ann is another person, so her mother gets another name. We know no more about
the two than that they exist.

---

## Historical background

The signs of logic are younger than its ideas. Giuseppe Peano wrote ∃x for
"there is an x" in 1897. It took until 1935 before Gerhard Gentzen turned
the A of "all" upside down to match it. Notation3 can also declare its
variables explicitly, with `@forAll` and `@forSome`. In this example every
human is declared, and the mother gets a computed name.
[Quantifier](https://en.wikipedia.org/wiki/Quantifier_(logic)) · [W3C Team Submission, Notation3](https://www.w3.org/TeamSubmission/n3/)

---

## What the N3 says

```n3
@prefix : <http://example.org/> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

# The universal :x matches a human; the universal :y receives the computed IRI.
@forAll :x .
@forAll :y .
{
    :x a :Human .
    (:mother :x) log:skolem :y
} => {
    :x :hasMother :y
} .

# The humans.
:tom a :Human .
:ann a :Human .
```

Both `:x` and `:y` are declared with `@forAll`, so they are rule variables,
not constants. `:x` matches a human, and `(:mother :x) log:skolem :y` binds
`:y` to the chosen mother IRI. The conclusion uses these bound values.

This expresses the mother scenario with explicit Skolem naming. It does
not demonstrate an `@forSome` in a rule conclusion: there is no fresh
existential variable or restricted firing. Other examples, such as
[shared existentials](https://eyereasoner.github.io/eyemind/examples/deck/shared-existential-n3),
cover N3 existential declarations.

---

## What eyemind concludes

Tom and Ann each have a mother IRI, with different names because their
naming keys contain different people.

The check report writes the claims as terms:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('http://example.org/tom'), iri('http://example.org/hasMother'), iri('https://eyereasoner.github.io/.well-known/genid/eb905bc2bb59e8e75a63d7c627a41516259fdb628ba0182bbe266c6adb9542e4'))
rdf(iri('http://example.org/ann'), iri('http://example.org/hasMother'), iri('https://eyereasoner.github.io/.well-known/genid/62678041c8482f38e049ccd244e1f97de558aabb64c58999bbe309f1d5c6291d'))
```

---

## What the proof establishes

The proof cites the program compiled from the N3 rule: each `:hasMother`
triple has a step citing the rule, with the person's `:Human` triple and the
computed name as its uses. The call tables hold every answer of the calls
the question makes, including one `log:skolem` call per person with the IRI
it names. No assumption about a rule's firing order is needed, because both
conclusion variables are bound by the premise.

The checker follows the certificate without invoking the reasoning engine:
it checks each call table by applying the compiled program one level,
computing the names itself, requires the listing to be closed under the rule,
and replays each listed triple's firing. The verdict is **checked**: the
claims follow from the program and are every answer of its question. The
proof cites the clauses of the compiled program, which `--program` writes
out.

---

## Try it

```sh
node bin/eyemind.js examples/explicit-existential-rule-n3.n3
node bin/eyemind.js -c examples/explicit-existential-rule-n3.n3
node bin/eyemind.js --check-proof examples/proof/explicit-existential-rule-n3.jsonld examples/explicit-existential-rule-n3.n3
```

Add `:bob a :Human .` to a copy. The same universally quantified rule
computes another mother IRI.
