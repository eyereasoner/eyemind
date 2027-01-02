# Who supplied a statement? in Logic Markdown

*A note with a name of its own leads from a sentence to its author and its date, and back.*

[annotation-evidence-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/annotation-evidence-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/annotation-evidence-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/annotation-evidence-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/annotation-evidence-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=annotation-evidence-md)

## The question

Can the statement, its identifier, its author and its recording date all be recovered?

## Intuitive answer

Yes, all four. The sentence says that a is called Alice. On it is a sticky note with a name of its own, t, and on the
note it says: written by Bob, on 7 July 2021. Since the note has a name, you can go from the sentence to the note and
back. Another note quotes a sentence that is not there, so it does not count.

## Historical background

Who said it, and when? On 30 April 2013 W3C published PROV, a family of
documents for recording where data comes from: the things involved, the
activities that made them and the people responsible. RDF 1.2 makes it
possible to attach such facts to a single statement. On this page a note
with a name quotes the statement, and carries its author and its date.
[PROV Overview](https://www.w3.org/TR/prov-overview/) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

## What we tell eyemind

Three facts are about the note t: what it quotes, who wrote it and when. The rules walk along them in both directions.

```markdown
<!-- A statement about a name, and a note on it that has a name of its own. Shows how to go from the statement to the note, from the note to
     its author and date, and back again. -->

# Who wrote this, and when?

A sticky note is stuck on a sentence. The note is called t. **So we can speak about the note.**

## Facts

- stands(a, name, Alice)

- quotes(t, (a, name, Alice))
- writer(t, Bob)
- date(t, 2021-07-07)

A second note quotes something that does not stand anywhere.

- quotes(u, (a, name, Alicia))
- writer(u, Eve)
- date(u, 2021-07-08)

## Rules

### note(?note, ?s, ?p, ?o) if

- stands(?s, ?p, ?o)
- quotes(?note, (?s, ?p, ?o))

### author(?s, ?who) if

- note(?note, ?s, ?p, ?o)
- writer(?note, ?who)

### written(?s, ?day) if

- note(?note, ?s, ?p, ?o)
- date(?note, ?day)

And back: everything that somebody has notes on.

### about(?who, ?s) if

- writer(?note, ?who)
- quotes(?note, (?s, ?p, ?o))

## Questions

- note(?note, ?s, ?p, ?o)
- author(?s, ?who)
- written(?s, ?day)
- about(?who, ?s)

## Checks

Go to the author and come back.

### author(?s, ?who) only if

- about(?who, ?s)
- count(stands(?s, ?p, ?o)) > 0

### written(?s, ?day) only if

- count(date(?note, ?day)) = 1
- count(written(?s, ?any)) = count(author(?s, ?who))

## Expectations

- [x] note(t, a, name, Alice)
- [ ] note(u, a, name, Alicia)
- [x] author(a, Bob)
- [ ] author(a, Eve)
- [x] written(a, 2021-07-07)
- [x] about(Eve, a)
```

## What eyemind concludes

```text
### note(?note, ?s, ?p, ?o)

- note(t, a, name, Alice)

### author(?s, ?who)

- author(a, Bob)

### written(?s, ?day)

- written(a, 2021-07-07)

### about(?who, ?s)

- about(Bob, a)
- about(Eve, a)
```

The sentence stands there, its note is t, Bob wrote it, and the date is 7 July 2021. Eve has a note about a too, but it quotes another name.

## What the proof establishes

The verdict is **checked**. The checker sees that the quote in t is the sentence, word for word, and that the quote in u is not.

## Try it

```sh
node bin/eyemind.js examples/annotation-evidence-md.md
node bin/eyemind.js --prove-and-check --to md examples/annotation-evidence-md.md
```

Add `- stands(a, name, Alicia)` and remove the expectations and the checks. Now both notes count, and the page has two authors.
