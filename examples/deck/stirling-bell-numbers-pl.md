# Stirling and Bell numbers

*Tabled recurrences count the ways to divide a set into groups, with exact integers: B(12) = 4213597.*

[stirling-bell-numbers-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/stirling-bell-numbers-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/stirling-bell-numbers-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/stirling-bell-numbers-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/stirling-bell-numbers-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=stirling-bell-numbers-pl)

## The question

The Stirling number of the second kind S(N, K) counts the ways to divide N
distinct items into K nonempty, unordered groups; the Bell number B(N)
counts the ways with any number of groups. What are S(10, 4), S(12, 5),
B(10) and B(12)?

## Intuitive answer

They are 34105, 1379400, 115975 and 4213597. Think of guests at tables. One more guest arrives: seat this guest at a
table that is there already, or open a new one. So each number grows out of smaller ones. With ten guests you can
still do the sums by hand, but you could no longer draw all the seatings.

## Historical background

James Stirling introduced the numbers named after him in *Methodus
Differentialis* (1730). E. T. Bell studied the numbers now named after him
in "Exponential Numbers", *The American Mathematical Monthly* 41 (1934).
Here S(N, K) comes from the inclusion–exclusion formula and B(N) from the
binomial recurrence, and a goal check ties the two together: the Stirling
numbers S(6, K) add up to B(6).
[Stirling numbers of the second kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind) · [Bell number](https://en.wikipedia.org/wiki/Bell_number)

## What we tell eyemind

`stirling2/3` sums signed terms over a range with `aggregate_all`, then
confirms with `mod` that the sum divides exactly by K! before dividing
with `div`:

```prolog
stirling2(N, K, Count) :-
    N > 0, K > 0,
    aggregate_all(sum(Term), (in_range(0, K, I), signed_term(N, K, I, Term)), Sum),
    factorial(K, F), Sum mod F =:= 0, Count is Sum div F.
```

`bell/2` adds C(N−1, K) B(K) for K from 0 to N−1 with an explicit
recursion. All predicates are tabled, so binomials and smaller Bell numbers
are computed once.

## What eyemind concludes

```text
stirling_bell_answer(stirling_10_4, 34105).
stirling_bell_answer(stirling_12_5, 1379400).
stirling_bell_answer(bell_10, 115975).
stirling_bell_answer(bell_12, 4213597).
```

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['bell_10', 115975])
```

## What the proof establishes

The saved proof is **checked**: each sum rests on the complete listing of
its signed terms, each Bell number on the recorded answers of the smaller
calls it demanded, and the integer arithmetic is recomputed exactly.

## Try it

```sh
node bin/eyemind.js examples/stirling-bell-numbers-pl.pl
node bin/eyemind.js --proof examples/stirling-bell-numbers-pl.pl
node bin/eyemind.js --check-proof examples/proof/stirling-bell-numbers-pl.jsonld examples/stirling-bell-numbers-pl.pl
```
