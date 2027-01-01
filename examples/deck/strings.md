# A name directory

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/strings.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/strings.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/strings.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/strings.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/strings.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=strings)

## The question

A directory lists people as "SURNAME, Given" with their initial, and keeps
a name in another script with its language and length. What do the rules
make of Ada Lovelace, Alan Turing and Ἀριστοτέλης?

## Intuitive answer

Two listings, "LOVELACE, Ada" and "TURING, Alan", each with the initial A, and a Greek name of 11 characters. The
rules do what you would do by hand: put the surname in capitals, add a comma and the first name, and take the first
letter. The language was written next to the Greek name, so it need not be guessed.

## Historical background

The first volumes of the Unicode Standard appeared in 1991 and 1992. RDF
literals and SPARQL string functions build on a shared character
repertoire. The directory example exercises operations on names and their
annotations that have to work beyond basic Latin text.
[Unicode Consortium, publication history](https://www.unicode.org/history/publicationdates.html) · [W3C, SPARQL 1.1 functions on strings](https://www.w3.org/TR/sparql11-query/#func-strings)

## What we tell eyemind

The JSON-LD data gives two people a given and a family name, plain strings,
and the third a name with the language tag `grc`. A string literal is a
term `literal(Text, datatype(xsd:string))`, so one fact with variables,
`text`, relates a literal to its text in both directions: the rules read a
name's text with it and make a new literal from a text with it. The first
rule takes the first character with `atom_chars`, the upper-case surname
with `atom_upper`, and joins the listing with `atom_concat`. The second
rule unifies the name with `literal(Text, lang(Tag))` to read its language
tag, and counts its characters with `atom_length`.
[SPARQL RL version](https://eyereasoner.github.io/eyemind/examples/deck/strings-srl)

## What eyemind concludes

"LOVELACE, Ada" and "TURING, Alan", both with initial "A", and the Greek
name in script "grc" with 11 characters: the values of the SPARQL RL
example.

```js
rdf(iri('http://example.org/people#p1'), iri('http://example.org/people#listing'), literal('LOVELACE, Ada', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
rdf(iri('http://example.org/people#p3'), iri('http://example.org/people#length'), 11, 'default_graph')
```

## What the proof establishes

The checker reruns the string primitives on the data's texts, Unicode case
conversion and counting included, and matches each new literal. The report
ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/strings.jsonld examples/data/strings.jsonld
node bin/eyemind.js --proof examples/strings.jsonld examples/data/strings.jsonld
node bin/eyemind.js --check-proof examples/proof/strings.jsonld examples/strings.jsonld examples/data/strings.jsonld
```
