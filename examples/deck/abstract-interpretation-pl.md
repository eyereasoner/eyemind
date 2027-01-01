# Finding possible division by zero

*A sign analysis grows to a fixpoint and warns where a divisor can be zero.*

[abstract-interpretation-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/abstract-interpretation-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/abstract-interpretation-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/abstract-interpretation-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/abstract-interpretation-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=abstract-interpretation-pl)

## The question

Two small programs divide by a value read from input. The countdown program
subtracts one in a loop while its value is positive, then divides; the guarded
program divides only when its value is positive. Tracking only whether the
value is negative, zero or positive, can either program divide by zero?

## Intuitive answer

The countdown program can, and the guarded one cannot. You need not know the exact number. It is enough to know its
sign. Take one from a positive number, and the result is positive or zero. The loop stops at zero, and then it
divides. The guarded program lets only positive numbers through, so zero never gets there.

## Historical background

Patrick Cousot and Radhia Cousot introduced abstract interpretation in
"Abstract interpretation: a unified lattice model for static analysis of
programs by construction or approximation of fixpoints" at POPL 1977: a
program is run over abstract values, such as signs, and the analysis is the
fixpoint of that run. Here the fixpoint is the least set of signs at each
program point that the recursive rule for `abs_state/3` reaches.
[Abstract interpretation](https://en.wikipedia.org/wiki/Abstract_interpretation)

## What we tell eyemind

Each program is a set of transitions between points, with a guard and an
operation. A sign reaches a point from the entry, or along a transition
whose guard accepts it, changed by the operation:

```prolog
abs_state(Program, Point, Sign) :- entry(Program, Point), input_sign(Sign).
abs_state(Program, To, Result) :-
  abs_state(Program, From, Sign), transition(Program, From, To, Guard, Operation),
  accepts(Guard, Sign), transfer(Operation, Sign, Result).
```

Decrementing a positive value can give zero or a positive value, so the
loop carries zero to the countdown's division. `nonzero_divisor/2` uses
`\+ zero_possible(Program, Point)` once the signs are complete.

## What eyemind concludes

```text
abs_state(countdown, loop_head, pos).
abs_state(countdown, loop_head, zero).
abs_state(countdown, divide, zero).
abs_state(guarded, divide, pos).

% Answer 2
abs_warning(countdown, possible_division_by_zero(divide)).

% Answer 3
nonzero_divisor(guarded, divide).
```

The countdown program may divide by zero; the guarded program's divisor can
only be positive. The ten goal checks all report `true`.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 3, ['guarded', 'divide'])
```

## What the proof establishes

The saved proof is **checked**: each sign at each point replays the
transition that derived it, and the negation for the guarded division rests
on the complete listing of the signs that reach it.

## Try it

```sh
node bin/eyemind.js examples/abstract-interpretation-pl.pl
node bin/eyemind.js --proof examples/abstract-interpretation-pl.pl
node bin/eyemind.js --check-proof examples/proof/abstract-interpretation-pl.jsonld examples/abstract-interpretation-pl.pl
```
