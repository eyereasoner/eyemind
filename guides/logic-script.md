# Writing Logic Script

*Updated 12 December 2026*

![Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.](../assets/guides/logic-script/01-directions.svg)

<p aria-hidden="true"><em>Quill asks which way a rule runs. Between them, an implies card has an arrow forward, round after round, and an implied_by card an arrow back, when a goal asks. Mind says: the statement says which.</em></p>

Logic Script (LS) is the language every eyemind input becomes: facts, rules
and queries written as JavaScript calls, in files with the `.js` extension.
This guide covers the statements, terms and names of a program, how eyemind
runs it, and what to do when it stops with an error. The
[specification](https://eyereasoner.github.io/eyemind/LS-SPEC) defines the
language. [Try the Socrates example](https://eyereasoner.github.io/eyemind/examples/deck/socrates)

## Statements

| Call | Meaning |
| --- | --- |
| `fact(...Heads)` | Each head holds. |
| `implies(Premise, Conclusion)` | A forward rule: whenever `Premise` holds, conclude `Conclusion`. |
| `implied_by(Conclusion, Premise)` | A backward rule: `Conclusion` holds when `Premise` does, decided when a goal asks. |
| `restricted(Premise, Conclusion)` | A forward rule whose new values are made only where no known ones satisfy `Conclusion`. |
| `query(...Body)` | Publish every instance of `Body` that holds. |
| `contradiction(...Body)` | Stop with exit code 65 when `Body` holds: an integrity constraint. |
| `facts_from(path)`, `facts_from({text})` | State every expression of a document as a fact, without running it. |
| `tabled(Name, Arity)` | Table the calls of a relation: each call's answers are those of the least model, once each, in the standard order, so a recursive call met again waits for its answers rather than recurring. |

**Tabling ends left recursion.** A backward rule that calls itself first,
such as `implied_by(path(X, Y), [path(X, Z), edge(Z, Y)])`, recurs forever on
its own; after `tabled('path', 2)` a call to `path` collects its answers
until no more follow, even on a cyclic graph, and a proof shows each answer's
derivation. A tabled call's answers must be ground. A call with infinitely
many answers, such as one that counts up without a bound, does not end, but a
ground call that depends on one ends as soon as it has its answer.

**An array is a conjunction:** `implies([p(X), q(X)], [r(X), s(X)])`.
Disjunction is `or(A, B)`, negation is `not(G)`, and collection is
`findall(T, G, L)`, or `findall_sorted(T, G, L)` for the same list in the
standard order of terms, alongside `call` and `once`.

**Text is atoms:** `atom_chars`, `atom_concat` and `atom_length` take them
apart, `atom_lower` and `atom_upper` change their case, `regex_match(P, T)`,
`regex_find(P, T, Groups)` and `regex_replace(P, T, R, U)` search them with
ECMAScript regular expressions, `digest('sha256', A, Hex)` hashes them, and
`term_text(T, A)` writes a ground term as its canonical text.

## Terms and names

- **Nothing to declare.** An undeclared name is a variable when it starts
  with a capital or `_` (`X`, `_Rest`) and a predicate otherwise (`parent`).
  `_` is a fresh variable at each use. JavaScript globals such as `Math` and
  `JSON` keep their meaning; `const range = preds('range')` declares a
  predicate whose name would otherwise clash. A misspelled statement such as
  `fcat(p(1))` states nothing, so eyemind stops with an error.
- **Terms are JavaScript values.** An atom is a string, `'socrates'`; a list
  is an array, with `[H, ...T]` for head and tail; a compound term is a call,
  `parent('alice', 'bob')`; `struct('hello world', X)` builds one whose name
  is not an identifier.
- **JavaScript computes the clauses.** Loops, functions and constants work
  as usual; once stated, a clause is a term, and reasoning calls none of your
  code:

```js
for (let level = 1; level <= 10; level++) {
  implied_by(type(X, `n${level}`), type(X, `n${level - 1}`))
}
```

- **Arithmetic is a term, not an operator.** `is(Y, add(X, 1))` computes and
  `gt(X, 1)` compares. `X + 1` or `X > 1` stops the program with a message
  saying what to write instead, and operators on plain numbers are
  JavaScript's own (`2 ** 60 + 1` arrives already rounded). The primitives
  are listed in [LS-SPEC §4](https://eyereasoner.github.io/eyemind/LS-SPEC#4-goals-and-primitives)
  and the arithmetic functions in [LS-SPEC §5](https://eyereasoner.github.io/eyemind/LS-SPEC#5-arithmetic).
- **Numbers are exact.** An integral number is an integer, `2` and `2.0`
  alike, and `float(2)` is a float; write integers beyond 2^53 as a
  `BigInt`, `9007199254740993n`. `1` and `float(1)` do not unify, yet compare
  equal.
- **Something exists.** A variable only a forward rule's conclusion mentions
  becomes a Skolem term of that firing: `implies(person(X), has_parent(X, P))`
  concludes `has_parent('ann', skolem(2, 'P', ['ann']))`.
- **Data is not a program.** eyemind's term documents are plain
  expressions. `facts_from` reads one as facts and never executes it, so it is
  the safe way to take in data you do not trust, and lets one run reason over
  another's proof, as
  [audited-grants](https://github.com/eyereasoner/eyemind/blob/main/examples/audited-grants.js)
  does.

## Exact integers, decimal values and floats

![Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.](../assets/guides/logic-script/07-numbers.svg)

<p aria-hidden="true"><em>Mind beside a board with three sums. Float: 0.1 + 0.2 = 0.30000000000000004. Decimal: 0.1 + 0.2 = 0.3. Integer: 10^20 + 1 = 100000000000000000001. Mind says: no surprises.</em></p>

With binary floats, `add(0.1, 0.2)` gives `0.30000000000000004`.
Logic Script integers are exact, so `add(100000000000000000000n, 1)`
gives `100000000000000000001n`. Logical English and SPARQL decimal
operations give exactly `0.3` for the decimal sum of `0.1` and `0.2`.
Use the QUDT profile for unit normalization.
[LS arithmetic](https://eyereasoner.github.io/eyemind/LS-SPEC#5-arithmetic) ·
[Reasoning over RDF](rdf-profiles.md)

## Deriving rules

A rule's conclusion may contain rules, written with the same calls:

```js
fact(enabled('demo'), p('a'), q('a'))
implies(enabled(Name), [
  implies([p(X), q(X)], [r(Name, X), s(Name, X)]),
  implied_by([known(Name, X), available(Name, X)], r(Name, X)),
])
query([known('demo', X), available('demo', X)])
```

This reports `and(known('demo', 'a'), available('demo', 'a'))`. `Name` is
captured from the generating rule; `X`, mentioned only inside the templates,
is fresh each time a derived rule is applied. Every potential derived rule
takes part in stratification before reasoning starts, and a proof cites the
generator's premises directly.
[Derived rule deck](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule) ·
[LS-SPEC §6.2](https://eyereasoner.github.io/eyemind/LS-SPEC#62-inline-rule-templates)

## Inspecting rules

In a premise, the same calls match the program's own rules as data:

```js
fact(a('b'))
implies(a(X), c(X))
implies(implies(X, Y), test(X, Y))
query(test(X, Y))
```

The answer is `test(a(A), c(A))`, with the shared variable preserved.
Inspection sees ordinary source rules only, not facts, queries, generators
or itself, and its proof step names the source rule it matched.
[Rule inspection deck](https://eyereasoner.github.io/eyemind/examples/deck/rule-inspection) ·
[LS-SPEC §6.3](https://eyereasoner.github.io/eyemind/LS-SPEC#63-source-rule-inspection)

## How eyemind reasons

The statement chooses the direction:

| Strategy | Stated with | How it works |
| --- | --- | --- |
| **Forward** | `implies`, `restricted`, `query`, `contradiction` | From the facts, round after round, until a round adds nothing new. |
| **Backward** | `implied_by`, `fact` | When a goal asks: depth-first, left to right, in the order the clauses are written. |

Forward rules suit closures and classifications:
`implies([path(X, Y), edge(Y, Z)], path(X, Z))` terminates on a cyclic graph.
A variable only a forward rule's conclusion mentions gets a fresh value, a
Skolem term, for each firing. `restricted` makes one only where none is
known: `restricted(human(X), [father(X, F), man(F)])` gives no new father to
a human whose known father is a man. Its other rules run first in each
stratum, a restricted rule whose conclusion can satisfy another's runs before
it, a run whose new value later facts make unneeded stops with an error, and
its proof shows each new value is needed, as the restricted chase of
N. Küchenmeister, A. Ivliev, D. Arndt and M. Krötzsch,
["Stratified Negation in RDF Rules"](https://arxiv.org/abs/2607.28778),
requires. Which firings it makes can depend on the order of rule
applications, so call fidelity stays an obligation. Backward rules suit
computations driven by their inputs, such as arithmetic recursion and list
processing. Backward chaining keeps no table of answers unless a relation is
`tabled`, so a backward rule that calls itself with the same goal otherwise
runs until a bound stops it.

The two work together: a forward rule's premise can call a backward
definition, and a backward goal sees the facts forward rules derived. Forward
rules run stratum by stratum, so a negation or collection waits until
everything it inspects is final. A rule with a variable in every position,
such as `implies([rdf(P, 'spo', Q), rdf(X, P, Y)], rdf(X, Q, Y))`, reaches
every negation of its relation, and a cycle through it has no strata. Such a
program is still accepted when it is chain-stratified, as Küchenmeister,
Ivliev, Arndt and Krötzsch define it: no chain of rule applications from a
rule with a negation can make one of its negated goals true without also
satisfying a `contradiction`. Its rules then run in ranks, the Datalog rules
first, and a rule fires only while no lower-ranked rule has a firing left
([LS-SPEC §6.4](https://eyereasoner.github.io/eyemind/LS-SPEC#64-chain-stratification)).

**Goals that wait.** A goal that cannot run yet waits instead of stopping the
run: arithmetic or a comparison with an unbound input, `not(G)` with an
unbound variable, or a variable called as a goal. Its body sets it aside,
goes on, and runs it as soon as a later goal binds what it needs, so
`implied_by(total(T), [is(T, add(P, 1)), price(P)])` works as written.
`when_ground([X], G)` asks the same of any goal: `G` waits until `X` is
ground, or until nothing else in its body is left. A goal that still waits
when its body ends raises its error. A body in which no goal waits runs in
written order, so waiting changes only programs that would otherwise stop
with an error, and a proof lists each body's goals in written order
([LS-SPEC §8.1](https://eyereasoner.github.io/eyemind/LS-SPEC#81-goal-search)).

`--max-depth`, `--max-iterations` and `--max-inferences` bound a run, and
exceeding one is an error, never a partial answer.
[LS-SPEC §8](https://eyereasoner.github.io/eyemind/LS-SPEC#8-evaluation-and-conclusions)
defines the details.

## Why negation and collection are safe

![Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.](../assets/guides/logic-script/02-negation.svg)

<p aria-hidden="true"><em>Mind waits by an hourglass beside a card reading not(hold(X)) until the rules for hold are finished, and says: I ask what is absent only when it is final. Checker says: and I check that nothing was missing.</em></p>

A negation `not(G)` concludes from what is *absent* and a collection
`findall(T, G, L)` from *everything* present, so both are only right once
nothing more can be derived:

- **Ask only once the answer is final.** Rules are ranked so that everything
  a negation or collection inspects reaches its fixpoint first; a program
  with no such ranking, such as `implies(not(q), p)` with `implies(p, q)`, is
  rejected.
- **Negate only what is bound.** The variables of `not(G)` must be bound when
  it runs, so it waits until a later goal binds them; write `not(q(X, _))`
  for "no value at all".
- **Check the search, not just its result.** A proof ends with its
  certificate: `called(Call, Answers)` lists each call's answers and
  `derived(Pattern, Facts)` each consulted relation. The checker expands each
  call one level against the program, so a wrong table shows up as a
  disagreement, and requires each listing to be closed under the rules, so an
  omitted fact shows up too.
- **Decide at the actual call.** Replay runs each recorded firing from its
  source rule with the bindings of each point of the search, so a negation
  sees the goal as it was called, a state test sees the bindings of its actual
  call, and `once` takes the actual first answer.

[Proofs you can check](proofs.md)

## What is deliberately absent

Cut, conditional commitment, mutable databases, attributed variables,
constraint libraries, and filesystem or network built-ins. Without cut and a
mutable database, a derivation is a function of the program and its input,
which is what makes a certificate meaningful. Undefined predicates fail.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| `operators do not apply to terms` | Write `add(X, 1)` or `gt(X, 1)` instead of `X + 1` or `X > 1`, and `[g1, g2]` for a conjunction. |
| `true is not a term` | JavaScript decided `1 < 2` itself; write `lt(1, 2)`. |
| `fcat(...) on its own states nothing` | Wrap it in `fact(...)` or fix the spelling. |
| `negation requires a goal whose variables are bound` | No goal of its body binds the variable it names: bind it, or use `_`. |
| `unstratified negation or collection dependency` | A negation or collection depends on its own conclusion; see [why negation and collection are safe](#why-negation-and-collection-are-safe). |
| `exceeded max_depth` or another bound | A left-recursive backward rule can exhaust the depth bound. Use a forward rule, `tabled(Name, Arity)` in LS, `--tabling` for LE, or `:- table name/arity.` in Prolog. An otherwise finite run may need a higher bound. |
| `the called variable p must be bound` | In goal text a bare name is a variable; write `p()` or `'p'`. |
| `this is a proof document, not a program` | Check it with `--check-proof PROOF PROGRAM`. |
