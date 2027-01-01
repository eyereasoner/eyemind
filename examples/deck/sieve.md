# The sieve of Eratosthenes

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/sieve.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sieve.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sieve.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sieve.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=sieve)

## The question

Write down the numbers from 2 to 100. Keep the first, strike out its
multiples, keep the next number still standing, strike out its multiples,
and repeat. Which numbers up to 100 are prime?

## Intuitive answer

There are 25 of them, from 2 to 97. Strike out every multiple of 2, then of 3, and so on. A number that is still
standing when its turn comes is no multiple of anything smaller, and that is just what a prime is.

## Historical background

Nicomachus of Gerasa's Introduction to Arithmetic, from about AD 100, Book
I, Chapter 13, gives the earliest surviving account of the method and says
that Eratosthenes named it a sieve: the odd numbers are set out in order and
the multiples of each one left standing are struck out. The example performs
the same striking out on a list, number by number.
[Nicomachus, Introduction to Arithmetic, Book I, Chapter 13](https://geometor.github.io/nicomachus/introductio_arithmetica/book_01/ch_13/)

## What we tell eyemind

There is no RDF data: the program works on logical lists, as the Logic
Script example does. A `list` node with a `tail` writes a list's first
number and the rest, so the heads of the backward rules take a list apart.
`integers` builds the numbers from 2 to 100, `sift` keeps the first number
and sifts what `remove` leaves of the rest, and `remove` drops a number
when `mod` gives 0 and keeps it otherwise; exactly one of the two guards
holds. The query asks for `primes(100, Primes)`.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/sieve)

## What eyemind concludes

The answer is the list of the Logic Script example: the 25 primes up to
97. A logical answer, it is written in JSON-LD as a `ls:Answer` node.

```js
primes(100, [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97])
```

## What the proof establishes

The proof holds one call table per call of the search, 564 in all: the
list from 2 to 100 built number by number, and every crossing out. Each
table has exactly one answer, since a list sifts only one way. The checker
recomputes every comparison and remainder and reports `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/sieve.jsonld
node bin/eyemind.js --proof examples/sieve.jsonld
node bin/eyemind.js --check-proof examples/proof/sieve.jsonld examples/sieve.jsonld
```
