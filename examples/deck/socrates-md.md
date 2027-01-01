# Socrates in Logic Markdown

*Class membership follows the subclass hierarchy in Logic Markdown, with short names for web addresses.*

[socrates-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-md)

## The question

What follows when Socrates is human and humans are mortal?

## Intuitive answer

That Socrates is mortal. Think of a box in a bigger box: what is in the small one is also in the big one.

One rule says exactly that, for anything and for any two boxes. Socrates is in the box of humans, that box is in the box of mortals, and eyemind
concludes the rest. The names on the page are short, and behind each one is a web address, so that everybody means the same Socrates.

## Historical background

The familiar Socrates argument illustrates class inclusion in the tradition of
Aristotle's syllogistic. On the Web each name in it can be an address, and
addresses soon crowd out the argument. John Gruber's Markdown of 2004 has an answer to that.
A *reference-style link* keeps the name in the text and puts the address elsewhere. "The point of
reference-style links is not that they're easier to write," the syntax guide says. "The point is that with
reference-style links, your document source is vastly more readable."
[Aristotle, Prior Analytics, Book I](https://classics.mit.edu/Aristotle/prior.1.i.html) · [Gruber, Markdown syntax](https://daringfireball.net/projects/markdown/syntax)

## What we tell eyemind

The first fact says what Socrates is, and the second how the classes relate. Every name in brackets stands for
an address at the end of the page. That holds for the relations too: `[type]` is the RDF property `rdf:type`, and `[subclass of]` is `rdfs:subClassOf`.
So the page says the same as the [Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/socrates-n3), which
shortens the addresses with prefixes, as in `:Socrates a :Human`.

```markdown
<!-- Socrates is human, and every human is mortal. One rule concludes that
     Socrates is mortal. It shows relations and names that are web addresses:
     the page writes short names in brackets and gives each its address at the
     end. -->

# Is Socrates mortal?

## Facts

- [type]([Socrates], [Human])
- [subclass of]([Human], [Mortal])

## Rules

A member of a class is also a member of every class around it.

### [type](?thing, ?class) if

- [type](?thing, ?part)
- [subclass of](?part, ?class)

## Questions

- [type]([Socrates], ?class)

## Checks

Read the first premise directly: every human is mortal.

### [type](?human, [Human]) only if

- [type](?human, [Mortal])

## Expectations

Socrates is mortal. The class of humans is not a mortal itself.

- [x] [type]([Socrates], [Mortal])
- [ ] [type]([Human], [Mortal])

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[subclass of]: http://www.w3.org/2000/01/rdf-schema#subClassOf
[Socrates]: http://example.org/socrates#Socrates
[Human]: http://example.org/socrates#Human
[Mortal]: http://example.org/socrates#Mortal
```

## What eyemind concludes

```text
### [type]([Socrates], ?class)

- [type]([Socrates], [Human])
- [type]([Socrates], [Mortal])

[type]: http://www.w3.org/1999/02/22-rdf-syntax-ns#type
[Socrates]: http://example.org/socrates#Socrates
[Human]: http://example.org/socrates#Human
[Mortal]: http://example.org/socrates#Mortal
```

The page also has a check, which looks at the result in a second way:

```text
- [x] [type](?human, [Human]): holds for 1 answer, shares the rules of [type]
```

The first class was given, and the second follows from the rule. The answer uses
the same short names as the page, and gives each its address at the end.

## What the proof establishes

The proof is **checked**. Socrates is mortal because a human is, and these two classes are the
only ones. The empty box holds as well: the rule passes membership on to Socrates, and never makes the
class of humans a mortal.

## Try it

```sh
node bin/eyemind.js examples/socrates-md.md
node bin/eyemind.js --explain examples/socrates-md.md
node bin/eyemind.js --prove-and-check --to md examples/socrates-md.md
```

The relations are RDF properties, so the page also reads RDF data. Put `ex:Plato a ex:Human .` in a file, with the prefix
`ex:` for `http://example.org/socrates#`, and give that file after the page. Ask `[type](?who, [Mortal])`, and Plato is mortal as well.
