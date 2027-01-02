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
