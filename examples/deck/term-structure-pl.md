# Inspecting records and constructing receipts

*=.. takes records apart to check them against a schema and builds a receipt for each accepted one.*

[term-structure-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/term-structure-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/term-structure-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/term-structure-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/term-structure-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=term-structure-pl)

## The question

A batch holds `temperature(room, 21)`, `location(sensor, north, 3)`,
`location(sensor, north)` and `unexpected(on)`. A schema expects
temperature with two arguments and location with three. Which records are
accepted, which are rejected, and what receipt does each accepted one get?

## Intuitive answer

The temperature and the location with three values are accepted, and the other two are rejected. It is a counter with
forms. Look at the title and count the boxes. A location with two boxes filled in is not complete, and nobody knows a
form called "unexpected". Each good form gets a receipt with what was on it.

## Historical background

The DECsystem-10 Prolog User's Manual of the University of Edinburgh,
dated 10 November 1982, lists `=..` among its meta-logical predicates: the
list holds the principal functor of a term followed by its arguments, and
either side can build the other. The predicate is called "univ", and ISO
Prolog includes it. The rules here use it both ways, to take records apart
and to build receipts.
[DECsystem-10 Prolog User's Manual (1982)](https://pages.cs.wisc.edu/~fischer/cs538.s04/prolog/prolog-manual.txt) · [=../2, SWI-Prolog manual](https://www.swi-prolog.org/pldoc/man?predicate=%3D..%2F2)

## What we tell eyemind

`=..` works both ways: it decomposes a record into `[Name | Arguments]`,
and it constructs the receipt from such a list:

```prolog
receipt(Record, Receipt) :-
  accepted(Record),
  Record =.. [Name | Arguments],
  Receipt =.. [accepted_record, Name, Arguments].
```

`rejected/3` uses `\+ schema(Name, Arity)`. A constructed term is data;
it is never run as a goal.

## What eyemind concludes

```text
% Answer 2
rejected(unexpected(on), unexpected, 1).
rejected(location(sensor, north), location, 2).

% Answer 3
receipt(temperature(room, 21), accepted_record(temperature, [room, 21])).
receipt(location(sensor, north, 3), accepted_record(location, [sensor, north, 3])).
```

The goal checks also confirm that `[a, b] =.. ['.', a, [b]]` holds, and
that `=..` builds `reading(42)` from `[reading, Value]`.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [unexpected('on'), 'unexpected', 1])
```

## What the proof establishes

The saved proof is **checked**: each shape, rejection and receipt replays
the firing that made it, and each rejection rests on the complete listing of
the schema.

## Try it

```sh
node bin/eyemind.js examples/term-structure-pl.pl
node bin/eyemind.js --proof examples/term-structure-pl.pl
node bin/eyemind.js --check-proof examples/proof/term-structure-pl.jsonld examples/term-structure-pl.pl
```
