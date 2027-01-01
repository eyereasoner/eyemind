# Information growth in a Kripke model

*Boolean rules over every later world decide which formulas a constructive model forces.*

[intuitionistic-logic-kripke-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/intuitionistic-logic-kripke-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/intuitionistic-logic-kripke-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/intuitionistic-logic-kripke-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/intuitionistic-logic-kripke-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=intuitionistic-logic-kripke-pl)

## The question

Information grows from a world root through left and right to both. The
proposition p becomes known on the left and q on the right, and what is known
stays known. Which of these hold at root: p implies p or q, the double
negation of p or q, p or q itself, and excluded middle, p or not p?

## Intuitive answer

The first two hold, and the last two do not. Here "true" means "we know it now". At the root we do not know yet
whether the road goes left or right, so we cannot say that p or q holds. But we do know that it can never be ruled
out. That is a weaker claim, and it does hold.

## Historical background

Saul Kripke gave intuitionistic logic a semantics of growing information in
"Semantical Analysis of Intuitionistic Logic I" (1965): a formula is forced at
a world, an implication holds when every later world that forces its premise
forces its conclusion, and negation is implication to absurdity. In this
model excluded middle fails at root, since neither p nor its negation is
forced there, while the double negation of p or q is forced.
[Kripke semantics](https://en.wikipedia.org/wiki/Kripke_semantics)

## What we tell eyemind

`leq/2` is the order of worlds and `known/2` lets knowledge persist
upward. `evaluate/3` gives every formula the value true or false at a world,
so a formula that is not forced is decided by a value rather than by a
recursive negation. An implication is folded over the list of later worlds:

```prolog
evaluate(W, implies(A, B), Value) :-
    future_worlds(W, Worlds), implications(Worlds, A, B, Value).
evaluate(W, neg(F), Value) :- evaluate(W, implies(F, bottom), Value).
```

`future_worlds/2` collects the later worlds with `aggregate_all(list(...))`.

## What eyemind concludes

```text
intuitionistic_result(monotone_p_reaches_both, both, atom(p), true).
intuitionistic_result(root_does_not_decide_branch, root, or(atom(p), atom(q)), false).
```

Excluded middle, `or(atom(p), neg(atom(p)))`, is false at root, while p
implies p or q and the double negation of p or q are true there. The goal
checks count three forced and two unforced formulas.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['monotone_p_reaches_both', 'both', atom('p'), 'true'])
```

## What the proof establishes

The saved proof is **checked**: each value replays the evaluation that
derived it, the atoms not known rest on the complete listing of what each
world knows, and each implication rests on the complete list of later worlds.

## Try it

```sh
node bin/eyemind.js examples/intuitionistic-logic-kripke-pl.pl
node bin/eyemind.js --proof examples/intuitionistic-logic-kripke-pl.pl
node bin/eyemind.js --check-proof examples/proof/intuitionistic-logic-kripke-pl.jsonld examples/intuitionistic-logic-kripke-pl.pl
```
