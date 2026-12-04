% A cantilever beam, fixed at one end, carries a force at its free end. How
% far does the free end bend, and is that within the stated limit?
%
% The demo beam, 2.5 m long under 1200 N, bends 3.90625 mm, within its
% 5 mm limit. It shows float arithmetic with `**` and comparisons, and goal
% checks that compare a computed float with a tolerance.

% beam(Name, Force N, Length m, Young's modulus Pa, second moment m^4,
% limit mm).
beam(demo, 1200.0, 2.5, 200000000000.0, 0.000008, 5.0).

% delta = F L^3 / (3 E I) assumes a uniform beam, elastic behaviour and
% small deflections; the factor 1000 turns meters into millimeters.
deflection_mm(Beam, Delta) :-
    beam(Beam, Force, Length, Modulus, Moment, _),
    Force >= 0, Length > 0, Modulus > 0, Moment > 0,
    Delta is 1000*Force*Length**3/(3*Modulus*Moment).

within_limit(Beam) :-
    deflection_mm(Beam, Delta),
    beam(Beam, _, _, _, _, Limit),
    Delta =< Limit.

?- deflection_mm(Beam, Delta).
?- within_limit(Beam).
?- check(deflection_mm(demo, 3.90625)).
?- check(within_limit(demo)).

% Substituting the displacement back into the formula recovers the load.
?- check((deflection_mm(demo, Delta), beam(demo, F, L, E, I, _), abs(Delta*3*E*I-1000*F*L**3) < 1.0e-6)).
