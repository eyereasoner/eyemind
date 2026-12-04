% The Padovan sequence starts with P(0) = 0, P(1) = 1 and P(2) = 1, and
% continues with P(n) = P(n-2) + P(n-3). The ratios of neighbouring terms
% approach the plastic constant, about 1.324718.
% See https://en.wikipedia.org/wiki/Padovan_sequence
%
% eyemind computes P(1) to P(5), P(91) and the 35-digit P(283) exactly, and
% the ratio P(n+1)/P(n) for n = 1, 10, 100 and 283, which reaches
% 1.324717957244746 as a float. Goal checks confirm the recurrence at
% n = 283 and the ratio within 1.0e-14. It shows a tabled, demand-driven
% recursion with an accumulator, exact integers and float division.

:- table padovan/2, padovan/5, plastic_ratio/2.

padovan(A, B) :-
    padovan(A, 0, 1, 1, B).

% padovan(N, X, Y, Z, V) carries three consecutive terms X, Y, Z and counts
% N down: one step shifts them to Y, Z, X + Y, which is the recurrence.
padovan(0, A, _, _, A).
padovan(1, _, A, _, A).
padovan(2, _, _, A, A).
padovan(A, B, C, D, E) :-
    A > 2,
    F is A-1,
    G is B+C,
    padovan(F, C, D, G, E).

% The exact terms are divided as floats.
plastic_ratio(A, B) :-
    padovan(A, C),
    D is A+1,
    padovan(D, E),
    B is E/C.

?- padovan(1, Value).
?- padovan(2, Value).
?- padovan(3, Value).
?- padovan(4, Value).
?- padovan(5, Value).
?- padovan(91, Value).
?- padovan(283, Value).
?- plastic_ratio(1, Ratio).
?- plastic_ratio(10, Ratio).
?- plastic_ratio(100, Ratio).
?- plastic_ratio(283, Ratio).

?- check(padovan(0, 0)).
?- check(padovan(5, 2)).
?- check(padovan(91, 70748973084)).
?- check(padovan(283, 19834325738278984504790864536272129)).
?- check((padovan(283, Value), padovan(281, A), padovan(280, B), Value =:= A + B)).
?- check((plastic_ratio(283, Ratio), abs(Ratio - 1.324717957244746) < 1.0e-14)).
