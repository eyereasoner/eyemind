# Goldbach

*A famous unsolved question, tested on numbers up to 33 million.*

[goldbach.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/goldbach.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/goldbach.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/goldbach.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/goldbach.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=goldbach)

---

## The question

A **prime** is a whole number greater than 1 that only 1 and itself divide:
2, 3, 5, 7, 11, …

Goldbach's conjecture says that **every even number greater than 2 is
the sum of two primes**, as in 8 = 3 + 5 and 16 = 3 + 13. It remains open.

This example tests it on every power of two from 4 = 2² to 2²⁵ = 33,554,432.

**Does each of these 24 numbers split into two primes, and what is the split
whose smaller prime is as small as possible?**

---

## Intuitive answer

Yes, all 24 of them. Try the smallest prime, see whether what is left is prime too, and otherwise take the next one.
Often 3 works at once. For 33,554,432 you have to go on to 61. This shows it for these 24 numbers, and not for all
even numbers. Nobody has proved that yet.

---

## Historical background

In their 1742 correspondence, Goldbach and Euler discussed expressing integers
as sums of primes. Euler gave the even-number formulation used here. The
correspondence sometimes counted 1 as prime, and the modern statement uses
the convention that primes start at 2.
[Euler–Goldbach correspondence, Euler Archive](https://scholarlycommons.pacific.edu/euler-works/788/)

---

## What we tell eyemind: finding a split

A Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. The first ones find a
split:

```json
{ "@type": "Fact", "then": { "call": "split", "args": [4, { "list": [2, 2] }] } },
{
  "@type": "BackwardRule",
  "and": [
    { "call": "eq", "args": [0, { "call": "mod", "args": [{ "@id": "var:N" }, 2] }] },
    { "call": "gt", "args": [{ "@id": "var:N" }, 4] },
    { "call": "split_from", "args": [{ "@id": "var:N" }, { "@id": "var:Pair" }, 3] }
  ],
  "then": { "call": "split", "args": [{ "@id": "var:N" }, { "@id": "var:Pair" }] }
},
{
  "@type": "BackwardRule",
  "comment": "Try P = 3, 5, 7, 11, ... in turn, each the next prime, until N - P is prime.",
  "and": [
    {
      "call": "is",
      "args": [
        { "@id": "var:Q" },
        { "call": "sub", "args": [{ "@id": "var:N" }, { "@id": "var:P" }] }
      ]
    },
    { "call": "is_prime", "args": [{ "@id": "var:Q" }] }
  ],
  "then": {
    "call": "split_from",
    "args": [
      { "@id": "var:N" },
      { "list": [{ "@id": "var:P" }, { "@id": "var:Q" }] },
      { "@id": "var:P" }
    ]
  }
},
{
  "@type": "BackwardRule",
  "and": [
    { "call": "lt", "args": [{ "@id": "var:P" }, { "@id": "var:N" }] },
    {
      "call": "is",
      "args": [
        { "@id": "var:Q" },
        { "call": "sub", "args": [{ "@id": "var:N" }, { "@id": "var:P" }] }
      ]
    },
    { "call": "not", "args": [{ "call": "is_prime", "args": [{ "@id": "var:Q" }] }] },
    { "call": "next_prime", "args": [{ "@id": "var:P" }, { "@id": "var:Next" }] },
    {
      "call": "split_from",
      "args": [{ "@id": "var:N" }, { "@id": "var:Pair" }, { "@id": "var:Next" }]
    }
  ],
  "then": {
    "call": "split_from",
    "args": [{ "@id": "var:N" }, { "@id": "var:Pair" }, { "@id": "var:P" }]
  }
},
…
```

These are clauses 1 to 4; clauses 5 and 6 find the next prime. A `Fact`
states its `then` as true. A `call` names a relation or a calculation, and
its `args` are its arguments; terms such as `{ "@id": "var:N" }` are
**variables**, blanks to be filled, the same value wherever a statement
repeats them. A `BackwardRule` is used when eyemind needs its `then`: it
tries to show all the goals of its `and`, in order. `eq`, `gt`, `lt`, `is`,
`mod`, `sub` and `add` are eyemind's built-in arithmetic: equal, greater
than, less than, compute, remainder, minus, plus. An `is` goal computes its
second argument and gives the result to its first, so the first goal of
rule 3 sets `Q` to N − P.

In words: 4 is 2 + 2 (fact 1). For a larger even N, start with the prime
P = 3. If N − P is prime, that is the split (rule 3). If not, move on to the
next prime and try again (rule 4). The next prime after P is found by
stepping 2 at a time until `is_prime` holds (rules 5 and 6). Each recursive
continuation explicitly requires the current candidate to fail. The search
therefore stops at its first success, making the smaller prime the least possible.

---

## What we tell eyemind: testing for primes

```json
{ "@type": "Fact", "then": { "call": "is_prime", "args": [2] } },
{ "@type": "Fact", "then": { "call": "is_prime", "args": [3] } },
{
  "@type": "BackwardRule",
  "and": [
    { "call": "gt", "args": [{ "@id": "var:P" }, 3] },
    { "call": "eq", "args": [1, { "call": "mod", "args": [{ "@id": "var:P" }, 2] }] },
    { "call": "not", "args": [{ "call": "has_factor", "args": [{ "@id": "var:P" }, 3] }] }
  ],
  "then": { "call": "is_prime", "args": [{ "@id": "var:P" }] }
},
{
  "@type": "BackwardRule",
  "comment": "has_factor(N, L): N is divisible by L or by a later odd number, trying divisors only until their square reaches N, and stopping at the first factor.",
  "and": [
    {
      "call": "eq",
      "args": [0, { "call": "mod", "args": [{ "@id": "var:N" }, { "@id": "var:L" }] }]
    }
  ],
  "then": { "call": "has_factor", "args": [{ "@id": "var:N" }, { "@id": "var:L" }] }
},
…
```

Clauses 7 to 11. This is **trial division**: an odd number above 3 is prime
if none of 3, 5, 7, … (up to its square root) divides it. Clause 11, the
recursive branch, requires a nonzero remainder (`ne`) and moves on to
`L + 2` while `L × L` is below N, so it stops at the first divisor.
The `not` goal of clause 9, around `has_factor(P, 3)`, succeeds when the
search for a factor finds nothing. This is **negation as failure**: "cannot
be found" counts as "false".

Finally (clauses 12 to 14), `in_range` produces the exponents 2 to 25, and a
**forward rule**, a `Rule` that adds its `then` whenever its `and` holds,
concludes `goldbach(N, Pair)` for each N = 2 to the power I (`pow`):

```json
{
  "@type": "Rule",
  "and": [
    { "call": "in_range", "args": [2, 25, { "@id": "var:I" }] },
    {
      "call": "is",
      "args": [{ "@id": "var:N" }, { "call": "pow", "args": [2, { "@id": "var:I" }] }]
    },
    { "call": "split", "args": [{ "@id": "var:N" }, { "@id": "var:Pair" }] }
  ],
  "then": { "call": "goldbach", "args": [{ "@id": "var:N" }, { "@id": "var:Pair" }] }
}
```

All numbers are exact whole numbers, however large.

---

## What eyemind concludes

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each derived
fact, whose `ls:term` is the fact written as a term:

```js
goldbach(4, [2, 2])
goldbach(8, [3, 5])
goldbach(16, [3, 13])
goldbach(128, [19, 109])
goldbach(8388608, [37, 8388571])
goldbach(33554432, [61, 33554371])
// … 24 lines in all, one per power of two
```

Every power of two in the range splits into two primes, as Goldbach
predicted. The smallest usable prime is often 3, but not always: for
33,554,432 every odd prime below 61 fails, because 33,554,432 minus it has a
factor. Testing cases illustrates the conjecture; it does not prove it.

---

## What the proof establishes

The proof records one step per derived split: the firing of the rule that
found it. Its certificate lists the 24 derived `goldbach` facts and holds
11,432 call tables, one per call the search made, each with every answer:
the primality tests and the negations that rule out smaller primes among
them. The checker answers each question by expanding its call one level
against the source clauses, with every inner call answered from its table,
and checks each consulted table the same way; it replays each split's firing,
recomputing the arithmetic. It never calls the reasoning engine to supply
missing evidence.

The explicit stopping conditions keep those tables finite for all 24 inputs.
The verdict is **checked**: the 24 splits follow from the program and are
every answer of its questions. This does not prove Goldbach's conjecture for
other numbers.

---

## Try it

```sh
eyemind examples/goldbach.jsonld
eyemind -c examples/goldbach.jsonld
```

Open the playground to inspect the rules, proof and check report. Raising
the 25 in the `in_range` goal of the last rule asks for more individual
cases; it still does not establish
the conjecture in general.
