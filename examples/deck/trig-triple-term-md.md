# Accepting a named-graph claim in Logic Markdown

*A claim is accepted for the source that makes it, and for nobody else.*

[trig-triple-term-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/trig-triple-term-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/trig-triple-term-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/trig-triple-term-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/trig-triple-term-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=trig-triple-term-md)

## The question

Two notebooks contain claims about whom Bob knows. Where does an accepted
claim belong?

## Intuitive answer

In the same notebook that it came from. If a claim stands in the notebook of one source and we accept it, we write it in that
notebook too. So it becomes a fact *according to that source*, and not a fact for everybody.

## Historical background

A name for a graph came before a compact name for a statement. Jeremy
Carroll and others defined named graphs in 2005, and Chris Bizer and Richard
Cyganiak designed the TriG syntax for them, a Recommendation since 2014. RDF
1.2 adds triple terms. This page needs both ideas: the claim is a quoted
statement, written as a list, and its source has a place of its own.
[Named graph](https://en.wikipedia.org/wiki/Named_graph) · [TriG](https://www.w3.org/TR/2014/REC-trig-20140225/) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

## What we tell eyemind

The claim is a list in the second place, and the notebook stands in the third. The rule opens the list and keeps the notebook.

```markdown
<!-- Two notebooks with claims. An accepted claim becomes a fact in the notebook that it came from. Shows a quoted sentence as a
     list, next to a place for its source. -->

# A fact according to whom?

One notebook says that Bob knows Carol, and the other says that he does not know her at all. **Both can be right about what they say.**

## Facts

Who claims something, what, and in which notebook.

- claims(Alice, (Bob, knows, Carol), the red notebook)
- claims(Eve, (Bob, avoids, Carol), the blue notebook)
- claims(Eve, (Bob, knows, Dan), the blue notebook)

In each notebook we accept one person.

- accepts(the red notebook, Alice)
- accepts(the blue notebook, Eve)

## Rules

### holds(?s, ?p, ?o, ?notebook) if

- claims(?who, (?s, ?p, ?o), ?notebook)
- accepts(?notebook, ?who)

Something that all notebooks say.

### agreed(?s, ?p, ?o) if

- holds(?s, ?p, ?o, the red notebook)
- holds(?s, ?p, ?o, the blue notebook)

## Questions

- holds(?s, ?p, ?o, ?notebook)
- agreed(?s, ?p, ?o)

## Checks

### holds(?s, ?p, ?o, ?notebook) only if

- count(claims(?who, (?s, ?p, ?o), ?notebook)) > 0
- count(accepts(?notebook, ?who)) = 1

## Expectations

- [x] holds(Bob, knows, Carol, the red notebook)
- [ ] holds(Bob, knows, Carol, the blue notebook)
- [x] holds(Bob, knows, Dan, the blue notebook)
- [ ] agreed(Bob, knows, Carol)
- [ ] agreed(Bob, knows, Dan)
- [ ] agreed(Bob, avoids, Carol)
```

## What eyemind concludes

```text
### holds(?s, ?p, ?o, ?notebook)

- holds(Bob, avoids, Carol, the blue notebook)
- holds(Bob, knows, Carol, the red notebook)
- holds(Bob, knows, Dan, the blue notebook)

### agreed(?s, ?p, ?o)

No answers.
```

Bob knows Carol according to the red notebook, and the blue one says something else. They agree on nothing.

## What the proof establishes

The verdict is **checked**. The checker follows each fact back to a claim in the same notebook, and confirms that no sentence stands in both.

## Try it

```sh
node bin/eyemind.js examples/trig-triple-term-md.md
node bin/eyemind.js --prove-and-check --to md examples/trig-triple-term-md.md
```

Add `- claims(Eve, (Bob, knows, Carol), the blue notebook)` and remove the expectations. Now both notebooks agree on one sentence.
