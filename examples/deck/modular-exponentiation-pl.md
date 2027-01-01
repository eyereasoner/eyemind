# Modular exponentiation by repeated squaring

*A tabled recursion halves the exponent at each step and finds that the composite 561 passes Fermat's test.*

[modular-exponentiation-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/modular-exponentiation-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/modular-exponentiation-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/modular-exponentiation-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/modular-exponentiation-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=modular-exponentiation-pl)

## The question

What are 7^560 mod 561, 2^1000 mod 1009 and
12345678901234567890^12345 mod 1000000007? And since 561 = 3 × 11 × 17,
what does the first say about Fermat's test for primes?

## Intuitive answer

They are 1, 942 and 418431219, and the first shows that 561 can pass for a prime. Multiplying hundreds of times is not
needed. Square, square again, and each step doubles the power. All you keep is the remainder, so the numbers stay
small. A prime always gives 1 in Fermat's test. But 561 = 3 × 11 × 17 gives 1 too, like somebody with a forged
passport.

## Historical background

Pierre de Fermat stated in a letter to Frénicle de Bessy in 1640 that
a^(p−1) − 1 is divisible by a prime p when p does not divide a. The converse
fails: Robert Carmichael published 561 as a composite number with
a^560 ≡ 1 (mod 561) for every a coprime to it, in "Note on a new number
theory function" (*Bulletin of the American Mathematical Society*, 1910).
The first query shows the property for base 7.
[Fermat's little theorem](https://en.wikipedia.org/wiki/Fermat%27s_little_theorem) · [Carmichael number](https://en.wikipedia.org/wiki/Carmichael_number)

## What we tell eyemind

`pow_mod/4` halves the exponent and squares the power of the half, reducing
modulo the divisor at each step; an odd exponent multiplies by the base once
more:

```prolog
pow_mod(Base, Exponent, Modulus, Result) :-
  Exponent > 0, Modulus > 0, Exponent mod 2 =:= 1,
  Half is Exponent//2,
  pow_mod(Base, Half, Modulus, Value),
  Result is (Base*Value*Value) mod Modulus.
```

Integers are exact, so the 20-digit base needs no special care.

## What eyemind concludes

```text
% Answer 1
pow_mod(7, 560, 561, 1).

% Answer 2
pow_mod(2, 1000, 1009, 942).

% Answer 3
pow_mod(12345678901234567890, 12345, 1000000007, 418431219).
```

The goal checks confirm the first two, that any power is 0 modulo 1, that
(−2)^5 mod 7 is 3, and that a negative exponent has no answer.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [1])
```

## What the proof establishes

The saved proof is **checked**: each result replays the chain of firings
from the exponent down to 0, about one for each bit of the exponent.

## Try it

```sh
node bin/eyemind.js examples/modular-exponentiation-pl.pl
node bin/eyemind.js --proof examples/modular-exponentiation-pl.pl
node bin/eyemind.js --check-proof examples/proof/modular-exponentiation-pl.jsonld examples/modular-exponentiation-pl.pl
```
