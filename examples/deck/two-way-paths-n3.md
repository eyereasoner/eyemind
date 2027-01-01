# Paths on two-way roads in Notation3

*A rule that first asks its own question still comes to an end.*

[two-way-paths-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/two-way-paths-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/two-way-paths-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/two-way-paths-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/two-way-paths-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=two-way-paths-n3)

---

## The question

Four towns are joined by roads that can be driven both ways. Which towns can be
reached from `:b`?

---

## Intuitive answer

All four, b itself included, because you can drive to a neighbour and back. On roads that go both ways you can drive
in circles for ever. So do as in a maze: put a chalk mark wherever you have been. When you find only places with a
mark, you have seen everything.

---

## Historical background

Remembering the answers of a question, so that asking it again does not start
the same search over, is called tabling. The idea dates from an unpublished note
by David H. D. Warren in 1975. Hisao Tamaki and Taisuke Sato described a method
based on it in 1986, and XSB was the first Prolog system with it.
[Tabled logic programming](https://en.wikipedia.org/wiki/Tabling)

---

## What the N3 says

`two-way-paths-n3.n3`:

```n3
# Four towns are joined by roads that can be driven both ways, and a path can
# be made of two paths. Every town reaches every town, itself included. The
# first rule for :path asks for :path itself: log:table remembers the answers
# of each question, so that the search still ends.

@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix : <http://example.org/towns#> .

[] log:table :path .

:a :road :b, :c .
:b :road :d .
:c :road :d .

{ ?from :path ?to } <= { ?from :path ?via . ?via :path ?to } .
{ ?from :path ?to } <= { ?from :road ?to } .
{ ?from :path ?to } <= { ?to :road ?from } .

{ :b :path ?to } log:query { :b :path ?to } .
```

---

## What eyemind concludes

```n3
@prefix : <http://example.org/towns#> .

:b :path :a .
:b :path :b .
:b :path :c .
:b :path :d .
```

The first rule for `:path` begins by asking for a `:path`. Without tabling that
question would ask itself again and again. The line `[] log:table :path .`
makes each question remember its answers, so the search stops when no new ones
come. Town b also reaches itself, by going to a neighbour and back.

The check report records the claims as terms:

```js
result(iri('http://example.org/towns#b'), iri('http://example.org/towns#path'), iri('http://example.org/towns#a'))
result(iri('http://example.org/towns#b'), iri('http://example.org/towns#path'), iri('http://example.org/towns#b'))
result(iri('http://example.org/towns#b'), iri('http://example.org/towns#path'), iri('http://example.org/towns#c'))
result(iri('http://example.org/towns#b'), iri('http://example.org/towns#path'), iri('http://example.org/towns#d'))
```

---

## What the proof establishes

A path can often be derived in several ways, some of which go around in
circles. The proof gives each path a derivation that rests on shorter ones, down
to the roads. The checker follows them, and confirms from the remembered answers
that no path is missing.

The saved report ends with `verdict('checked')`. The checker reads the program
and the proof, and never calls the reasoning engine.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/two-way-paths-n3.n3
node bin/eyemind.js --proof examples/two-way-paths-n3.n3
node bin/eyemind.js --check-proof examples/proof/two-way-paths-n3.jsonld examples/two-way-paths-n3.n3
```
