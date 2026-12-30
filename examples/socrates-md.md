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
