# Collatz sequences

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/collatz.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/collatz.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/collatz.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/collatz.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=collatz)

## The question

Halve an even number, replace an odd number by three times it plus one,
and stop at 1. What is the whole sequence for each starting value from 1 to
20, and does each of them reach 1?

## Intuitive answer

All twenty reach 1. Follow one: 3 becomes 10, then 5, 16, 8, 4, 2 and 1. Sometimes a number shoots up before it comes
down, and 18 and 19 need the longest, 21 numbers each. Once a path meets a number seen before, the rest is known.
Whether *every* number reaches 1 nobody knows, and these twenty do not tell.

## Historical background

Jeffrey Lagarias's overview says the problem "circulated by word of mouth
for many years" and is generally attributed to Lothar Collatz, who
formulated questions on iterating arithmetic functions in his notebooks in
the 1930s; it also goes under the names Syracuse problem, Hasse's
algorithm, Kakutani's problem and Ulam's problem. Large computations have
tested the conjecture since the 1960s, but no proof covers every starting
value. The example checks twenty of them, and its proof establishes only
those.
[Jeffrey Lagarias, The 3x+1 Problem: An Overview](https://arxiv.org/abs/2111.02635)

## What we tell eyemind

`trajectory(N, Values)` is a logical relation with no RDF data. The
sequence of 1 is `[1]`. Two backward rules build longer sequences as
lists, with a `tail` for the rest: the parity test `eq(0, mod(N, 2))` or
`eq(1, mod(N, 2))` chooses which applies. The relation is `Tabled`, so a
sequence that runs into one already found, as 9 runs into 7, reuses its
answer. The query has two goals, a range of starting values and the
sequence, and reports their conjunction, as a Logic Script query of two
goals does.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/collatz)

## What eyemind concludes

All twenty sequences reach 1 and match the Logic Script example. 18 and 19
take the longest, 21 values each.

```js
and(in_range(1, 20, 1), trajectory(1, [1]))
and(in_range(1, 20, 18), trajectory(18, [18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1]))
and(in_range(1, 20, 19), trajectory(19, [19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1]))
```

## What the proof establishes

The proof gives the call table of `trajectory` for every value the
sequences pass through, and the checker expands each call one level against
the program, down to the fact for 1. It reports `verdict('checked')` for
these twenty starting values; it says nothing about others.

## Try it

```sh
node bin/eyemind.js examples/collatz.jsonld
node bin/eyemind.js --proof examples/collatz.jsonld
node bin/eyemind.js --check-proof examples/proof/collatz.jsonld examples/collatz.jsonld
```
