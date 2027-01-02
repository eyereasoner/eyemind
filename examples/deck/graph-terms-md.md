# Graph terms in Logic Markdown

*What Bob says is true, what Lois knows stays in her words, and the names of unknowns do not matter.*

[graph-terms-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/graph-terms-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/graph-terms-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/graph-terms-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/graph-terms-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=graph-terms-md)

## The question

Bob says that Alice likes pizza and pasta, and everything Bob says is true.
Lois Lane knows that Superman can fly, and Superman is Clark Kent. A graph
term says that someone knows `ex:p` and that `ex:p` calls someone a genius.
Everyone says of themselves that they are wise. What does Alice like, is
Lois Lane's knowledge about Clark Kent, which other graph terms are the
same as the first, and what did Tom say?

## Intuitive answer

Alice likes pizza and pasta, and also spaghetti. Bob says the first two, and what Bob says is true, so the quotation
marks come off. What Lois knows stays as she would put it: she knows that *Superman* can fly, and nobody told her that
he is Clark Kent. Two quotes are the same when they differ only in the names of their own unknowns. And Tom said that
Tom is wise, because that is what everyone says of themselves.

## Historical background

Notation3 extended RDF with rules and with graphs used as terms. Dörthe
Arndt and Pierre-Antoine Champin observe that its original, informal
semantics left the meaning of such graph terms open, and gave them a formal
semantics: a graph term is closed, it stands for itself up to a renaming of
its own blank nodes, and it is opaque. The statements of this example are
theirs: Bob's claims, Lois Lane's knowledge of Superman, and the graph term
G1 of their Section 4.4, with its renaming G2 and its variant G3. This page
writes them as lists.
[Arndt and Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266) ·
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3)

## What we tell eyemind

A quote is a list. The rule `true` opens the quotes of Bob and nobody else. The rule `compare` reads two quotes at once: two words must be equal, and an unknown fits on an unknown.

```markdown
<!-- Quotes as lists: a claim of Bob, something Lois Lane knows, and three statements about unknown people. Shows when
     the quotation marks come off, and when two quotes say the same. After D. Arndt and P.-A. Champin,
     "Notation3: Graph Terms for RDF" (arXiv:2610.31266). -->

# When do two quotes say the same?

"Somebody knows P, and P calls somebody else a genius." Call the first person X or Y: **it is the same sentence**.

## Facts

- says(Bob, (Alice, likes, pizza))
- says(Bob, (Alice, likes, pasta))

- knows(Lois Lane, (Superman, can, fly))
- same(Superman, Clark Kent)

- person(Alice)
- person(Bob)
- person(Tom)

An unknown person is a list with a name that matters only inside the quote.

- quote(G1, ((unknown, x), knows, P, and, P, calls, (unknown, y), a, genius))
- quote(G2, ((unknown, y), knows, P, and, P, calls, (unknown, x), a, genius))
- quote(G3, ((unknown, x), knows, P, and, P, calls, (unknown, y), a, (unknown, z)))

## Rules

Everyone says of themselves that they are wise.

### says(?who, (?who, is, wise)) if

- person(?who)

Everything Bob says is true.

### true(?s, ?p, ?o) if

- says(Bob, (?s, ?p, ?o))

Whoever likes pasta also likes spaghetti.

### true(?who, likes, spaghetti) if

- true(?who, likes, pasta)

What Lois knows is about the names that she would use.

### about(?who, ?name) if

- knows(?who, (?name, can, fly))

Lay two quotes side by side and read them word by word. In these quotes every unknown stands only once.

### compare(?g, ?h, ?words, ?others) if

- quote(?g, ?words)
- quote(?h, ?others)
- ?g != ?h

### compare(?g, ?h, ?words, ?others) if

- compare(?g, ?h, (?word, ...?words), (?word, ...?others))

### compare(?g, ?h, ?words, ?others) if

- compare(?g, ?h, ((unknown, ?x), ...?words), ((unknown, ?y), ...?others))

### equal(?g, ?h) if

- compare(?g, ?h, (), ())

## Questions

- true(?s, ?p, ?o)
- about(Lois Lane, ?name)
- equal(G1, ?other)
- says(Tom, ?what)

## Checks

### equal(?g, ?h) only if

- equal(?h, ?g)
- quote(?g, ?words)
- quote(?h, ?others)
- length(?words) = length(?others)
- genius in ?words
- genius in ?others

### about(?who, ?name) only if

- same(?name, ?other)
- count(about(?who, ?other)) = 0

## Expectations

- [x] true(Alice, likes, spaghetti)
- [x] true(Bob, is, wise)
- [ ] true(Alice, is, wise)
- [x] about(Lois Lane, Superman)
- [ ] about(Lois Lane, Clark Kent)
- [x] equal(G1, G2)
- [ ] equal(G1, G3)
- [ ] equal(G1, G1)
- [x] says(Tom, (Tom, is, wise))
```

## What eyemind concludes

```text
### true(?s, ?p, ?o)

- true(Alice, likes, pasta)
- true(Alice, likes, pizza)
- true(Alice, likes, spaghetti)
- true(Bob, is, wise)

### about(Lois Lane, ?name)

- about(Lois Lane, Superman)

### equal(G1, ?other)

- equal(G1, G2)

### says(Tom, ?what)

- says(Tom, (Tom, is, wise))
```

Alice likes three things, and Bob is wise, because Bob says so. G2 says the same as G1, but G3 puts an unknown where G1 says genius.

## What the proof establishes

The verdict is **checked**. The checker reads the quotes word by word, and confirms that no other answer follows. What Lois knows is never about Clark Kent.

## Try it

```sh
node bin/eyemind.js examples/graph-terms-md.md
node bin/eyemind.js --prove-and-check --to md examples/graph-terms-md.md
```

Add `- says(Bob, (Tom, likes, pasta))`. Bob is always right, so Tom likes spaghetti too.
