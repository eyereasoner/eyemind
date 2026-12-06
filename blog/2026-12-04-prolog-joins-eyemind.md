# Prolog joins eyemind

*4 December 2026 · 3–4 December · eyemind 0.9.50 to 0.9.58*

![Quill hands Mind a Prolog card that asks who is mortal. Mind sends Checker a JavaScript proof, and Checker stamps it checked.](../assets/blog/2026-12-04/01-prolog.svg)

Quill has a new way to ask an old question. In a `.pl` file, the fact
`human(socrates).` and the rule `mortal(X) :- human(X).` let Mind answer
`?- mortal(Who).` with `mortal(socrates).` Mind runs the rules as Logic
Script, then gives Checker a JavaScript proof to verify against the compiled
program. The answer itself is still a Prolog fact.
[Run Socrates in the playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pl)

The subset treats relations and answers as sets. If two derivations reach
the same answer, it appears once. Rules can take apart lists and records,
compute with exact integers, test what is absent from a completed relation,
and count or collect the answers they find. Logical English can also call
predicates from included Prolog resources, so a sentence rule can use rules
already written in a `.pl` file.
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC) · [Logical English resources](https://eyereasoner.github.io/eyemind/LE-SPEC#documents)

## Both ways across

![Mind pilots a boat with the goat aboard. On the far bank, Checker holds two route cards, one with the wolf first and the other with the cabbage first. Both plans take seven crossings.](../assets/blog/2026-12-04/02-crossing.svg)

The new Prolog examples range from Socrates to scheduling jobs on a mill
and a lathe. In the wolf, goat and cabbage puzzle, each step moves between
safe states. A negated membership test keeps a route from revisiting a
state, and an aggregate finds the minimum cost. Both shortest routes take
seven crossings. The goat crosses first in both, then the farmer comes
back alone and chooses whether to take the wolf or the cabbage next.
The checked proof supports the minimum and both routes.
[River crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-pl) · [Job shop scheduling](https://eyereasoner.github.io/eyemind/examples/deck/job-shop-scheduling-pl)

## Reusing an answer

![Two Fibonacci calls both point to the same F(298) card. Mind says to compute it once, and Checker follows the recorded links.](../assets/blog/2026-12-04/03-fibonacci.svg)

Computing F(300) calls for F(299) and F(298), and F(299) also needs F(298).
The Prolog example declares `:- table fibonacci/2.` so recursive calls
share the answers for each index. The engine now makes and checks proofs
of long chains like this in time close to linear in the chain's length.
The example computes F(300) exactly and checks Cassini's identity with
the neighbouring Fibonacci numbers.
[Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl)

Logic Script now has its own `tabled(Name, Arity)` declaration. In Logical
English and Logisch Nederlands, `--tabling` applies to recursive rules that
remain backward rules. In the Logical English number example, proving that
3 is reachable takes just the steps from 0 to 3, even though the rule could
generate numbers indefinitely. The Dutch train example shows a different
case. Its network is finite, and the compiler can run the recursion forward.
The result includes a round trip to Amsterdam and finds that London is
unreachable from Amsterdam.
[Reachable numbers](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-le) · [Trein-netwerk](https://eyereasoner.github.io/eyemind/playground/#example=trein-netwerk-le)

## More examples, and the story behind each

![Quill adds a history page to a Dutch train example while Mind traces the route from Amsterdam through Brussels and Paris to Lyon. London has an arrow to Paris.](../assets/blog/2026-12-04/04-trains.svg)

The collection grew from 224 to 295 runnable programs, including 68 in
Prolog. Every deck now includes a sourced historical background, with
section headings in Dutch on the Dutch decks. The 0.9.58 release report
records 14,886 passing checks, including the first 120 Prolog conformance
cases. You can run the Prolog suite in the browser alongside the Logic
Script and Logical English suites.
[Example decks](https://eyereasoner.github.io/eyemind/examples/) · [0.9.58 test report](https://github.com/eyereasoner/eyemind/blob/v0.9.58/REPORT.md) · [Prolog browser suite](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl)

The test runner now starts the example and browser checks in a separate
process beside the unit tests. That release's full run took about four
minutes. The same period brought Notation3 parser fixes for inverse
predicates and IRIs beginning with a hyphen.
[Release history](https://github.com/eyereasoner/eyemind/compare/v0.9.50...v0.9.58)
