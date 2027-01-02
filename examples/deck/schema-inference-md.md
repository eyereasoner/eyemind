# Schema inference in Logic Markdown

*Five rules read a vocabulary and fill in six facts that nobody wrote down.*

[schema-inference-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/schema-inference-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/schema-inference-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/schema-inference-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/schema-inference-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=schema-inference-md)

## The question

Cats are mammals, mammals are animals, and being a parent of someone is a
way of being related to them. Whoever is a parent, and whoever has one, is
a person. Which facts follow for Koko the cat, and for Alice, the parent of
Bob?

## Intuitive answer

Koko is a mammal and an animal, Alice is related to Bob, and both of them are people. The data never says so, but the
vocabulary does. A word brings its meaning along: who says "parent" also says "related", and also that two people are
involved.

## Historical background

In 2004 W3C's RDF Schema gave Web vocabularies standard terms for subclass,
subproperty, domain and range relationships. Because a schema is itself RDF
data, rules can read it from the same graph as the facts it describes. This
page does so in plain words: the vocabulary and the facts stand in one
relation, and five rules apply it.
[W3C, RDF Schema 1.1](https://www.w3.org/TR/2014/REC-rdf-schema-20140225/)

## What we tell eyemind

Here the property is a value like any other. So a rule can say something about all properties at once, and the vocabulary is data.

```markdown
<!-- A small vocabulary says how words hang together: a cat is a mammal, and who is a parent of somebody is related
     to them. Shows rules that read the vocabulary as data, with the property as a value, after
     RDF Schema (W3C). -->

# What do the words already say?

Koko is a cat. Alice is the parent of Bob. **Six more facts** follow from the words alone.

## Facts

The vocabulary.

- says(cat, is a kind of, mammal)
- says(mammal, is a kind of, animal)
- says(is a parent of, is a way to say, is related to)
- says(is a parent of, is said of a, person)
- says(is a parent of, leads to a, person)

The facts.

- says(Koko, is a, cat)
- says(Alice, is a parent of, Bob)

## Rules

### holds(?s, ?p, ?o) if

- says(?s, ?p, ?o)

A kind of a kind is a kind.

### holds(?a, is a kind of, ?c) if

- holds(?a, is a kind of, ?b)
- holds(?b, is a kind of, ?c)

### holds(?x, is a, ?b) if

- holds(?x, is a, ?a)
- holds(?a, is a kind of, ?b)

Whatever holds with a narrow word also holds with a wide one.

### holds(?s, ?q, ?o) if

- holds(?s, ?p, ?o)
- holds(?p, is a way to say, ?q)

Who a word is said of, and whom it leads to.

### holds(?s, is a, ?class) if

- holds(?s, ?p, ?o)
- holds(?p, is said of a, ?class)

### holds(?o, is a, ?class) if

- holds(?s, ?p, ?o)
- holds(?p, leads to a, ?class)

### new(?s, ?p, ?o) if

- holds(?s, ?p, ?o)
- not says(?s, ?p, ?o)

## Questions

- new(?s, ?p, ?o)

## Checks

None of these facts stood there already.

### new(?s, ?p, ?o) only if

- count(says(?s, ?p, ?o)) = 0
- holds(?s, ?p, ?o)

## Expectations

- [x] new(Koko, is a, animal)
- [x] new(Alice, is related to, Bob)
- [x] new(Bob, is a, person)
- [x] new(Koko, is a, mammal)
- [x] new(Alice, is a, person)
- [x] new(cat, is a kind of, animal)
- [ ] new(Koko, is a, person)
- [ ] new(Koko, is a, cat)
- [ ] new(Bob, is related to, Alice)
```

## What eyemind concludes

```text
### new(?s, ?p, ?o)

- new(Alice, is a, person)
- new(Alice, is related to, Bob)
- new(Bob, is a, person)
- new(Koko, is a, animal)
- new(Koko, is a, mammal)
- new(cat, is a kind of, animal)
```

A cat is an animal, and Koko is a mammal and an animal. Alice is related to Bob, and both are people.

## What the proof establishes

The verdict is **checked**. The checker repeats the five rules until nothing is new, and confirms that these six facts were not given.

## Try it

```sh
node bin/eyemind.js examples/schema-inference-md.md
node bin/eyemind.js --prove-and-check --to md examples/schema-inference-md.md
```

Add `- says(animal, is a kind of, living thing)`. Koko, the cat and the mammal each get one more line.
