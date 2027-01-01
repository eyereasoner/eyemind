# Euler's totient and its sum

*Euclid's algorithm and count and sum aggregates give totients and the summatory totient with exact integers.*

[totient-summatory-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/totient-summatory-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/totient-summatory-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/totient-summatory-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/totient-summatory-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=totient-summatory-pl)

## The question

Euler's totient phi(N) counts the integers from 1 through N that share no
common factor with N. What are phi(36), phi(97) and phi(84), and what is
phi(1) + phi(2) + ... + phi(30)?

## Intuitive answer

They are 12, 96 and 24, and the sum is 278. Two numbers share nothing when they can be divided by the same number only
if that is 1. Go through the numbers below 36 and cross out every multiple of 2 and of 3. Twelve are left. For a prime
such as 97 there is nothing to cross out but the number itself.

## Historical background

Euclid gave the remainder algorithm for the greatest common divisor in
Book VII of the *Elements*, around 300 BC. Leonhard Euler introduced the
totient in "Theoremata arithmetica nova methodo demonstrata" (1763), and
Carl Friedrich Gauss wrote it φ(n) in the *Disquisitiones Arithmeticae*
(1801). Here Euclid's algorithm decides each coprimality, and the totient is
the count of the integers that pass it.
[Euclidean algorithm](https://en.wikipedia.org/wiki/Euclidean_algorithm) · [Euler's totient function](https://en.wikipedia.org/wiki/Euler%27s_totient_function)

## What we tell eyemind

`gcd/3` follows Euclid's remainders, `coprime_upto/2` tries each integer of
the range, and the totient counts them:

```prolog
coprime_upto(N, K) :-
  in_range(1, N, K),
  gcd(N, K, 1).

totient(N, Count) :-
  (N > 0),
  aggregate_all(count, coprime_upto(N, _k), Count).
```

`summatory_totient/2` sums the totients of 1 through its limit with
`aggregate_all(sum(Phi), ...)`.

## What eyemind concludes

```text
% Answer 1
totient_answer(phi_36, 12).
totient_answer(phi_97, 96).
totient_answer(coprime_count_84, 24).
totient_answer(summatory_phi_30, 278).
```

The prime 97 is coprime to every smaller positive integer, so phi(97) = 96.
The goal checks confirm these values, phi(1) = 1 and gcd(84, 30) = 6.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['phi_36', 12])
```

## What the proof establishes

The saved proof is **checked**: each count rests on the complete listing of
the coprime integers up to N, each found by Euclid's chain of remainders,
and the sum on the complete listing of the totients up to 30.

## Try it

```sh
node bin/eyemind.js examples/totient-summatory-pl.pl
node bin/eyemind.js --proof examples/totient-summatory-pl.pl
node bin/eyemind.js --check-proof examples/proof/totient-summatory-pl.jsonld examples/totient-summatory-pl.pl
```
