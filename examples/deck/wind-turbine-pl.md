# Wind turbine maintenance

*Four rules give each turbine its reasons for maintenance; one turbine gets all four and one gets none.*

[wind-turbine-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/wind-turbine-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/wind-turbine-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/wind-turbine-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/wind-turbine-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=wind-turbine-pl)

## The question

Four wind turbines report their age, the months since their last
maintenance, any issues, and their efficiency. A turbine needs maintenance
after a year without it, when it is older than ten years and has gone six
months without it, when it reports an issue, or when its efficiency is
below 80%. Which turbines need maintenance, and why?

## Intuitive answer

Three of them: t456 for all four reasons, t789 because of an issue, and t101 because it produces too little. Turbine
t123 can keep turning. It is like a car that goes to the garage: because it is time, because it is old, because it
rattles, or because it pulls badly. One reason is enough, and each one that holds is on the list.

## Historical background

In July 1887 James Blyth installed a battery-charging wind machine to
light his holiday home in Marykirk, Scotland, and some months later
Charles F. Brush built the first automatically operated wind turbine.
Wind turbines need regular maintenance to stay reliable and available,
and their gearboxes and equipment are monitored with sensors. The rules
here turn such reports into reasons for maintenance.
[Wind turbine](https://en.wikipedia.org/wiki/Wind_turbine)

## What we tell eyemind

Each reason is a rule of its own. The problem-based rule matches a
nonempty issue list with the pattern `[_ | _]`:

```prolog
needs_maintenance(Turbine, problem_based_maintenance) :-
    turbine(Turbine, _, _, [_ | _], _).
```

The goal checks count six reasons in all, none for `t123`, and confirm
that `t101`, though older than ten years, does not need age-based
maintenance after only five months.

## What eyemind concludes

```text
needs_maintenance(t456, problem_based_maintenance).
needs_maintenance(t789, problem_based_maintenance).
needs_maintenance(t456, time_based_maintenance).
needs_maintenance(t456, age_based_maintenance).
needs_maintenance(t456, performance_based_maintenance).
needs_maintenance(t101, performance_based_maintenance).
no_answer(2).
```

The second query, for `t123`, has no answer.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['t456', 'age_based_maintenance'])
```

## What the proof establishes

The saved proof is **checked**: each reason replays its rule's firing from
the turbine's fact, the counts rest on the complete listing of
`needs_maintenance/2`, and the negated check on there being no age-based
reason for `t101`.

## Try it

```sh
node bin/eyemind.js examples/wind-turbine-pl.pl
node bin/eyemind.js --proof examples/wind-turbine-pl.pl
node bin/eyemind.js --check-proof examples/proof/wind-turbine-pl.jsonld examples/wind-turbine-pl.pl
```
