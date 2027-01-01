# Pressure from the ideal gas law

*Float arithmetic gives a gas cell's pressure from P V = n R T and compares it with a tolerance band.*

[ideal-gas-law-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/ideal-gas-law-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ideal-gas-law-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ideal-gas-law-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ideal-gas-law-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=ideal-gas-law-pl)

## The question

A gas cell holds one mole at 300 K in 0.024 m³. With the rounded gas constant
8 J/(mol·K), what is its pressure, and does it lie strictly between 95000 and
105000 Pa?

## Intuitive answer

It is 100,000 pascal, and yes. Imagine little balls in a box that bounce against the walls. More balls or faster
balls, which means warmer, push harder. A larger box gives each wall fewer bumps. So multiply amount and temperature,
and divide by the space. The result is close to the air pressure around us.

## Historical background

Émile Clapeyron combined Boyle's law, Charles's law and Avogadro's law into
the ideal gas law in 1834, in his *Mémoire sur la puissance motrice de la
chaleur*. Here the law is one rule, with the rounded constant as part of an
illustrative calculation.
[Ideal gas law](https://en.wikipedia.org/wiki/Ideal_gas_law)

## What we tell eyemind

The pressure is n R T / V, computed with floats:

```prolog
pressure(Cell, Pressure) :-
    gas_cell(Cell, Moles, GasConstant, Temperature, Volume),
    NR is Moles * GasConstant,
    NRT is NR * Temperature,
    Pressure is NRT / Volume.
```

`near_atmospheric/1` compares the pressure with the band's two limits, and
`status/2` names it.

## What eyemind concludes

```text
% Answer 1
pressure(cell1, 100000.0).

% Answer 2
status(cell1, near_atmospheric).
```

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['cell1', 100000.0])
```

## What the proof establishes

The saved proof is **checked**: the pressure replays its firing from the gas
cell facts, recomputing the products and the quotient, and the status rests
on the two comparisons with the band's limits.

## Try it

```sh
node bin/eyemind.js examples/ideal-gas-law-pl.pl
node bin/eyemind.js --proof examples/ideal-gas-law-pl.pl
node bin/eyemind.js --check-proof examples/proof/ideal-gas-law-pl.jsonld examples/ideal-gas-law-pl.pl
```
