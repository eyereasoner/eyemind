# Who stated it, and when? in Logic Markdown

*Find the sentence that stands there and has a note with its author and its date.*

[annotation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/annotation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/annotation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/annotation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/annotation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=annotation-md)

## The question

Which asserted statement has both an identified source and a recorded date?

## Intuitive answer

That Alice is called Alice Martin: Carol stated it, on 15 January 2025. Think of a sticky note on a sentence. The
sentence stands on its own, and the note says who wrote it and when. The note about Ghent has no date. And the note
about Bruges is complete, but its sentence is not in the text.

## Historical background

Scribes of the fifteenth century marked an important passage in the margin,
beside the text and without touching it. W3C's Annotea project brought that
habit to web pages, and the Web Annotation Recommendations followed on 23
February 2017. An RDF annotation works at the smallest scale. The statement
stands, and a note beside it says who stated it and when.
[Quotation mark, History](https://en.wikipedia.org/wiki/Quotation_mark) · [Annotea](https://www.w3.org/2001/Annotea/) · [Web annotation](https://en.wikipedia.org/wiki/Web_annotation)

## What we tell eyemind

A note holds the sentence as a list. The first two conditions of the rule use the same three variables, so the sentence and the quote must be the same.

```markdown
<!-- A list of sentences, and notes that say who stated a sentence and when. One note is incomplete and one is about a
     sentence that does not stand there. Shows how a fact is matched with a quote of itself. -->

# Which sentence has a complete note?

A sentence can stand in the text. A note can **quote** a sentence. We want both.

## Facts

The text.

- stands(Alice, name, "Alice Martin")
- stands(Alice, city, Ghent)

The notes.

- note(claim1, (Alice, name, "Alice Martin"))
- by(claim1, Carol)
- recorded(claim1, 2025-01-15)

- note(claim2, (Alice, city, Ghent))
- by(claim2, Dave)

- note(claim3, (Alice, city, Bruges))
- by(claim3, Carol)
- recorded(claim3, 2025-02-01)

## Rules

### documented(?s, ?p, ?o, ?who, ?date) if

- stands(?s, ?p, ?o)
- note(?note, (?s, ?p, ?o))
- by(?note, ?who)
- recorded(?note, ?date)

### dated(?note) if

- recorded(?note, ?date)

### undated(?note, ?who) if

- by(?note, ?who)
- not dated(?note)

## Questions

- documented(?s, ?p, ?o, ?who, ?date)
- undated(?note, ?who)

## Checks

### documented(?s, ?p, ?o, ?who, ?date) only if

- count(stands(?s, ?p, ?o)) = 1

### undated(?note, ?who) only if

- count(recorded(?note, ?date)) = 0

## Expectations

- [ ] documented(Alice, city, Ghent, Carol, 2025-01-15)
- [x] documented(Alice, name, "Alice Martin", Carol, 2025-01-15)
- [ ] documented(Alice, city, Bruges, Carol, 2025-02-01)
- [x] undated(claim2, Dave)
```

## What eyemind concludes

```text
### documented(?s, ?p, ?o, ?who, ?date)

- documented(Alice, name, Alice Martin, Carol, 2025-01-15)

### undated(?note, ?who)

- undated(claim2, Dave)
```

Only the name of Alice has a complete note. The note of Dave has no date.

## What the proof establishes

The verdict is **checked**. The checker finds the sentence, the note on it, the author and the date, and confirms that the second note has no date.

## Try it

```sh
node bin/eyemind.js examples/annotation-md.md
node bin/eyemind.js --prove-and-check --to md examples/annotation-md.md
```

Add `- recorded(claim2, 2025-03-01)` and remove the expectations. Now two sentences are documented.
