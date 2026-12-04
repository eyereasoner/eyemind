% A car's stopping distance is the distance it travels while the driver
% reacts plus the distance it needs to brake. Four road scenarios compare it
% with the gap available ahead.
%
% eyemind finds the gap sufficient on a dry and a wet city road, and
% insufficient for a short highway gap and on ice, and gives each stopping
% distance rounded to six decimal places. It shows float arithmetic and
% comparisons. The model assumes a level road, constant tire-road friction
% and no air resistance; speeds are in m/s, reaction time in s, gravity in
% m/s^2 and distances in m.

gravity(9.8).
reaction_time(1.0).

% scenario(Name, Speed, FrictionCoefficient, AvailableDistance).
scenario(city_dry, 13.9, 0.8, 40.0).
scenario(highway_short_gap, 27.8, 0.8, 60.0).
scenario(city_wet, 13.9, 0.4, 40.0).
scenario(city_ice, 13.9, 0.2, 30.0).

% The braking distance is v^2 / (2 mu g), after checking the inputs are in
% range.
distance(Name, Reaction, Braking, Total) :-
  scenario(Name, Speed, Mu, _), gravity(G), reaction_time(T),
  Speed >= 0, Mu > 0, Mu =< 1, G > 0, T >= 0,
  Reaction is Speed*T,
  Braking is Speed*Speed/(2*Mu*G),
  Total is Reaction+Braking.

% Each status holds only under the model's assumptions.
gap_status(Name, sufficient_in_model) :-
  distance(Name, _, _, Total), scenario(Name, _, _, Available),
  Total =< Available.
gap_status(Name, insufficient_in_model) :-
  distance(Name, _, _, Total), scenario(Name, _, _, Available),
  Total > Available.

% Displayed distances are rounded to six decimal places; the checks use the
% raw values.
stopping_distance_m(Name, Rounded) :-
  distance(Name, _, _, Total),
  Rounded is round(Total*1000000)/1000000.

?- gap_status(Name, Status).
?- stopping_distance_m(Name, Distance).
?- check(gap_status(city_dry, sufficient_in_model)).
?- check(gap_status(city_wet, sufficient_in_model)).
?- check(gap_status(highway_short_gap, insufficient_in_model)).
?- check(gap_status(city_ice, insufficient_in_model)).
?- check((distance(city_dry, _, _, Dry), distance(city_wet, _, _, Wet), distance(city_ice, _, _, Ice), Dry < Wet, Wet < Ice)).
?- check((distance(city_dry, R, B, D), abs(D-R-B) < 1.0e-12)).
