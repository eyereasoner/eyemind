% Eight intervals, each with a start, a finish and a value, compete for one
% resource; a schedule is a set of intervals that do not overlap, and an
% interval may start exactly when another finishes.
%
% eyemind finds the best total value 13 and the schedule of intervals 1, 4
% and 8. It shows dynamic programming with tables: for each interval, taking
% it after the best earlier compatible schedule is compared with skipping
% it, each best value is computed once, and the chosen intervals are
% rebuilt from those decisions. Taking the interval wins a tie, so one
% optimal schedule is given rather than every equally good one.

:- table best_to/2, alternatives/4, chosen_to/2, append/3, member/2.

% interval(Id, Start, Finish, Value), with positive durations, consecutive
% ids from 1 and finish times that never decrease.
last_interval(8).
interval(1, 1, 4, 5).
interval(2, 3, 5, 1).
interval(3, 0, 6, 8).
interval(4, 4, 7, 4).
interval(5, 3, 9, 6).
interval(6, 5, 9, 3).
interval(7, 6, 10, 2).
interval(8, 8, 11, 4).

% The latest earlier interval finishing no later than I starts, or 0.
compatible_before(I, J) :-
    interval(I, Start, _, _),
    interval(J, _, Finish, _),
    J < I,
    Finish =< Start.
has_compatible(I) :- compatible_before(I, _).
previous_compatible(I, J) :-
    interval(I, _, _, _),
    aggregate_all(max(K), compatible_before(I, K), J).
previous_compatible(I, 0) :- interval(I, _, _, _), \+ has_compatible(I).

% The best value of the first I intervals: take I after its compatible
% prefix, or skip it.
best_to(0, 0).
best_to(I, Best) :-
    I > 0,
    alternatives(I, _, Take, Skip),
    Best is max(Take, Skip).
alternatives(I, Compatible, Take, Skip) :-
    interval(I, _, _, Value),
    Previous is I - 1,
    best_to(Previous, Skip),
    previous_compatible(I, Compatible),
    best_to(Compatible, Prefix),
    Take is Value + Prefix.

% Rebuild the chosen ids in order of finish time from the same decisions.
chosen_to(0, []).
chosen_to(I, Chosen) :-
    I > 0,
    alternatives(I, Compatible, Take, Skip),
    Take >= Skip,
    chosen_to(Compatible, Prefix),
    append(Prefix, [I], Chosen).
chosen_to(I, Chosen) :-
    I > 0,
    alternatives(I, _, Take, Skip),
    Skip > Take,
    Previous is I - 1,
    chosen_to(Previous, Chosen).
append([], Right, Right).
append([Head | Rest], Right, [Head | Joined]) :- append(Rest, Right, Joined).
member(Head, [Head | _]).
member(Value, [_ | Rest]) :- member(Value, Rest).

optimal_schedule(Ids, Value) :- last_interval(Last), best_to(Last, Value), chosen_to(Last, Ids).
chosen_interval(I) :- optimal_schedule(Ids, _), member(I, Ids).
weighted_interval_answer(best_value, Best) :- optimal_schedule(_, Best).
weighted_interval_answer(chosen_interval, interval(I, Start, Finish, Value)) :-
    chosen_interval(I),
    interval(I, Start, Finish, Value).
weighted_interval_answer(candidate_count, Count) :-
    aggregate_all(count, interval(I, Start, Finish, Value), Count).

?- weighted_interval_answer(Kind, Value).
?- check(optimal_schedule([1, 4, 8], 13)).
?- check(previous_compatible(1, 0)).
?- check(previous_compatible(4, 1)).
?- check(previous_compatible(8, 4)).
?- check(weighted_interval_answer(candidate_count, 8)).
?- check(aggregate_all(count, chosen_interval(I), 3)).
?- check(\+ chosen_interval(5)).
?- check(best_to(0, 0)).
