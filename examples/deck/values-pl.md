# Atoms, strings and numbers

*The atom '42', the string "42" and the integer 42 are three different values, and a quoted atom holds a complete IRI.*

[values-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/values-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/values-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/values-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/values-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=values-pl)

## The question

Three records store "42" in different ways: as an atom, as a string and as
an integer. Which record holds the string "42", and what does each record
hold?

## Historical background

In traditional Prolog, single-quoted text is an atom, while double-quoted
text is read as a list of character codes or characters. From version 7,
SWI-Prolog reads double-quoted text as a string, a type of its own: a list
of codes cannot be told apart from text at run time, and atoms are costly
for temporary text. The records here keep the atom '42', the string "42"
and the integer 42 apart.
[Strings, SWI-Prolog manual](https://www.swi-prolog.org/pldoc/man?section=string)

## What we tell eyemind

```prolog
value(atom_record, '42').
value(text_record, "42").
value(number_record, 42).
label('https://example.org/city/Brussels', "Bruxelles").
```

Single quotes make an atom, double quotes a string, and a bare number an
integer. A quoted atom can hold an IRI, with its colons and slashes.

## What eyemind concludes

```text
% Answer 1
value(text_record, "42").

% Answer 2
value(atom_record, '42').
value(text_record, "42").
value(number_record, 42).

% Answer 3
label('https://example.org/city/Brussels', "Bruxelles").
```

Only the string matches `value(Record, "42")`: the atom `'42'` and the
integer `42` are other values. The answers keep each value's form.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['text_record'])
```

## What the proof establishes

The saved proof is **checked**: every answer is a fact of the program, and
the first query's single answer rests on its call table, expanded one level
against the three `value/2` facts.

## Try it

```sh
node bin/eyemind.js examples/values-pl.pl
node bin/eyemind.js --proof examples/values-pl.pl
node bin/eyemind.js --check-proof examples/proof/values-pl.jsonld examples/values-pl.pl
```
