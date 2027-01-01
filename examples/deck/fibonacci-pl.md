# Fibonacci numbers in Prolog

*A tabled predicate answers each call once, so the recursion is linear in the index.*

[fibonacci-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/fibonacci-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fibonacci-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fibonacci-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fibonacci-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fibonacci-pl)

## The question

The Fibonacci numbers start with 0 and 1, and each next one is the sum of the
two before it. What are F(10), F(100) and F(300), exactly, and does Cassini's
identity, F(n+1) F(n-1) − F(n)² = (−1)ⁿ, hold at n = 300?

## Intuitive answer

F(10) is 55, F(100) has 21 digits and F(300) has 63, and eyemind writes every one of them. The identity holds too.
Each number is the sum of the two before it. Done carelessly, you calculate the same numbers over and over. eyemind
writes each one down the first time and looks it up afterwards, so 300 steps are enough.

## Historical background

Leonardo of Pisa included the rabbit population problem in *Liber Abaci*,
first written in 1202 and revised in 1228. Giovanni Domenico Cassini noted the
identity named after him in 1680. Here the recurrence runs as written, and the
identity checks 63-digit numbers exactly.
[Leonardo of Pisa, Liber Abaci](https://geometor.github.io/fibonacci/liber_abbaci/) · [Cassini's identity](https://en.wikipedia.org/wiki/Cassini_and_Catalan_identities)

## What we tell eyemind

`:- table fibonacci/2.` makes the predicate demand-driven: its rule needs
the index its call supplies, `N > 1`, and its calls F(N−1) and F(N−2)
demand smaller indexes. Because the rule is recursive, eyemind answers each
demanded call once, through demand facts, as a table would, rather than
searching the two calls again and again:

```prolog
fibonacci(N, F) :-
    N > 1,
    A is N - 1,
    fibonacci(A, X),
    B is N - 2,
    fibonacci(B, Y),
    F is X + Y.
```

`cassini(N)` calls three neighbouring numbers and compares with `=:=`;
integers are exact and unbounded, so `(-1) ^ N` and the products are too.

## What eyemind concludes

```text
% Answer 1
fibonacci(10, 55).

% Answer 2
fibonacci(100, 354224848179261915075).

% Answer 3
fibonacci(300, 222232244629420445529739893461909967206666939096499764990979600).

% Goal check 4
check_result(4, true).
```

```js
struct('$pl:answer', 2, [354224848179261915075])
struct('$pl:check', 4)
```

## What the proof establishes

The saved proof is **checked**. Each Fibonacci fact it lists replays the
firing that derived it, from the demand for its index and the two facts before
it, so the check follows the chain of facts the run derived.

## Try it

```sh
node bin/eyemind.js examples/fibonacci-pl.pl
node bin/eyemind.js --program examples/fibonacci-pl.pl > /tmp/fibonacci-pl.js
node bin/eyemind.js --check-proof examples/proof/fibonacci-pl.jsonld examples/fibonacci-pl.pl
```
