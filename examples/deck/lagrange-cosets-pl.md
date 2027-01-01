# Lagrange's theorem and the cosets of S3

*Tabled list patterns, negation and counts find the cosets of a subgroup and confirm Lagrange's identity 6 = 2 × 3.*

[lagrange-cosets-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/lagrange-cosets-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/lagrange-cosets-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/lagrange-cosets-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/lagrange-cosets-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=lagrange-cosets-pl)

## The question

S3 is the group of the six rearrangements of three objects. Its subgroup H
holds the identity and the swap of 1 and 2. What are the left cosets of H,
does the group's order equal H's order times their number, and is H normal?

## Intuitive answer

There are three, of two members each, and 2 × 3 = 6. No, H is not normal. Divide the six rearrangements over little
boxes. Each box is the subgroup, moved to another place. So all boxes are the same size, nothing falls outside, and
nothing is in two of them. That is why the size of a subgroup always divides the size of the group. Not normal means
that it matters from which side you move it.

## Historical background

Joseph-Louis Lagrange showed in his *Réflexions sur la résolution algébrique
des équations* (1770–1771) that the number of values a polynomial in n
variables takes under the permutations of those variables divides n!; the
theorem that a subgroup's order divides the group's order is named after
him. Here the group is the permutations of three objects, and the count
6 = 2 × 3 is computed from its six permutations.
[Lagrange's theorem](https://en.wikipedia.org/wiki/Lagrange%27s_theorem_(group_theory))

## What we tell eyemind

A permutation lists the images of 1, 2 and 3, and `product(P, Q, R)`
applies Q first and then P. Each coset is named after its least member in
the standard order, and `lagrange/3` counts with `aggregate_all`:

```prolog
smaller_left_member(P) :- left_member(P, Member), Member @< P.
left_coset(P, Member) :- left_member(P, Member), \+ smaller_left_member(P).
lagrange(Order, SubgroupOrder, Index) :-
  aggregate_all(count, element(P, Images), Order),
  aggregate_all(count, subgroup(P), SubgroupOrder),
  aggregate_all(count, representative(P), Index),
  Order =:= SubgroupOrder * Index.
```

`normality_counterexample/2` looks for a member of a left coset that is not
in the right coset of the same permutation.

## What eyemind concludes

```text
% Answer 1
left_coset(e, e).
left_coset(e, t12).
left_coset(c123, c123).
left_coset(c123, t13).
left_coset(c132, c132).
left_coset(c132, t23).

% Answer 2
lagrange(6, 2, 3).
```

There are three left cosets of two members each. Four counterexamples show
that H is not normal; `normality_counterexample(c123, t13)` is one. The goal
checks confirm the 36 products, the 6 inverse pairs, that the cosets cover
the group without overlap, and that the identity, associativity and
closure of H have no counterexample on this table.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, [6, 2, 3])
```

## What the proof establishes

The saved proof is **checked**: the counts rest on the complete listings of
the elements, the subgroup and the representatives, and each negation on
the complete answers to its call.

## Try it

```sh
node bin/eyemind.js examples/lagrange-cosets-pl.pl
node bin/eyemind.js --proof examples/lagrange-cosets-pl.pl
node bin/eyemind.js --check-proof examples/proof/lagrange-cosets-pl.jsonld examples/lagrange-cosets-pl.pl
```
