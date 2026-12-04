# Socrates in Prolog

*A fact, a rule, a query and a goal check in the Prolog subset, compiled to LS.*

[socrates-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-pl.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-pl.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pl)

## The question

Socrates is human. Every human is mortal. Who is mortal, and is Socrates?

## Historical background

The familiar Socrates argument illustrates class inclusion in the tradition of
Aristotle's syllogistic. Prolog, created by Alain Colmerauer and Philippe
Roussel in Marseille in 1972, made such premises a program: a fact states the
first, a clause the second, and a query asks for the conclusion. Robert
Kowalski's procedural reading of clauses gave the language its account as
logic that runs.
[Aristotle, Prior Analytics, Book I](https://classics.mit.edu/Aristotle/prior.1.i.html) · [Colmerauer and Roussel, The birth of Prolog](https://doi.org/10.1145/154766.155362) · [Kowalski, Predicate Logic as Programming Language](https://www.doc.ic.ac.uk/~rak/papers/IFIP%2074.pdf)

## What we tell eyemind

The input is [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC), a pure
subset with set semantics. The fact `human(socrates).` states the first
premise. The rule `mortal(Person) :- human(Person).` binds its head from
its body, so it runs forward and derives `mortal(socrates)`. The query
`?- mortal(Who).` asks for every `Who`, and the goal check
`?- check(mortal(socrates)).` asks whether Socrates is mortal.

## What eyemind concludes

The default output is a Prolog document, one group for each query and goal
check:

```text
% Answer 1
mortal(socrates).

% Goal check 2
check_result(2, true).
```

The check report holds the same answers as terms of the compiled LS program:

```js
struct('$pl:answer', 1, ['socrates'])
struct('$pl:check', 2)
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program, in which the
rule is the forward rule `implies(human(Person), mortal(Person))` and the
query a backward rule for `'$pl:answer'(1, [Who])`. That the compilation
reads the Prolog as intended is a matter of the compiler and its tests; the
proof establishes the answers under the rule and fact.

## Try it

```sh
node bin/eyemind.js examples/socrates-pl.pl
node bin/eyemind.js --program examples/socrates-pl.pl > /tmp/socrates-pl.js
node bin/eyemind.js --proof examples/socrates-pl.pl
node bin/eyemind.js --check-proof examples/proof/socrates-pl.js examples/socrates-pl.pl
```
