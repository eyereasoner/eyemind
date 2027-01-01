# Fibonacci numbers in Notation3

*Exact numbers of any size, with one step per number.*

[fibonacci-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/fibonacci-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fibonacci-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fibonacci-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fibonacci-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fibonacci-n3)

---

## The question

What are the Fibonacci numbers at positions 0, 1, 10, 100 and 283?

---

## Intuitive answer

They are 0, 1, 55, a number of 21 digits and one of 59. Each Fibonacci number is the sum of the two before it. So to
know number 283, go down to 0 and 1 and add your way back up. Nothing is rounded, so every digit is right.

---

## Historical background

Leonardo of Pisa included the rabbit population problem in *Liber Abaci*,
first written in 1202 and revised in 1228. The numbers in it grow fast: the
last one asked for here has 59 digits.
[Leonardo of Pisa, Liber Abaci](https://geometor.github.io/fibonacci/liber_abbaci/)

---

## What the N3 says

`fibonacci-n3.n3`:

```n3
# The Fibonacci numbers start with 0 and 1, and every next one is the sum of
# the two before it. The rule counts down while it carries the last two
# numbers along, so it takes one step per number. Integers are exact, of any
# size.

@prefix list: <http://www.w3.org/2000/10/swap/list#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix math: <http://www.w3.org/2000/10/swap/math#> .
@prefix : <http://example.org/fibonacci#> .

{ ?n :fibonacci ?value } <= { (?n 0 1) :count ?value } .

{ (0 ?a ?b) :count ?a } <= true .
{ (?n ?a ?b) :count ?value } <= {
  ?n math:greaterThan 0 .
  (?n 1) math:difference ?m .
  (?a ?b) math:sum ?c .
  (?m ?b ?c) :count ?value .
} .

{ ?n list:in (0 1 10 100 283) . ?n :fibonacci ?value } log:query { ?n :fibonacci ?value } .
```

---

## What eyemind concludes

```n3
@prefix : <http://example.org/fibonacci#> .

0 :fibonacci 0 .
1 :fibonacci 1 .
10 :fibonacci 55 .
100 :fibonacci 354224848179261915075 .
283 :fibonacci 62232491515607091882574410635924603070626544377175485625797 .
```

`list:in` gives the five positions one by one, and the rule counts down from
each of them. The large numbers are integers with every digit, not rounded.

The check report records the claims as terms:

```js
result(0, iri('http://example.org/fibonacci#fibonacci'), 0)
result(1, iri('http://example.org/fibonacci#fibonacci'), 1)
result(10, iri('http://example.org/fibonacci#fibonacci'), 55)
result(100, iri('http://example.org/fibonacci#fibonacci'), 354224848179261915075)
result(283, iri('http://example.org/fibonacci#fibonacci'), 62232491515607091882574410635924603070626544377175485625797)
```

---

## What the proof establishes

Each step of the count is one question in the proof, with its answer. The
checker does every addition and subtraction again, down to the fact that ends
the count at 0.

The saved report ends with `verdict('checked')`. The checker reads the program
and the proof, and never calls the reasoning engine.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/fibonacci-n3.n3
node bin/eyemind.js --proof examples/fibonacci-n3.n3
node bin/eyemind.js --check-proof examples/proof/fibonacci-n3.jsonld examples/fibonacci-n3.n3
```
