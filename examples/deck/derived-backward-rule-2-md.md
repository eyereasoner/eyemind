# A lesson about Socrates in Logic Markdown

*A lesson teaches two sentences, and another rule puts them together.*

[derived-backward-rule-2-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/derived-backward-rule-2-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/derived-backward-rule-2-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/derived-backward-rule-2-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/derived-backward-rule-2-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=derived-backward-rule-2-md)

## The question

The old textbook argument: Socrates is human, every human is mortal, so Socrates is mortal. Here neither starting point is a plain fact. A lesson brings both
sentences, and an ordinary rule about kinds must then pick them up. Is Socrates found to be mortal?

## Intuitive answer

Yes. The lesson is like a teacher who writes two new sentences on the board: Socrates is human, and humans are mortal. The other rule does not care who wrote them or
when. It reads them both and concludes that Socrates is mortal.

## Historical background

RDF Schema, a W3C Recommendation since 2004, states that if a class C is a subclass of a class C', then all instances of C are also instances of C', and that
`rdfs:subClassOf` is transitive. The rule about kinds applies that here to Socrates, a human, with human a kind of mortal.
[W3C, RDF Schema 1.1](https://www.w3.org/TR/rdf-schema/)

## What we tell eyemind

The first two rules bring the sentences when there is a lesson. The third one is the old argument.

```markdown
<!-- The old argument about Socrates, where nothing is given as a fact about Socrates. A lesson brings two sentences, and a rule about
     kinds picks them up. Shows rules that conclude what other rules need. -->

# Is Socrates mortal?

Nobody wrote it down. But there is a **lesson**, and whoever attends it hears two sentences.

## Facts

- lesson(logic)

## Rules

The lesson puts two sentences on the board.

### type(Socrates, human) if

- lesson(logic)

### kind(human, mortal) if

- lesson(logic)

This rule does not care who wrote them, or when.

### type(?who, ?wider) if

- type(?who, ?kind)
- kind(?kind, ?wider)

### passed(test) if

- type(Socrates, mortal)

## Questions

- type(Socrates, ?kind)
- passed(?what)

## Checks

### type(?who, mortal) only if

- type(?who, human)
- kind(human, mortal)

### passed(?what) only if

- lesson(logic)
- type(Socrates, mortal)

## Expectations

- [x] type(Socrates, mortal)
- [x] passed(test)
- [ ] type(mortal, Socrates)
```

## What eyemind concludes

```text
### type(Socrates, ?kind)

- type(Socrates, human)
- type(Socrates, mortal)

### passed(?what)

- passed(test)
```

Socrates is mortal, and the test is passed.

## What the proof establishes

The verdict is **checked**. The checker follows the conclusion back to the two sentences, and both of them to the lesson.

## Try it

```sh
node bin/eyemind.js examples/derived-backward-rule-2-md.md
node bin/eyemind.js --prove-and-check --to md examples/derived-backward-rule-2-md.md
```

Remove the rule about `kind`, and write a fact `- kind(human, mortal)` instead. Nothing changes, because the rule about kinds does not ask where a sentence comes from.
