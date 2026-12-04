% Four wind turbines report their age, the months since their last
% maintenance, any issues, and their efficiency. Which ones need
% maintenance, and why?
%
% Turbine t456 needs maintenance for all four reasons, t789 for its noise
% and t101 for its low efficiency; t123 needs none. It shows several rules
% for one predicate, a list pattern that matches a nonempty list, an
% aggregate count of zero and a negated goal check.

% turbine(Name, Age years, months since maintenance, issues, efficiency %).
turbine(t123, 5, 8, [], 92).
turbine(t456, 12, 15, [vibration], 78).
turbine(t789, 8, 7, [noise], 85).
turbine(t101, 15, 5, [], 65).

% Time-based: a year or more since the last maintenance.
needs_maintenance(Turbine, time_based_maintenance) :-
    turbine(Turbine, _, LastMaint, _, _),
    LastMaint >= 12.

% Age-based: older than ten years and six months or more since maintenance.
needs_maintenance(Turbine, age_based_maintenance) :-
    turbine(Turbine, Age, LastMaint, _, _),
    Age > 10,
    LastMaint >= 6.

% Problem-based: the issue list is not empty.
needs_maintenance(Turbine, problem_based_maintenance) :-
    turbine(Turbine, _, _, [_ | _], _).

% Performance-based: efficiency below 80 percent.
needs_maintenance(Turbine, performance_based_maintenance) :-
    turbine(Turbine, _, _, _, Efficiency),
    Efficiency < 80.

?- needs_maintenance(Turbine, Reason).
?- needs_maintenance(t123, Reason).
?- check(needs_maintenance(t456, time_based_maintenance)).
?- check(needs_maintenance(t456, age_based_maintenance)).
?- check(needs_maintenance(t456, problem_based_maintenance)).
?- check(needs_maintenance(t456, performance_based_maintenance)).
?- check(needs_maintenance(t789, problem_based_maintenance)).
?- check(needs_maintenance(t101, performance_based_maintenance)).
?- check(aggregate_all(count, needs_maintenance(Turbine, Reason), 6)).
?- check(aggregate_all(count, needs_maintenance(t123, Reason), 0)).
?- check(\+ needs_maintenance(t101, age_based_maintenance)).
