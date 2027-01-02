# A reviewed claim in Logic Markdown

*An auditor approves a claim of Alice, and the sentence inside both boxes comes out.*

[nested-triple-term-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/nested-triple-term-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nested-triple-term-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nested-triple-term-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nested-triple-term-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=nested-triple-term-md)

## The question

Which relationship sits inside the claim inside the review?

## Intuitive answer

That Bob knows Carol. It is a box in a box: the review speaks about a claim, and the claim speaks about Bob and Carol.
One pattern of the same shape fits over both boxes at once, and its innermost part is the relationship.

## Historical background

A review of a claim is a statement about a statement about a statement. With
the reification of 1999 each level cost four extra triples. The alternative
that Olaf Hartig and Bryan Thompson published in 2014 was meant to make such
metadata usable, and in RDF 1.2 a triple term may hold another. This page
uses a list inside a list: the review contains the claim, and the claim the
relationship.
[Hartig and Thompson, *Foundations of an Alternative Approach to Reification in RDF*](https://arxiv.org/abs/1406.3399) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

## What we tell eyemind

The pattern in the first rule has the shape of the fact: a list with a list inside. The second rule leaves the inner box closed and calls it `?sentence`.

```markdown
<!-- An auditor reviews a claim, and the claim is about Bob and Carol. Shows a list inside a list, which one pattern
     opens at once. -->

# What is in the box inside the box?

The auditor speaks about Alice. Alice speaks about Bob. **We want to know about Bob.**

## Facts

- approves(auditor, (Alice, claims, (Bob, knows, Carol)))
- rejects(auditor, (Eve, claims, (Bob, knows, Dan)))

## Rules

### knows(?x, ?y) if

- approves(?reviewer, (?who, claims, (?x, knows, ?y)))

### source(?who, ?reviewer) if

- approves(?reviewer, (?who, claims, ?sentence))

### doubtful(?sentence, ?reviewer) if

- rejects(?reviewer, (?who, claims, ?sentence))

## Questions

- knows(?x, ?y)
- source(?who, ?reviewer)
- doubtful(?sentence, ?reviewer)

## Checks

Who speaks is not who is spoken about.

### knows(?x, ?y) only if

- count(source(?x, ?reviewer)) = 0
- count(doubtful((?x, knows, ?y), ?reviewer)) = 0

### source(?who, ?reviewer) only if

- count(rejects(?reviewer, (?who, claims, ?sentence))) = 0

## Expectations

- [x] knows(Bob, Carol)
- [ ] knows(Bob, Dan)
- [x] source(Alice, auditor)
- [x] doubtful((Bob, knows, Dan), auditor)
```

## What eyemind concludes

```text
### knows(?x, ?y)

- knows(Bob, Carol)

### source(?who, ?reviewer)

- source(Alice, auditor)

### doubtful(?sentence, ?reviewer)

- doubtful((Bob, knows, Dan), auditor)
```

Bob knows Carol. We have it from Alice, and the auditor approved. The sentence about Dan is doubtful.

## What the proof establishes

The verdict is **checked**. The checker lays the pattern on the approved review, and it fits in one way.

## Try it

```sh
node bin/eyemind.js examples/nested-triple-term-md.md
node bin/eyemind.js --prove-and-check --to md examples/nested-triple-term-md.md
```

Add `- approves(auditor, (Eve, claims, (Bob, knows, Dan)))` and remove the expectations and the checks. Now Bob also knows Dan, and Eve is a source.
