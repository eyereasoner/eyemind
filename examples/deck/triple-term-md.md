# Accepting a claim in Logic Markdown

*Accept a claim, and the sentence between quotation marks becomes a fact.*

[triple-term-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/triple-term-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/triple-term-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/triple-term-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/triple-term-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=triple-term-md)

## The question

Which relationship follows when a claim about who knows whom is accepted?

## Intuitive answer

That Bob knows Carol. At first it is only something that was claimed, like a sentence between quotation marks.
Accepting the claim takes the marks away, and then the sentence stands as a fact.

## Historical background

RDF could talk about its own statements from the start. The 1999
Recommendation rebuilt a statement as a resource with four properties, a
process it called reification. In 2014 Olaf Hartig and Bryan Thompson
proposed a more compact alternative, and RDF 1.2 now has the triple term. In
each of them, mentioning a statement does not assert it. This page quotes a
statement as a list of three values, and the same holds.
[RDF Model and Syntax, 1999](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/) · [Hartig and Thompson](https://arxiv.org/abs/1406.3399) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

## What we tell eyemind

The claim is a list: who, which word, whom. In the rule the same list has variables, and so it opens the claim.

```markdown
<!-- Alice claims that Bob knows Carol, and somebody else claims something too. Only an accepted claim becomes a fact. Shows
     a claim as a list of three values inside a fact. -->

# When does a claim become a fact?

"Bob knows Carol," says Alice. So far we only know **what Alice said**.

## Facts

- claims(Alice, (Bob, knows, Carol))
- claims(Eve, (Bob, knows, Dan))

We accept what Alice claims.

- accepted(Alice)

## Rules

Take the quotation marks off.

### knows(?x, ?y) if

- claims(?who, (?x, knows, ?y))
- accepted(?who)

### open(?who, ?claim) if

- claims(?who, ?claim)
- not accepted(?who)

## Questions

- knows(?x, ?y)
- open(?who, ?claim)

## Checks

### knows(?x, ?y) only if

- claims(Alice, ?claim)
- ?x in ?claim
- ?y in ?claim
- ?x != ?y

Every claim became a fact or is still open.

### open(?who, ?claim) only if

- count(open(?a, ?b)) + count(knows(?x, ?y)) = count(claims(?c, ?d))

## Expectations

- [x] knows(Bob, Carol)
- [ ] knows(Bob, Dan)
- [ ] knows(Carol, Bob)
- [x] open(Eve, (Bob, knows, Dan))
```

## What eyemind concludes

```text
### knows(?x, ?y)

- knows(Bob, Carol)

### open(?who, ?claim)

- open(Eve, (Bob, knows, Dan))
```

Bob knows Carol, because Alice said so and we accept it. What Eve says stays a claim.

## What the proof establishes

The verdict is **checked**. The checker sees the claim and who made it. The proof says where the fact comes from, not that Alice is right.

## Try it

```sh
node bin/eyemind.js examples/triple-term-md.md
node bin/eyemind.js --prove-and-check --to md examples/triple-term-md.md
```

Add `- accepted(Eve)` and remove the expectations and the checks. Bob now knows Dan too, and no claim is open.
