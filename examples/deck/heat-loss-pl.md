# Heat loss through a wall

*Conduction through a wall as a temperature difference over a thermal resistance.*

[heat-loss-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/heat-loss-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heat-loss-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heat-loss-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heat-loss-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=heat-loss-pl)

## The question

A wall 0.2 meters thick, with an area of 12 square meters and a
conductivity of 0.8 W/(m K), separates a room at 21 degrees Celsius from the
outside at -4. How much heat does it lose, and is that above 1000 watts?

## Intuitive answer

It loses 1200 watts, so yes. Heat leaks through a wall as water through a dike. The higher the difference between the
two sides and the larger the wall, the more gets through. The thicker the wall, the less. Here it is 25 degrees warmer
inside, and the wall is large and not very thick.

## Historical background

Joseph Fourier stated that the heat flow through a body is proportional to
its temperature gradient in *Théorie analytique de la chaleur* (1822). For a
flat wall in steady state that law gives the resistance L / (k A) that the
example computes.
[Fourier's law](https://en.wikipedia.org/wiki/Thermal_conduction#Fourier's_law)

## What we tell eyemind

In one-dimensional steady state the wall's resistance is L / (k A), and the
heat flow is the temperature difference over that resistance:

```prolog
heat_loss(Wall, HeatLoss) :-
    temperature_difference(Wall, DeltaT),
    thermal_resistance(Wall, Resistance),
    HeatLoss is DeltaT / Resistance.
```

## What eyemind concludes

```text
% Answer 1
temperature_difference(wall1, 25.0).

% Answer 2
thermal_resistance(wall1, 0.020833333333333332).

% Answer 3
heat_loss(wall1, 1200.0).

% Answer 4
status(wall1, high_heat_loss).
```

The difference is 25 K and the resistance 1/48 K/W, so the wall loses
1200 W, above the 1000 W limit for high heat loss. The goal checks compare the
resistance and heat loss with 1/48 and 1200 within a tolerance.

```js
struct('$pl:answer', 3, ['wall1', 1200.0])
```

## What the proof establishes

The saved proof is **checked**: the heat loss replays its firing from the
temperature difference and resistance, each computed from the wall facts.

## Try it

```sh
node bin/eyemind.js examples/heat-loss-pl.pl
node bin/eyemind.js --proof examples/heat-loss-pl.pl
node bin/eyemind.js --check-proof examples/proof/heat-loss-pl.jsonld examples/heat-loss-pl.pl
```
