# Weighted interval scheduling

*Tabled dynamic programming chooses the nonoverlapping intervals of greatest total value.*

[weighted-interval-scheduling-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/weighted-interval-scheduling-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/weighted-interval-scheduling-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/weighted-interval-scheduling-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/weighted-interval-scheduling-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=weighted-interval-scheduling-pl)

## The question

Eight intervals, each with a start, a finish and a value, compete for one
resource. Which intervals that do not overlap give the greatest total value?
An interval may start exactly when another finishes.

## Intuitive answer

Intervals 1, 4 and 8, together 13. Ask one question about each interval, from the last one back: do I take it or not?
If you take it, everything that overlaps with it is out. If you leave it, go on with the rest. Keep the better of the
two. Each answer is remembered, so nothing is calculated twice.

## Historical background

Weighted interval scheduling is the opening example of dynamic programming
in Jon Kleinberg and Éva Tardos, *Algorithm Design* (2005), Section 6.1:
sort by finish time, find for each interval the latest compatible one before
it, and take the better of including or skipping each interval. The rules
here follow that recurrence, with tables in place of a memo array.
[Lecture slides for Kleinberg and Tardos, Algorithm Design, Section 6.1](https://www.cs.princeton.edu/~wayne/kleinberg-tardos/)

## What we tell eyemind

`previous_compatible/2` finds the latest earlier interval finishing no later
than an interval starts, with `aggregate_all(max(K), ...)`, or 0 when there
is none. The best value then compares taking an interval with skipping it:

```prolog
alternatives(I, Compatible, Take, Skip) :-
    interval(I, _, _, Value),
    Previous is I - 1,
    best_to(Previous, Skip),
    previous_compatible(I, Compatible),
    best_to(Compatible, Prefix),
    Take is Value + Prefix.
```

`chosen_to/2` rebuilds the schedule from the same decisions; taking an
interval wins a tie, so one optimal schedule is given.

## What eyemind concludes

```text
% Answer 1
weighted_interval_answer(candidate_count, 8).
weighted_interval_answer(best_value, 13).
weighted_interval_answer(chosen_interval, interval(1, 1, 4, 5)).
weighted_interval_answer(chosen_interval, interval(4, 4, 7, 4)).
weighted_interval_answer(chosen_interval, interval(8, 8, 11, 4)).
```

Intervals 1, 4 and 8 give 5 + 4 + 4 = 13, and goal check 8 confirms that
interval 5 is not chosen.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['best_value', 13])
```

## What the proof establishes

The saved proof is **checked**: each best value replays its comparison of
the two alternatives, the maxima rest on the complete listings of compatible
intervals, and the negation on the listing of chosen intervals.

## Try it

```sh
node bin/eyemind.js examples/weighted-interval-scheduling-pl.pl
node bin/eyemind.js --proof examples/weighted-interval-scheduling-pl.pl
node bin/eyemind.js --check-proof examples/proof/weighted-interval-scheduling-pl.jsonld examples/weighted-interval-scheduling-pl.pl
```
