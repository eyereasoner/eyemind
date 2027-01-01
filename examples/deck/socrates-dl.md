# Socrates in Datalog

*Follow class membership through two subclass links.*

[socrates-dl.dl](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-dl.dl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-dl.dl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-dl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-dl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-dl)

## The question

Which classes contain Socrates if every human is mortal and every mortal is a living being?

## Intuitive answer

Three classes: the humans, the mortals and the living beings. Think of boxes in boxes. Socrates is in the box of
humans, that box is in the box of mortals, and that one in the box of living beings. So he is in all three. One rule
takes him out to the next box, and eyemind repeats it until there is no bigger box.

## Historical background

The 2014 [RDF Schema recommendation](https://www.w3.org/TR/2014/REC-rdf-schema-20140225/#ch_subclassof)
says that every member of a subclass belongs to its superclass. Here we
express that inference directly over two small tables.

## What we tell eyemind

Read the rule from right to left. If P belongs to A and A is a subclass
of B, add P to B. The next round can use that new membership.

```datalog
// Socrates belongs to the human class. Following the subclass links
// also makes him mortal and a living being. One recursive rule does both.

.decl member(person:symbol, category:symbol)
.decl subclass(child:symbol, parent:symbol)

member("Socrates", "human").
subclass("human", "mortal").
subclass("mortal", "living being").

member(P, B) :- member(P, A), subclass(A, B).
.output member
```

## What eyemind concludes

```text
member("Socrates", "human").
member("Socrates", "living being").
member("Socrates", "mortal").
```

## What the proof establishes

The first tuple is given. The other two follow by applying the same rule twice. The verdict is **checked**. The checker verifies the complete answers
against the Logic Script
clauses compiled from [Datalog](https://eyereasoner.github.io/eyemind/DL-SPEC).

## Try it

```sh
node bin/eyemind.js examples/socrates-dl.dl
node bin/eyemind.js --prove-and-check examples/socrates-dl.dl
```

Remove the second subclass link. Socrates remains mortal, but the living being row disappears.
