% The Nilakantha series approximates pi as 3 + 4/(2*3*4) - 4/(4*5*6) +
% 4/(6*7*8) - ..., each correction with the opposite sign.
%
% With 3, 7 and 11 corrections eyemind finds 3.145238095238,
% 3.142071817072 and 3.141736099261, and goal checks confirm that each is
% within the next correction of pi and that more terms come closer. It
% shows a tabled recursion that carries an accumulator and a sign, float
% arithmetic, the constant pi, and rounding.

:- table series/5, pi_approximation/2.

terms(3).
terms(7).
terms(11).

% series(K, Last, Accumulated, Sign, Sum) adds the corrections K through
% Last, with Sign the sign of correction K.
series(K, Last, Sum, _, Sum) :- K > Last.
series(K, Last, Accumulated, Sign, Sum) :-
    K =< Last,
    Twice is 2*K,
    Denominator is Twice*(Twice+1)*(Twice+2),
    Updated is Accumulated + Sign/Denominator,
    Opposite is -Sign, Next is K + 1,
    series(Next, Last, Updated, Opposite, Sum).

pi_approximation(Terms, Pi) :-
    Terms >= 0, series(1, Terms, 0.0, 1, Sum), Pi is 3 + 4*Sum.

% The report rounds to twelve decimal places; the checks use the
% unrounded values.
approximation(Terms, Rounded) :-
    terms(Terms), pi_approximation(Terms, Raw),
    Rounded is round(Raw*1000000000000)/1000000000000.

% For an alternating series with shrinking terms, the error is less than
% the magnitude of the next correction.
within_next_term(Terms) :-
    terms(Terms), pi_approximation(Terms, Value), Next is 2*(Terms+1),
    abs(Value-pi) < 4/(Next*(Next+1)*(Next+2)).

?- approximation(Terms, Pi).
?- check(pi_approximation(0, 3.0)).
?- check(aggregate_all(count, within_next_term(Terms), 3)).
?- check((pi_approximation(3, A), pi_approximation(7, B), pi_approximation(11, C), abs(C-pi) < abs(B-pi), abs(B-pi) < abs(A-pi))).
