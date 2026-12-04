% A uniform wall separates a room at 21 degrees Celsius from the outside at
% -4. In one-dimensional steady state, its thermal resistance is L / (k A)
% and the heat flow through it is the temperature difference over that
% resistance. Thickness is in meters, area in square meters, conductivity in
% W/(m K) and resistance in K/W; air films and thermal bridges are left out.
%
% eyemind concludes a difference of 25 K, a resistance of 1/48 K/W and a
% heat loss of 1200 W, above the 1000 W limit for high heat loss. It
% shows floats, arithmetic with is/2, rules that build on derived quantities
% and goal checks with a tolerance.

wall(wall1, conductivity_W_mK, 0.8).
wall(wall1, area_m2, 12.0).
wall(wall1, thickness_m, 0.2).
wall(wall1, indoor_C, 21.0).
wall(wall1, outdoor_C, -4.0).

temperature_difference(Wall, DeltaT) :-
    wall(Wall, indoor_C, Indoor),
    wall(Wall, outdoor_C, Outdoor),
    DeltaT is Indoor - Outdoor.

% Conduction through the wall: R = L / (k A).
thermal_resistance(Wall, Resistance) :-
    wall(Wall, thickness_m, Thickness),
    wall(Wall, conductivity_W_mK, Conductivity),
    wall(Wall, area_m2, Area),
    Conductance is Conductivity * Area,
    Resistance is Thickness / Conductance.

% The heat flow, like a current, is the difference over the resistance.
heat_loss(Wall, HeatLoss) :-
    temperature_difference(Wall, DeltaT),
    thermal_resistance(Wall, Resistance),
    HeatLoss is DeltaT / Resistance.

type(Wall, conduction_heat_loss) :-
    wall(Wall, thickness_m, _).

status(Wall, high_heat_loss) :-
    heat_loss(Wall, HeatLoss),
    HeatLoss > 1000.0.

?- temperature_difference(Wall, Kelvin).
?- thermal_resistance(Wall, KelvinPerWatt).
?- heat_loss(Wall, Watts).
?- status(Wall, Status).
?- check(temperature_difference(wall1, 25.0)).
?- check((heat_loss(wall1, W), abs(W - 1200) < 1.0e-9)).
?- check((thermal_resistance(wall1, R), abs(R * 48 - 1) < 1.0e-12)).
