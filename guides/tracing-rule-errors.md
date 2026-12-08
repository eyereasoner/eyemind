# Tracing a wrong answer to a Prolog rule

*Updated 9 December 2026*

![Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.](../assets/guides/tracing-rule-errors/01-wrong-answer.svg)

<p aria-hidden="true"><em>Quill expects the list rule to pick the tallest block. The rule hands back the shortest one.</em></p>

A list rule meant to return the maximum gives 1 for `[1, 5, 3]`. Its
recursive clauses compare the head of the list with the result for the
tail. To find the fault, start with the shortest call and follow the
results as the lists grow.
[Open the faulty rule in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=declarative-fault-localization-pl) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/declarative-fault-localization-pl)

## Historical background

Ehud Shapiro introduced algorithmic program debugging in his PhD thesis at
Yale, selected as a 1982 ACM Distinguished Dissertation, and implemented
it in Prolog. The debugger asks the programmer whether the results of
computations are correct, and the answers narrow the search to the clause
that is wrong. This guide follows the same idea by hand: check the results
of the smallest calls first.
[Algorithmic program debugging, Wikipedia](https://en.wikipedia.org/wiki/Algorithmic_program_debugging) ·
[Ehud Shapiro, Wikipedia](https://en.wikipedia.org/wiki/Ehud_Shapiro)

## Find the first wrong result

The example asks for the whole-list, pair, and base-case results, plus the
result from a reference implementation. Run it to get `answer(1, 3, 3, 5).`

| Call to the faulty rule | Expected maximum | Returned |
| --- | --- | --- |
| `[3]` | 3 | 3 |
| `[5, 3]` | 5 | 3 |
| `[1, 5, 3]` | 5 | 1 |

![Mind follows a correct tail result into a comparison that keeps the shorter block even though the head is taller.](../assets/guides/tracing-rule-errors/02-first-failure.svg)

<p aria-hidden="true"><em>Mind follows a correct tail result into a comparison that keeps the shorter block even though the head is taller.</em></p>

The base case returns 3 correctly. For `[5, 3]`, the recursive call
therefore supplies the right tail maximum. The guard `X > Before` also
succeeds, since 5 is greater than 3. The fault is in the result of that
clause, where `M = Before` returns the tail maximum.

## Swap the order to exercise the other branch

Add a query after the existing `answer` query.

```prolog
?- buggy_list_max([3, 5], Reversed).
```

This pair gives 3 as well. Here the head is smaller, and the other
clause returns it. The two comparisons reveal a separate mistake in each
branch.

![Checker tests the corrected rule with the tallest block first and then last. Both orders now select the tallest block.](../assets/guides/tracing-rule-errors/03-mirror.svg)

<p aria-hidden="true"><em>Checker tests the corrected rule with the tallest block first and then last. Both orders now select the tallest block.</em></p>

Keep the base case and change the recursive clauses so each returns the
larger candidate.

```prolog
buggy_list_max([X | Rest], X) :- buggy_list_max(Rest, Before), X > Before.
buggy_list_max([X | Rest], Before) :- buggy_list_max(Rest, Before), X =< Before.
```

Change the baseline check to `check(answer(5, 5, 3, 5))`. The reordered
pair now returns 5 too. Add a check for that pair if you keep the edit.
The example already tests a tie and compares its reference implementation
with a maximum computed by an aggregate.

## Read a checked proof in light of the intended result

The bundled proof verifies the original answers, including the wrong
maximum. Checking confirms that those answers follow from the
supplied clauses. The expected maximum comes from the task the rule is
meant to solve. Comparing the two is what exposes the bug.

```sh
node bin/eyemind.js --check-proof examples/proof/declarative-fault-localization-pl.js examples/declarative-fault-localization-pl.pl
```

[Prolog with checked proofs](prolog.md) ·
[Proofs you can check](proofs.md)
