# Dairy energy balance

*Chained float rules compare each cow's feed energy with its needs and sort the balances into three ranges.*

[dairy-energy-balance-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/dairy-energy-balance-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/dairy-energy-balance-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/dairy-energy-balance-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/dairy-energy-balance-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=dairy-energy-balance-pl)

## The question

Four cows differ in body weight, milk yield, feed energy density and dry
matter intake. In a simplified model, maintenance takes 0.08 MJ per kg of
body weight and milk 3.2 MJ per kg. Does each ration cover the cow's needs,
and how much milk could it support after maintenance? A balance from −10
through 10 MJ/day counts as near balance.

## Intuitive answer

For two of the four it does not quite, and one of these is far short: the cow in early lactation lacks 43.5 MJ a day.
Think of a household budget. The feed is the income, staying alive is the rent, and milk is what you spend the rest
on. She gives 40 kg, while her ration pays for 26. The other shortage is so small that it counts as balanced.

## Historical background

Calorimetry research at the USDA's Energy Metabolism Unit in Beltsville,
Maryland, established in the 1950s, created the Net Energy for Lactation
system (NE-L). That system estimates the energy in a diet that is available
to the cow for lactation, and it serves as the basis for the National
Research Council's feeding recommendations. This example keeps a simplified
form of the same bookkeeping: the energy for maintenance is taken from the
ration's energy, and what remains is turned into kilograms of milk.
[USDA ARS, "More Milk With Less Feed", Agricultural Research, September 1995](https://agresearchmag.ars.usda.gov/1995/sep/milk)

## What we tell eyemind

Small rules compute maintenance, milk energy, requirement, supply, balance
and supported milk. Three rules classify a balance, with ranges that do not
overlap:

```prolog
energy_status(Cow, negative) :- balance(Cow, E), E < -10.
energy_status(Cow, near) :- balance(Cow, E), E >= -10, E =< 10.
energy_status(Cow, positive) :- balance(Cow, E), E > 10.
```

`report/4` rounds to six decimal places; the goal checks compare the
unrounded balances with a tolerance and count the reports.

## What eyemind concludes

```text
report(early_lactation, -43.5, 26.40625, negative).
report(mid_lactation, 7.05, 30.203125, near).
report(late_lactation, 20.4, 24.375, positive).
report(pasture, -8.0, 11.5, near).
```

The early-lactation cow's ration supports about 26.4 kg of milk a day, well
under the 40 kg she gives, so she is 43.5 MJ/day short.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['pasture', -8.0, 11.5, 'near'])
```

## What the proof establishes

The saved proof is **checked**: each report replays its chain of arithmetic
firings from the cow's facts, and the count of four rests on the complete
listing of reports.

## Try it

```sh
node bin/eyemind.js examples/dairy-energy-balance-pl.pl
node bin/eyemind.js --proof examples/dairy-energy-balance-pl.pl
node bin/eyemind.js --check-proof examples/proof/dairy-energy-balance-pl.jsonld examples/dairy-energy-balance-pl.pl
```
