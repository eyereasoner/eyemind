% A drone travels from Gent to Oostende by flights, a train link, charging
% stops and permit purchases. A state records the city, the battery level and
% whether the drone holds a permit; a fuel list of seven items bounds the
% number of actions. Durations are seconds; costs, belief and comfort scores
% are illustrative.
%
% eyemind lists all 17 bounded plans whose belief is above 0.94 and whose cost
% is below 0.03, from the two-step flight and coastline route upwards; it does
% not pick a single best plan. It shows tabled, demand-driven recursion over
% compound states, a list consumed as a step bound, and float arithmetic.

:- table step/7, path/9.

fuel(fuel7, [t, t, t, t, t, t, t]).

% step(From, To, Action, Duration, Cost, Belief, Comfort): a variable
% battery level or permit is carried over unchanged.
step(state(gent, full, P), state(brugge, mid, P), fly_gent_brugge, 1500.0, 0.006, 0.99, 0.99).
step(state(gent, B, P), state(brugge, B, P), train_gent_brugge, 1700.0, 0.012, 0.999, 0.995).
step(state(gent, full, P), state(kortrijk, mid, P), fly_gent_kortrijk, 1600.0, 0.007, 0.99, 0.99).
step(state(kortrijk, mid, P), state(brugge, low, P), fly_kortrijk_brugge, 1600.0, 0.007, 0.99, 0.99).
step(state(brugge, mid, P), state(kortrijk, low, P), fly_brugge_kortrijk, 1600.0, 0.007, 0.985, 0.98).
step(state(kortrijk, B, none), state(kortrijk, B, yes), get_zone_permit_kortrijk, 300.0, 0.001, 0.999, 1.0).
step(state(brugge, B, none), state(brugge, B, yes), buy_permit_brugge, 450.0, 0.002, 0.98, 1.0).
step(state(brugge, low, P), state(brugge, full, P), quick_charge_brugge, 600.0, 0.004, 0.999, 0.97).
step(state(brugge, mid, P), state(brugge, full, P), topup_brugge, 400.0, 0.003, 0.999, 0.98).
step(state(kortrijk, mid, P), state(kortrijk, full, P), emergency_charge_kortrijk, 500.0, 0.003, 0.999, 0.95).
step(state(brugge, full, yes), state(oostende, mid, yes), cross_corridor_brugge_oostende, 900.0, 0.004, 0.98, 1.0).
step(state(brugge, mid, P), state(oostende, low, P), public_coastline_brugge_oostende, 1300.0, 0.006, 0.97, 0.96).
step(state(brugge, full, P), state(oostende, mid, P), public_coastline_brugge_oostende, 1200.0, 0.006, 0.975, 0.96).
step(state(kortrijk, full, yes), state(oostende, mid, yes), direct_corridor_kortrijk_oostende, 1100.0, 0.009, 0.955, 0.92).

% Each step uses one fuel item, so a path has at most seven actions and the
% items left over show how much of the bound remains. Durations and costs
% add up; belief and comfort multiply.
path(From, To, [Act], Duration, Cost, Belief, Comfort, [_fuel|Fuelout], Fuelout) :-
  step(From, To, Act, Duration, Cost, Belief, Comfort).

path(From, To, Actions, Duration, Cost, Belief, Comfort, [_fuel|Fuelmid], Fuelout) :-
  step(From, Mid, Act, D1, C1, B1, M1),
  path(Mid, To, Restactions, D2, C2, B2, M2, Fuelmid, Fuelout),
  Actions = [Act | Restactions],
  (Duration is D1 + D2),
  (Cost is C1 + C2),
  (Belief is B1 * B2),
  (Comfort is M1 * M2).

surviving_plan(Actions, Duration, Cost, Belief, Comfort, Battery, Permit, Fuelleft) :-
  fuel(fuel7, Fuel),
  path(state(gent, full, none), state(oostende, Battery, Permit), Actions, Duration, Cost, Belief, Comfort, Fuel, Fuelleft),
  (Belief > 0.94),
  (Cost < 0.03).

gps_plan(d1, plan(Actions, Duration, Cost, Belief, Comfort, Battery, Permit, Fuelleft)) :-
  surviving_plan(Actions, Duration, Cost, Belief, Comfort, Battery, Permit, Fuelleft).

?- gps_plan(Case, Plan).

?- check(surviving_plan([fly_gent_brugge, public_coastline_brugge_oostende], 2800.0, 0.012, Belief, Comfort, low, none, [t, t, t, t, t])).
?- check(surviving_plan([fly_gent_brugge, topup_brugge, buy_permit_brugge, cross_corridor_brugge_oostende], Duration, Cost, Belief, Comfort, mid, yes, [t, t, t])).

% The corridor needs a permit, so it is no path for a drone without one.
?- check(\+ path(state(brugge, full, none), state(oostende, mid, none), [cross_corridor_brugge_oostende], 900.0, 0.004, 0.98, 1.0, [t], [])).
