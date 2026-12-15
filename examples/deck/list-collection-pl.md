# Collecting order items into lists

*aggregate_all(list(...)) collects each order's items, keeping distinct lines apart and repeated facts once.*

[list-collection-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/list-collection-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/list-collection-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/list-collection-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/list-collection-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=list-collection-pl)

## The question

A warehouse has three orders: alpha with three lines, one of them stated
twice, beta with one line and empty with none. What is each order's pick
list, and which lines request at least ten units?

## Historical background

ISO Prolog has all-solutions predicates, `findall/3`, `bagof/3` and
`setof/3`, that collect the answers of a query in a list. The
`library(aggregate)`, credited to Richard O'Keefe and placed in the public
domain from the DEC-10 library, generalizes them with templates such as
`count`, `sum`, `bag` and `set`. This example uses `aggregate_all/3` with
`list(...)`, and under set semantics a repeated fact is collected once.
[Prolog](https://en.wikipedia.org/wiki/Prolog) · [SWI-Prolog library(aggregate)](https://www.swi-prolog.org/pldoc/man?section=aggregate)

## What we tell eyemind

`aggregate_all(list(Term), Goal, List)` collects a term for each solution of
the goal. The order is bound first, so each order gets its
own list:

```prolog
pick_list(Order, Items) :-
    order(Order),
    aggregate_all(list(item(Product, Quantity)), line(Order, Line, Product, Quantity), Items).
```

Solutions are a set, so lines 1 and 3 of alpha, which differ in their line
number, give two bolts items, while the repeated fact for line 3 counts once.
`occurrences/3` counts an item in a list, so a check need not depend on the
list's order.

## What eyemind concludes

```text
% Answer 1
pick_list(alpha, [item(bolts, 4), item(bolts, 4), item(nuts, 4)]).
pick_list(beta, [item(washers, 12)]).
pick_list(empty, []).

% Answer 3
bulk_list(alpha, []).
bulk_list(beta, [item(washers, 12)]).
bulk_list(empty, []).
```

An order without matching lines collects the empty list.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, [[4, 4, 4]])
```

## What the proof establishes

The saved proof is **checked**: each list rests on the complete listing of
the order's lines, so no line can be missing from it, and the occurrence
counts follow the collected list element by element.

## Try it

```sh
node bin/eyemind.js examples/list-collection-pl.pl
node bin/eyemind.js --proof examples/list-collection-pl.pl
node bin/eyemind.js --check-proof examples/proof/list-collection-pl.jsonld examples/list-collection-pl.pl
```
