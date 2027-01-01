# Integer partitions

*A tabled recurrence counts unordered sums without listing them: p(12) = 77 and p(15) = 176.*

[integer-partitions-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/integer-partitions-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/integer-partitions-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/integer-partitions-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/integer-partitions-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=integer-partitions-pl)

## The question

A partition of N writes it as an unordered sum of positive integers: the
partitions of 4 are 4, 3+1, 2+2, 2+1+1 and 1+1+1+1. How many partitions do
12 and 15 have, how many partitions of 16 use parts of at most 5, and what
do the counts for 1 through 8 add up to?

## Intuitive answer

For 12 there are 77 and for 15 there are 176. With parts of at most 5, 16 can be split in 101 ways, and the first
eight counts add up to 66. Think of stacks of coins. Either you use the largest coin at least once, or you do not use
it at all. Both are smaller questions of the same kind. Each is answered once and remembered.

## Historical background

Leonhard Euler founded the study of partitions with generating functions,
set out in chapter 16 of his *Introductio in analysin infinitorum* (1748).
G. H. Hardy and Srinivasa Ramanujan gave an asymptotic formula for p(n) in
"Asymptotic Formulae in Combinatory Analysis", *Proceedings of the London
Mathematical Society* (1918). This example uses the elementary recurrence on
the largest allowed part instead, and counts exactly.
[Partition function](https://en.wikipedia.org/wiki/Partition_function_(number_theory))

## What we tell eyemind

`partitions(N, K, Count)` counts the partitions of N into parts of at most
K. A partition either uses the largest allowed part K or does not:

```prolog
partitions(N, K, Count) :-
    N > 0, K > 0, K =< N,
    Remainder is N - K,
    partitions(Remainder, K, WithK),
    K1 is K - 1,
    partitions(N, K1, WithoutK),
    Count is WithK + WithoutK.
```

The predicate is tabled, so each pair of N and K is counted once and the
recursion is driven by the calls that need it. The cumulative answer sums
`partition_count` over a range with `aggregate_all(sum(C), ...)`.

## What eyemind concludes

```text
partition_answer(p_12, 77).
partition_answer(p_16_using_parts_at_most_5, 101).
partition_answer(p_15, 176).
partition_answer(cumulative_p_1_to_8, 66).
```

The goal checks confirm p(0) = 1, p(4) = 5, one partition of 4 into ones,
and none of 3 without parts.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['p_12', 77])
```

## What the proof establishes

The saved proof is **checked**: each count rests on the recorded answers of
the smaller calls it demanded, and the sum of 66 on the complete listing of
the counts for 1 through 8.

## Try it

```sh
node bin/eyemind.js examples/integer-partitions-pl.pl
node bin/eyemind.js --proof examples/integer-partitions-pl.pl
node bin/eyemind.js --check-proof examples/proof/integer-partitions-pl.jsonld examples/integer-partitions-pl.pl
```
