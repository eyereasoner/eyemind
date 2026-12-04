% For small swings, a pendulum's period is 2 pi sqrt(L / g). A one-meter
% pendulum is given a gravity of pi squared meters per second squared, and
% its period should match a two-second target within 0.01 seconds. The model
% leaves out friction and large-amplitude effects.
%
% eyemind concludes a period of 2.0 seconds, an error of 0.0, and that the
% pendulum is within tolerance. It shows floats, a real power with ** for
% the square root, abs/1, and goal checks with a tolerance.

constant(pi, 3.141592653589793).
experiment(pendulum1, length_m, 1.0).
experiment(pendulum1, gravity_m_s2, 9.869604401089358).
limit(pendulum1, target_period_s, 2.0).
limit(pendulum1, tolerance_s, 0.01).

% The small-angle period, 2 pi sqrt(L / g).
period(Experiment, Period) :-
    experiment(Experiment, length_m, Length),
    experiment(Experiment, gravity_m_s2, Gravity),
    Ratio is Length / Gravity,
    Root is Ratio ** 0.5,
    constant(pi, Pi),
    TwoPi is 2.0 * Pi,
    Period is TwoPi * Root.

period_error(Experiment, Error) :-
    period(Experiment, Period),
    limit(Experiment, target_period_s, Target),
    RawError is Period - Target,
    Error is abs(RawError).

within_period_tolerance(Experiment) :-
    period_error(Experiment, Error),
    limit(Experiment, tolerance_s, Tolerance),
    Error < Tolerance.

% The answers, named with their units.
period_s(Experiment, Period) :-
    period(Experiment, Period).

periodError_s(Experiment, Error) :-
    period_error(Experiment, Error).

status(Experiment, within_period_tolerance) :-
    within_period_tolerance(Experiment).

reason(Experiment, "small-angle period matches the two-second target") :-
    within_period_tolerance(Experiment).

?- period_s(Experiment, Period).
?- periodError_s(Experiment, Error).
?- status(Experiment, Status).
?- reason(Experiment, Reason).
?- check((period(pendulum1, T), abs(T - 2) < 1.0e-12)).
?- check(within_period_tolerance(pendulum1)).
?- check((period_error(pendulum1, E), E < 0.01)).
