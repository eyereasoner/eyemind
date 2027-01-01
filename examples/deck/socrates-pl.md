# Socrates in Prolog

*Class membership follows the subclass hierarchy, in the Prolog subset compiled to LS.*

[socrates-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pl)

## The question

Socrates is a human, and the class of humans is a subclass of the mortals.
To which classes does Socrates belong, and is he mortal? The Logic Script,
Notation3 and SPARQL RL versions ask the same question with the same
structure: one general rule follows the class hierarchy.

## Intuitive answer

He is a human and a mortal, so yes, he is mortal. Think of a box in a bigger box: what is in the small one is also in
the big one. Socrates is in the box of humans, and that box is in the box of mortals. One rule says this for anything
and for any two boxes.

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
subset with set semantics. The facts `type(socrates, human).` and
`subclass_of(human, mortal).` state the premises. The rule
`type(S, B) :- type(S, A), subclass_of(A, B).` binds its head from its body,
so it runs forward and derives `type(socrates, mortal)`. The query
`?- type(X, Y).` asks for every membership, and the goal check
`?- check(type(socrates, mortal)).` asks whether Socrates is mortal.

## What eyemind concludes

The default output is a Prolog document, one group for each query and goal
check:

```text
% Answer 1
type(socrates, mortal).
type(socrates, human).

% Goal check 2
check_result(2, true).
```

The check report holds the same answers as terms of the compiled LS program:

```js
struct('$pl:answer', 1, ['socrates', 'mortal'])
struct('$pl:answer', 1, ['socrates', 'human'])
struct('$pl:check', 2)
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program, in which the
rule is the forward rule
`implies([type(S, A), subclass_of(A, B)], type(S, B))`, as in the Logic
Script version, and the query a backward rule for `'$pl:answer'(1, [X, Y])`. That the compilation
reads the Prolog as intended is a matter of the compiler and its tests; the
proof establishes the answers under the rule and facts.

## Try it

```sh
node bin/eyemind.js examples/socrates-pl.pl
node bin/eyemind.js --program examples/socrates-pl.pl > /tmp/socrates-pl.js
node bin/eyemind.js --proof examples/socrates-pl.pl
node bin/eyemind.js --check-proof examples/proof/socrates-pl.jsonld examples/socrates-pl.pl
```
