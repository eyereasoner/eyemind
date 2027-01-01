# Points-to analysis

*Inclusion rules propagate pointer targets through copies, a store and a load until nothing new follows.*

[pointer-analysis-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/pointer-analysis-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pointer-analysis-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pointer-analysis-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pointer-analysis-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pointer-analysis-pl)

## The question

A tiny program runs x = &object_a, z = &object_b, y = x, *y = z, q = *x and
r = q. Which objects may each variable point to?

## Intuitive answer

The variables x and y may point to object_a, and z, q and r to object_b. Pointers are like notes with an address on
them. Copying a note gives you the same address. y and x have the same address. So what is put there by way of y, you
find again by way of x. Follow all notes until nothing new turns up.

## Historical background

Lars Ole Andersen described inclusion-based points-to analysis for C in his
1994 PhD thesis, *Program Analysis and Specialization for the C Programming
Language*, at DIKU, University of Copenhagen. Each statement becomes an
inclusion between sets of targets, solved to a fixpoint; here each inclusion
is a rule, and the fixpoint is the facts the rules derive.
[Pointer analysis](https://en.wikipedia.org/wiki/Pointer_analysis)

## What we tell eyemind

An address gives a target and a copy passes targets on. A store through a
pointer fills the field of every object the pointer may reach, and a load
reads it back:

```prolog
field_points_to(HeapObject, ValueObject) :-
    store(Pointer, Value),
    points_to(Pointer, HeapObject),
    points_to(Value, ValueObject).
points_to(To, ValueObject) :-
    load(To, Pointer),
    points_to(Pointer, HeapObject),
    field_points_to(HeapObject, ValueObject).
```

The rules are mutually recursive, and eyemind runs them forward until no new
fact appears.

## What eyemind concludes

```text
% Answer 1
points_to(x, object_a).
points_to(z, object_b).
points_to(y, object_a).
points_to(q, object_b).
points_to(r, object_b).

% Answer 2
field_points_to(object_a, object_b).
```

The load q = *x recovers object_b through the store *y = z, since x and y
both point to object_a. Goal check 8 confirms q never points to object_a.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['x', 'object_a'])
```

## What the proof establishes

The saved proof is **checked**: each target replays the firing that derived
it, and the negation and the count of five targets rest on the complete
listing of `points_to` facts, closed under the rules.

## Try it

```sh
node bin/eyemind.js examples/pointer-analysis-pl.pl
node bin/eyemind.js --proof examples/pointer-analysis-pl.pl
node bin/eyemind.js --check-proof examples/proof/pointer-analysis-pl.jsonld examples/pointer-analysis-pl.pl
```
