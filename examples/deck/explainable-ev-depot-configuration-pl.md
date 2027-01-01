# Choosing an electric-vehicle charger

*Blockers explain why chargers do not fit a depot, and the cheapest compatible one is recommended.*

[explainable-ev-depot-configuration-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/explainable-ev-depot-configuration-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/explainable-ev-depot-configuration-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/explainable-ev-depot-configuration-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/explainable-ev-depot-configuration-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=explainable-ev-depot-configuration-pl)

## The question

A depot has 60 kW of site power, needs charging at 22 kW, and has a ccs2
connector and a three-phase supply. Which charger from a catalog of four
should it buy, why do the others not fit, and what would make one fit?

## Intuitive answer

The fleet22. Hold each charger against the depot and write down what gets in the way. One has the wrong plug, one asks
more power than the site has, and one is too slow. With nothing in the way, it fits. The list also says what would
help: 20 kW more for the rapid50, while more power does nothing for a slow charger.

## Historical background

Configuring equipment from a catalog against a customer's requirements is a
classic task for rule-based systems. John McDermott of Carnegie Mellon
University wrote R1, later called XCON, in OPS5 in 1978 to help Digital
Equipment Corporation order its VAX computers by selecting components from
the customer's requirements. It eventually had about 2500 rules. Here a much
smaller catalog of chargers is checked against a depot's power, charge rate,
connector and supply, and the failed requirements are kept as the
explanation.
[Xcon, Wikipedia](https://en.wikipedia.org/wiki/Xcon)

## What we tell eyemind

Each failed requirement is a `blocker/3` that names what was offered and what
was needed. A charger without blockers is compatible, and the recommendation
is the compatible charger with the lowest cost:

```prolog
compatible(Site, Product) :-
    site(Site, _, _, _, _),
    charger(Product, _, _, _, _, _),
    \+ has_blocker(Site, Product).
recommendation(Site, Product) :-
    site(Site, _, _, _, _),
    aggregate_all(min(Cost), priced_option(Site, Candidate, Cost), Minimum),
    priced_option(Site, Product, Minimum).
```

`required_change/3` turns each blocker into the requirement to recheck, and
`power_upgrade/3` gives the extra site power a charger needs when everything
else matches.

## What eyemind concludes

```text
% Answer 1
recommendation(depot_a, fleet22).

% Answer 2
blocker(depot_a, legacy22, connector_mismatch(type2, ccs2)).
blocker(depot_a, rapid50, insufficient_site_power(60, 80)).
blocker(depot_a, budget11, insufficient_charge_rate(11, 22)).

% Answer 4
power_upgrade(depot_a, rapid50, 20).
```

fleet22 is the only compatible charger, so it is also the cheapest. rapid50
would fit with 20 kW more site power; budget11 is too slow, so no power
upgrade helps it, as goal check 10 confirms.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['depot_a', 'fleet22'])
```

## What the proof establishes

The saved proof is **checked**: each blocker replays its comparison of the
site and catalog facts, compatibility rests on there being no blocker for
fleet22, and the minimum rests on the complete listing of priced options.

## Try it

```sh
node bin/eyemind.js examples/explainable-ev-depot-configuration-pl.pl
node bin/eyemind.js --proof examples/explainable-ev-depot-configuration-pl.pl
node bin/eyemind.js --check-proof examples/proof/explainable-ev-depot-configuration-pl.jsonld examples/explainable-ev-depot-configuration-pl.pl
```
