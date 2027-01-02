# Describing quoted graphs with lists in Logic Markdown

*A bundle of quoted sentences is a list of lists, and reading it tells whom it is about.*

[graph-term-emulation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/graph-term-emulation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/graph-term-emulation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/graph-term-emulation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/graph-term-emulation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=graph-term-emulation-md)

## The question

Which quoted graph describes social links, and whom does each quoted graph mention?

## Intuitive answer

Graph g1 does, and it mentions Alice, Bob and Carol. Graph g2 mentions Alice and tea. Each graph is a bundle of quoted
sentences, threaded on a string. Follow the string, read each sentence, and note who is in it. When a sentence says
"knows", the bundle is about social links.

## Historical background

In 1931 Kurt Gödel gave every formula of arithmetic a number, so that
arithmetic, which only knows numbers, could talk about its own formulas. The
trick is general. A language that cannot quote can describe a quotation in
the things it does have. Logic Markdown has lists, and so a quoted graph
becomes a list of sentences here, and each sentence a list of three words.
[Gödel numbering](https://en.wikipedia.org/wiki/G%C3%B6del_numbering)

## What we tell eyemind

A bundle is a list, and each sentence in it is a list of three. The rule `rest` takes the sentences off, one by one. The page never says that Alice knows Bob.

```markdown
<!-- Two bundles of quoted sentences. Shows how to read such a bundle without believing it: which one is about people who know each other, and
     who is mentioned. -->

# What is this bundle about?

Somebody hands you two bundles of notes. **You do not have to believe them** to say what they are about.

## Facts

- bundle(g1, ((Alice, knows, Bob), (Bob, knows, Carol)))
- bundle(g2, ((Alice, likes, tea)))

- note(note 1, g1)

## Rules

Go through the bundle from front to back.

### rest(?bundle, ?sentences) if

- bundle(?bundle, ?sentences)

### rest(?bundle, ?more) if

- rest(?bundle, (?sentence, ...?more))

Read the sentence in front.

### sentence(?bundle, ?s, ?p, ?o) if

- rest(?bundle, ((?s, ?p, ?o), ...?more))

### social(?bundle) if

- sentence(?bundle, ?s, knows, ?o)

### mentions(?bundle, ?who) if

- sentence(?bundle, ?who, ?p, ?o)

### mentions(?bundle, ?what) if

- sentence(?bundle, ?s, ?p, ?what)

What we can say about a note on a bundle.

### topic(?note, ?who) if

- note(?note, ?bundle)
- mentions(?bundle, ?who)

## Questions

- social(?bundle)
- mentions(?bundle, ?who)
- topic(?note, ?who)

## Checks

The word between two names is not mentioned itself.

### mentions(?bundle, ?who) only if

- bundle(?bundle, ?sentences)
- ?who not in (knows, likes)
- count(sentence(?bundle, ?s, ?p, ?o)) = length(?sentences)

### social(?bundle) only if

- count(mentions(?bundle, ?who)) > 1

## Expectations

- [x] social(g1)
- [ ] social(g2)
- [x] mentions(g1, Alice)
- [x] mentions(g1, Bob)
- [x] mentions(g1, Carol)
- [x] mentions(g2, Alice)
- [x] mentions(g2, tea)
- [x] topic(note 1, Carol)
- [ ] topic(note 1, tea)
```

## What eyemind concludes

```text
### social(?bundle)

- social(g1)

### mentions(?bundle, ?who)

- mentions(g1, Alice)
- mentions(g1, Bob)
- mentions(g1, Carol)
- mentions(g2, Alice)
- mentions(g2, tea)

### topic(?note, ?who)

- topic(note 1, Alice)
- topic(note 1, Bob)
- topic(note 1, Carol)
```

Bundle g1 is about social links and mentions Alice, Bob and Carol. Bundle g2 mentions Alice and tea.

## What the proof establishes

The verdict is **checked**. The checker reads each sentence in its bundle. Whether the sentences are true plays no part.

## Try it

```sh
node bin/eyemind.js examples/graph-term-emulation-md.md
node bin/eyemind.js --prove-and-check --to md examples/graph-term-emulation-md.md
```

Add `(Dan, knows, Alice)` to bundle g2 and remove the expectations. Now both bundles are social.
