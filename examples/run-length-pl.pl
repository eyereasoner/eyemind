% A sensor log records idle and busy states at equally spaced samples.
% Three idle, two busy and one idle become three runs in that order. Expanding
% the runs restores all six samples. The encoder carries a running count and
% emits a run when the state changes or the input ends.
% The example combines the accumulator technique taught by Sterling and
% Shapiro with the run-length principle used in formats such as TIFF PackBits.

:- table runs/2, scan_run/4, samples/2, copies_before/4.

log(example, [idle, idle, idle, busy, busy, idle]).

% The first sample starts a run of length one.
runs([], []).
runs([State | Rest], Runs) :- scan_run(Rest, State, 1, Runs).

% Count describes the current run. A different state closes it and starts
% a fresh run, while the end of the input only closes it.
scan_run([], State, Count, [run(State, Count)]).
scan_run([State | Rest], State, Count, Runs) :-
    More is Count + 1,
    scan_run(Rest, State, More, Runs).
scan_run([Next | Rest], State, Count, [run(State, Count) | Runs]) :-
    Next \= State,
    scan_run(Rest, Next, 1, Runs).

% To expand a run, prepend its copies to the samples for the later runs.
samples([], []).
samples([run(State, Count) | Rest], Samples) :-
    Count > 0,
    samples(Rest, Tail),
    copies_before(Count, State, Tail, Samples).

copies_before(0, _, Tail, Tail).
copies_before(Count, State, Tail, [State | More]) :-
    Count > 0,
    Fewer is Count - 1,
    copies_before(Fewer, State, Tail, More).

round_trip(Name, Runs, Restored) :-
    log(Name, Log),
    runs(Log, Runs),
    samples(Runs, Restored).

?- round_trip(example, Runs, Restored).
?- runs([], Runs).
?- runs([busy], Runs).

?- check(round_trip(example, [run(idle, 3), run(busy, 2), run(idle, 1)], [idle, idle, idle, busy, busy, idle])).
?- check(runs([idle, busy, idle], [run(idle, 1), run(busy, 1), run(idle, 1)])).
?- check(samples([], [])).
