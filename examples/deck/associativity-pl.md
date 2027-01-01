# Finding a counterexample to associativity

*Change one cell of an operation table and find where regrouping gives a different result.*

[associativity-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/associativity-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/associativity-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/associativity-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/associativity-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=associativity-pl)

## The question

Which laws survive if we change the `a × a` cell of the cyclic table from
`b` to `a`? For associativity, which triples make `(A × B) × C` and
`A × (B × C)` disagree?

## Intuitive answer

The identity and the order of two things survive, and the free choice of brackets does not. There are four triples
where it goes wrong, such as b, a, a. You change one cell of a table, as if you retied one thread in a cloth. At first
it looks the same. Only when you try all triples do you see where it pulls.

## Historical background

In his 1854 paper on groups, Arthur Cayley used tables to specify products
of abstract symbols. The example uses a table for the cyclic group of
order three and a second one made by changing a single product. Both
define an operation on the same finite set, so their laws can be checked
by looking up every relevant pair or triple.
[Cayley's paper in his collected works](https://www.cambridge.org/core/books/abs/collected-mathematical-papers/on-the-theory-of-groups-as-depending-on-the-symbolical-equation-n-1/FE11AEA9B93F9219A1B263DA481198CB) ·
[Historical notes and excerpts by Janet Heine Barnett](https://www.cs.nmsu.edu/historical-projects/Projects/Cayley.pdf)

## What we tell eyemind

The symbols `e`, `a` and `b` index the rows and columns. The checker
requires each pair to have exactly one distinct value in that same set.
It then tests identity and commutativity over the pairs, and compares
the two groupings of every triple.

![Quill compares two operation tables. The cell in row a and column a changes from b to a, while the other entries stay the same.](../../assets/cartoons/operation-table-change.svg)

<p aria-hidden="true"><em>Quill compares two operation tables. The cell in row a and column a changes from b to a, while the other entries stay the same.</em></p>

## What eyemind concludes

Both tables are complete, have identity `e` and commute. The cyclic table
is associative. The changed table gives these four counterexamples.

```prolog
associativity_failure(changed, b, a, a, a, e).
associativity_failure(changed, a, a, b, e, a).
associativity_failure(changed, a, b, b, b, a).
associativity_failure(changed, b, b, a, a, b).
```

The compiled program records the associative table and the bindings of
the counterexample query, including the triple `(a, a, b)`.

```js
struct('$pl:answer', 4, ['cyclic'])
struct('$pl:answer', 5, ['a', 'a', 'b', 'e', 'a'])
```

## What the proof establishes

The saved proof is **checked**. It checks the completeness of each table,
the two lookups per grouping for each counterexample, and the absence of
any counterexample for `cyclic`.

## Try it

```sh
node bin/eyemind.js examples/associativity-pl.pl
node bin/eyemind.js --check-proof examples/proof/associativity-pl.jsonld examples/associativity-pl.pl
```

Remove `row(cyclic, b, [b, e, a]).` and rerun the example. There is now
no associative table in the answers. `associative/1` requires all the
products to be defined before it uses absence of counterexamples.
[Prolog, with sets](https://eyereasoner.github.io/eyemind/BOOK#6-prolog-with-sets)
