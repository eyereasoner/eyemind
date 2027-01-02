# Terms in Logic Markdown

*Find a statement inside a quotation, without saying that it is true.*

[terms-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/terms-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/terms-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/terms-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/terms-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=terms-md)

## The question

Sometimes you want to talk *about* statements without claiming that they are true, as when you quote someone. Can a page look inside a
quotation, report what it says, and keep that apart from what the page itself states?

## Intuitive answer

Yes. A quotation is a list of statements, and you can look through a list. The rule finds both statements of the note and reports that they
stand there. It does not say that they are true, as you can read a letter aloud without agreeing with it. Who wrote the note stays
open: somebody did.

## Historical background

The RDF Recommendation of 1999 could describe the web with three-part statements, and could mention a statement only by taking it
apart. Tim Berners-Lee's Notation3 put a graph between braces instead and made it a term like any other. Here a list of three values does
the same work for a statement, and a list of such lists for a quotation.
[RDF Model and Syntax, 1999](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/)

## What we tell eyemind

A list can hold lists. So a statement fits into a quotation, and a text with its language fits into a statement.

```markdown
<!-- A quotation is a list of statements, and each statement a list of three parts. Shows `in` to look inside a
     quotation, and `some` for a name that nobody gave. -->

# What does the quotation say?

Somebody wrote: "this page has the title hello". We can say that it **stands there**. Whether it is true is another matter.

## Facts

Subject, property and value. The text has a language.

- quoted(note1, ((page, title, (hello, English)), (page, author, Ann)))

- stated(page, language, English)

## Rules

### found(?note, ?statement) if

- quoted(?note, ?statements)
- ?statement in ?statements

What we state ourselves counts as true, and a quotation does not.

### true((?subject, ?property, ?value)) if

- stated(?subject, ?property, ?value)

Somebody wrote each note, but we do not know who.

### writer(?note, ?someone) if

- quoted(?note, ?statements)
- some ?someone

## Questions

- found(?note, ?statement)
- true(?statement)
- writer(?note, ?someone)

## Checks

### found(?note, (?subject, ?property, ?value)) only if

- quoted(?note, ?statements)
- length(?statements) >= 1
- count(true((?subject, ?property, ?value))) = 0

### true((?subject, ?property, ?value)) only if

- stated(?subject, ?property, ?value)

### writer(?note, ?someone) only if

- quoted(?note, ?statements)

## Expectations

- [x] found(note1, (page, title, (hello, English)))
- [ ] true((page, title, (hello, English)))
- [x] true((page, language, English))
```

## What eyemind concludes

```text
### found(?note, ?statement)

- found(note1, (page, author, Ann))
- found(note1, (page, title, (hello, English)))

### true(?statement)

- true((page, language, English))

### writer(?note, ?someone)

- writer(note1, *someone 1*)
```

Two statements stand in the note. Only the one of the page itself counts as true. The writer has no name.

## What the proof establishes

The verdict is **checked**. The checker looks into the quotation and finds the same statements. It does not judge whether the note is right.

## Try it

```sh
node bin/eyemind.js examples/terms-md.md
node bin/eyemind.js --prove-and-check --to md examples/terms-md.md
```

Ask `true((page, title, (hello, English)))`. The answer is no, although the note says so.
