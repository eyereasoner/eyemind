# Strong links and their sources in Logic Markdown

*Strong links connect places, and a weak rumor is kept with the name of who told it.*

[provenance-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/provenance-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/provenance-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/provenance-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/provenance-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=provenance-md)

## The question

Three links between places each have a weight and a source. Which places
connect through strong evidence, and who reported each link?

## Intuitive answer

From a you reach b, and by way of b also d, and the survey and the other sources are named with their links. A link
counts only when its evidence is strong enough. The rumour about b and c is too weak to travel along. It is still
written down, with the name of who spread it. So you can see what was said, and what we build on.

## Historical background

*Provenance* comes from the French *provenir*, to come from. Museums use it
for the chain of owners behind a work. Titian's *Diana and Actaeon* has a
complete one, back to Philip II of Spain, for whom it was painted in the
1550s. The links in this example keep a chain as well. Each connection a
rule derives still says who reported it.
[Provenance](https://en.wikipedia.org/wiki/Provenance) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

## What we tell eyemind

A note has the link as a list, and the weight and the source are about the note. The rule `connected` opens the quote, and `reported` passes it on closed.

```markdown
<!-- Three links between places, each with a note: how strong it is and who reported it. Only strong links connect. Shows a quoted link as
     a list, with facts about the quote. -->

# Which links can we build on?

A rumor is a link too. We **write it down**, but we do not travel along it.

## Facts

Each note quotes a link.

- note(1, (a, link, b))
- weight(1, 9)
- source(1, survey)

- note(2, (b, link, c))
- weight(2, 2)
- source(2, rumor)

- note(3, (b, link, d))
- weight(3, 7)
- source(3, survey)

- strong(5)

## Rules

### connected(?x, ?y) if

- note(?note, (?x, link, ?y))
- weight(?note, ?weight)
- strong(?limit)
- ?weight > ?limit

### connected(?x, ?z) if

- connected(?x, ?y)
- connected(?y, ?z)

Who reported a link does not depend on its weight.

### reported(?source, ?link) if

- note(?note, ?link)
- source(?note, ?source)

## Questions

- connected(?x, ?y)
- reported(?source, ?link)

## Checks

Both ends have a strong link.

### connected(?x, ?y) only if

- note(?first, (?x, link, ?any))
- note(?last, (?other, link, ?y))
- weight(?last, ?weight)
- ?weight >= 6
- ?x != ?y

Nothing that was said gets lost.

### reported(?source, ?link) only if

- count(reported(?s, ?l)) = count(note(?n, ?q))

## Expectations

- [x] connected(a, b)
- [x] connected(a, d)
- [x] connected(b, d)
- [ ] connected(b, c)
- [x] reported(rumor, (b, link, c))
```

## What eyemind concludes

```text
### connected(?x, ?y)

- connected(a, b)
- connected(a, d)
- connected(b, d)

### reported(?source, ?link)

- reported(rumor, (b, link, c))
- reported(survey, (a, link, b))
- reported(survey, (b, link, d))
```

From a you reach b and d, and from b you reach d. Nobody travels to c, but the rumor about it stays on the list.

## What the proof establishes

The verdict is **checked**. The checker follows each connection back to notes with a weight above 5.

## Try it

```sh
node bin/eyemind.js examples/provenance-md.md
node bin/eyemind.js --prove-and-check --to md examples/provenance-md.md
```

Change the weight of note 2 to 6 and remove the expectations. Now c is connected as well.
