# A family tree

*Disjunction, a negated conjunction, forall, findall, bagof and setof, lowered to the pure subset.*

[family-tree-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/family-tree-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-tree-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-tree-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-tree-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-tree-pl)

## The question

Ada and Ben are Carl's parents, Ben is also Eva's, Carl is Lia's and Noor's,
and Noor is Finn's. Who are Lia's relatives? Which parents have only
daughters, and which have no grandchildren? What are each parent's
children, who are the grandparents, and which mother has which child?

## Intuitive answer

Carl and Noor are Lia's relatives, Carl has only daughters, and Noor has no grandchildren. You find it all by walking
along the lines of the tree, from child to parent and back. For "only" you have to look at *every* child, and for
"none" you must be sure that the tree is complete.

## Historical background

Family relations have long been the first program of a Prolog course, and
the collection predicates are how Prolog asks for all the answers at once.
ISO Prolog has `findall/3`, `bagof/3` and `setof/3`. `findall/3` gives a
list of every solution, and an empty list when there is none. `bagof/3`
backtracks over the values of the goal's other free variables, and fails
when there is no solution; `V^Goal` tells it not to bind `V`. `setof/3` is
`bagof/3` with its list sorted and its duplicates removed. Prolog itself
grew from the Marseille interpreter that David H. D. Warren took to
Edinburgh, where he and Fernando Pereira built DEC-10 Prolog. Here the
predicates keep their meaning under set semantics, and each answer comes
with a checked proof.
[SWI-Prolog: findall/3](https://www.swi-prolog.org/pldoc/man?predicate=findall/3) · [SWI-Prolog: bagof/3](https://www.swi-prolog.org/pldoc/man?predicate=bagof/3) · [SWI-Prolog: setof/3](https://www.swi-prolog.org/pldoc/man?predicate=setof/3) · [Prolog](https://en.wikipedia.org/wiki/Prolog)

## What we tell eyemind

The input is [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC), with
facts for `parent/2`, `female/1` and `male/1`. `relative/2` is a disjunction
of three cases, `(parent(X, Y) ; parent(Y, X) ; sibling(X, Y))`.
`only_daughters/1` uses `forall(parent(P, C), female(C))`, and
`no_grandchildren/1` the negated conjunction `\+ (parent(P, C), parent(C, _))`.
The queries collect with `bagof/3`, which groups the children by parent,
`setof/3` with `C^Y^` hiding the child and grandchild, and `findall/3` over a
conjunction.

## What eyemind concludes

```text
% Answer 1
relative(lia, carl).
relative(lia, noor).

% Answer 2
only_daughters(carl).

% Answer 3
no_grandchildren(noor).
```

`bagof/3` answers once for each parent, `setof/3` gives the sorted
grandparents `[ada, ben, carl]`, and `findall/3` the mothers with their
children, `['-'(ada, carl), '-'(noor, finn)]`. The check report holds the
answers as terms of the compiled LS program:

```js
struct('$pl:answer', 1, ['carl'])
struct('$pl:answer', 1, ['noor'])
struct('$pl:answer', 2, ['carl'])
struct('$pl:answer', 3, ['noor'])
struct('$pl:answer', 4, ['ben', ['carl', 'eva']])
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program. There the
disjunction is a helper predicate `$pl:or:N` with a clause for each branch,
`forall/2` and the negated conjunction negate helpers of their own, and the
collections are aggregates over the distinct solutions. The proof
establishes the answers under those rules and the facts.

## Try it

```sh
node bin/eyemind.js examples/family-tree-pl.pl
node bin/eyemind.js --program examples/family-tree-pl.pl > /tmp/family-tree-pl.js
node bin/eyemind.js --prove-and-check examples/family-tree-pl.pl
```
