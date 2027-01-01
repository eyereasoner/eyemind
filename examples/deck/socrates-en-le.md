# Socrates in Logical English

*Class membership follows the subclass hierarchy, in Logical English compiled to LS.*

[socrates-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/socrates-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/socrates-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/socrates-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/socrates-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/socrates-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/socrates-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/socrates-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/socrates-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/socrates-pl-le)

## The question

Socrates is a human, and the class of humans is a subclass of the mortals.
To which classes does Socrates belong? The Logic Script, Notation3 and
SPARQL RL versions ask the same question with the same structure: one
general rule follows the class hierarchy.

## Intuitive answer

To the humans, as we are told, and also to the mortals. Think of a box in a bigger box: what is in the small one is
also in the big one. Socrates is in the box of humans, and that box is in the box of mortals. One sentence says this
for anything and for any two boxes.

## Historical background

The familiar Socrates argument illustrates class inclusion in the tradition of
Aristotle's syllogistic. Logical English brings the premises and conclusion
into the grammar of an executable rule language. The same pattern can be read
as prose and followed as a computation.
[Aristotle, Prior Analytics, Book I](https://classics.mit.edu/Aristotle/prior.1.i.html) · [Logical English at CNL 2021](https://www.doc.ic.ac.uk/~rak/papers/Logical%20English%20at%20CNL2021.pdf)

## What we tell eyemind

The input is [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC),
the controlled natural language of Robert Kowalski and his colleagues. The
templates `*a thing* is a type of *a class*` and
`*a class* is a subclass of *a class*` declare the two sentence patterns.
The rule

```text
a thing is a type of another class
    if the thing is a type of a class
    and the class is a subclass of the other class.
```

uses them: `a thing` and `a class` introduce variables, `another class` is
`an other class`, and `the thing`, `the class` and `the other class` refer
back to them. The facts `Socrates is a type of Human.` and
`Human is a subclass of Mortal.` state the premises, and the query
`which thing is a type of which class` asks for every membership.

## What eyemind concludes

The default output is another `.le` file, with the query's answers as
sentences:

```text
% query mortal
Socrates is a type of Mortal.
Socrates is a type of Human.
```

The JavaScript check report holds the same answers as LS terms:

```js
struct('le:answer', 'mortal', 'Socrates', 'Mortal')
struct('le:answer', 'mortal', 'Socrates', 'Human')
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program. The rule
depends on itself, so it compiles to the forward rule
`implies([is_a_type_of(Thing, Class), is_a_subclass_of(Class, OtherClass)], is_a_type_of(Thing, OtherClass))`,
as in the Logic Script version. That the compilation reads the English as
intended is a matter of the compiler and its tests; the proof establishes the
answers under the rule and facts.

## Try it

```sh
node bin/eyemind.js examples/socrates-en.le
node bin/eyemind.js --program examples/socrates-en.le > /tmp/socrates-en-le.js
node bin/eyemind.js --proof examples/socrates-en.le
node bin/eyemind.js --check-proof examples/proof/socrates-en-le.jsonld examples/socrates-en.le
node bin/eyemind.js --explain examples/socrates-en.le
```

Add the fact `Mortal is a subclass of Being.` and ask the query again:
Socrates is then also a type of Being.
