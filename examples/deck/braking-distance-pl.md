# Stopping distances and available gaps

*Float arithmetic compares reaction plus braking distance with the gap ahead.*

[braking-distance-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/braking-distance-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/braking-distance-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/braking-distance-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/braking-distance-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=braking-distance-pl)

## The question

A driver reacts in one second, and a car brakes on a level road with
constant friction and no air resistance. In four scenarios, at city speed
(13.9 m/s) on dry, wet and icy roads and at highway speed (27.8 m/s) with a
short gap, is the gap ahead long enough to stop?

## Intuitive answer

In the city on a dry and on a wet road it is. On ice and on the highway it is not. First you drive on for a second
before your foot is on the brake. Then the braking begins. Twice the speed takes four times as long a way to stop, and
on ice the tyres have hardly any grip. Add the two and lay the sum next to the gap.

## Historical background

The first edition of the UK Highway Code was published on 14 April 1931,
costing one penny. Its rule 126 today says never to get closer than the
overall stopping distance, and that the gap should be at least doubled on
wet roads and up to ten times greater on icy roads. The total stopping
distance is the perception-reaction distance plus the braking distance
v²/(2μg). The example computes both parts for each road.
[The Highway Code, Wikipedia](https://en.wikipedia.org/wiki/The_Highway_Code) · [The Highway Code, rules 103 to 158](https://www.gov.uk/guidance/the-highway-code/general-rules-techniques-and-advice-for-all-drivers-and-riders-103-to-158) · [Braking distance, Wikipedia](https://en.wikipedia.org/wiki/Braking_distance)

## What we tell eyemind

The stopping distance is the reaction distance, speed times reaction time,
plus the braking distance v² / (2 μ g):

```prolog
distance(Name, Reaction, Braking, Total) :-
  scenario(Name, Speed, Mu, _), gravity(G), reaction_time(T),
  Speed >= 0, Mu > 0, Mu =< 1, G > 0, T >= 0,
  Reaction is Speed*T,
  Braking is Speed*Speed/(2*Mu*G),
  Total is Reaction+Braking.
```

`gap_status/2` compares the total with the available gap, and
`stopping_distance_m/2` rounds it to six decimal places for display.

## What eyemind concludes

```text
gap_status(city_dry, sufficient_in_model).
gap_status(city_wet, sufficient_in_model).
gap_status(highway_short_gap, insufficient_in_model).
gap_status(city_ice, insufficient_in_model).

% Answer 2
stopping_distance_m(city_dry, 26.222066).
stopping_distance_m(highway_short_gap, 77.088265).
stopping_distance_m(city_wet, 38.544133).
stopping_distance_m(city_ice, 63.188265).
```

On ice the car needs 63.2 m against a 30 m gap, and at highway speed 77.1 m
against 60 m. The goal checks confirm that the distance grows from dry to
wet to ice, and that the total equals its two parts.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 2, ['city_dry', 26.222066])
```

## What the proof establishes

The saved proof is **checked**: every status and distance is recomputed from
the scenario facts with the same float operations and comparisons.

## Try it

```sh
node bin/eyemind.js examples/braking-distance-pl.pl
node bin/eyemind.js --proof examples/braking-distance-pl.pl
node bin/eyemind.js --check-proof examples/proof/braking-distance-pl.jsonld examples/braking-distance-pl.pl
```
