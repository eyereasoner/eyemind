% The continued fraction [1; 2, 2, 2, ...] of the square root of two has the
% convergents 1/1, 3/2, 7/5, 17/12, ...: each new numerator and denominator
% is twice the one before plus the one before that.
%
% eyemind gives the convergents 8119/5741 at index 10 and 665857/470832 at
% index 15, counting 1/1 as index 0, the sum 13859 of the numerators up to
% index 10, and confirms that P*P - 2*Q*Q is -1 or 1 at every index up to 15.
% It shows tabled, demand-driven recursion over exact integers, and
% aggregate_all over a range: no float approximation is needed.

:- table in_range/3, pell_error/2.

in_range(Low, High, Low) :- Low =< High.
in_range(Low, High, Value) :-
    Low < High,
    Next is Low + 1,
    in_range(Next, High, Value).

% Each call demands the two convergents before it, which every later call
% reuses.
:- table conv/3.

conv(0, 1, 1).
conv(1, 3, 2).
conv(N, P, Q) :-
    N > 1,
    N1 is N - 1,
    N2 is N - 2,
    conv(N1, P1, Q1),
    conv(N2, P2, Q2),
    TwiceP1 is 2 * P1,
    P is TwiceP1 + P2,
    TwiceQ1 is 2 * Q1,
    Q is TwiceQ1 + Q2.

% P/Q solves Pell's equation P^2 - 2 Q^2 = +-1, so the error alternates.
pell_error(N, Error) :-
    conv(N, P, Q),
    P2 is P * P,
    Q2 is Q * Q,
    TwiceQ2 is 2 * Q2,
    Error is P2 - TwiceQ2.

convergent_answer(convergent_10, fraction(P, Q)) :- conv(10, P, Q).
convergent_answer(convergent_15, fraction(P, Q)) :- conv(15, P, Q).
convergent_answer(pell_error_15, Error) :- pell_error(15, Error).
convergent_answer(numerator_sum_0_to_10, Sum) :-
    aggregate_all(sum(P), (in_range(0, 10, N), conv(N, P, _)), Sum).

?- convergent_answer(Kind, Value).
?- check(conv(0, 1, 1)).
?- check(conv(3, 17, 12)).
?- check(conv(10, 8119, 5741)).
?- check(pell_error(0, -1)).
?- check(pell_error(15, 1)).
?- check(aggregate_all(count, (in_range(0, 15, N), pell_error(N, E), abs(E) =:= 1), 16)).
