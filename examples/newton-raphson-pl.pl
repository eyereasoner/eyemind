% Newton-Raphson iteration approximates the roots of x^2 - 2, log(x) - 1 and
% sin(x). Each step replaces a trial value x by x - f(x)/f'(x), with the
% function and derivative selected by their number, and stops once abs(f(x))
% is below the tolerance.
%
% eyemind gives, rounded to fourteen decimal places, 1.4142135623731 from
% the start 1.0, 2.71828182845905 from 2.0 and 3.14159265358979 from 3.0, and
% the goal checks confirm the unrounded roots lie within 1e-14 of sqrt(2), e
% and pi. It shows tabled recursion over floats, each step demanding the
% next. Other starts may fail or not converge; there is no iteration limit.
%
% See https://en.wikipedia.org/wiki/Newton%27s_method

f(1, X, Y) :- Y is X * X - 2.
f(2, X, Y) :- Y is log(X) - 1.
f(3, X, Y) :- Y is sin(X).

% The derivatives of the functions.
fd(1, X, Y) :- Y is 2 * X.
fd(2, X, Y) :- Y is 1 / X.
fd(3, X, Y) :- Y is cos(X).

% findRoot([Number, Start, Tolerance], Root): the first clause is the
% stopping test, the second the next iteration.
:- table findRoot/2, rounded_root/2.
findRoot([N, X, Tolerance], X) :-
    f(N, X, FX),
    abs(FX) < Tolerance.
findRoot([N, X, Tolerance], Root) :-
    f(N, X, FX),
    abs(FX) >= Tolerance,
    fd(N, X, FDX),
    NewX is X - FX / FDX,
    findRoot([N, NewX, Tolerance], Root).

% Round displayed roots to fourteen decimal places; the checks use the
% unrounded values. The last bit of a float from log, sin or cos may differ
% between hosts.
rounded_root(Inputs, Root) :-
    findRoot(Inputs, Raw),
    Root is round(Raw * 100000000000000) / 100000000000000.

?- rounded_root([1, 1.0, 1.0e-15], Root).
?- rounded_root([2, 2.0, 1.0e-15], Root).
?- rounded_root([3, 3.0, 1.0e-15], Root).
?- check((findRoot([1, 1.0, 1.0e-15], Root), abs(Root - sqrt(2)) < 1.0e-14)).
?- check((findRoot([2, 2.0, 1.0e-15], Root), abs(Root - e) < 1.0e-14)).
?- check((findRoot([3, 3.0, 1.0e-15], Root), abs(Root - pi) < 1.0e-14)).
?- check((findRoot([1, 1.0, 1.0e-15], Root), f(1, Root, Residual), abs(Residual) < 1.0e-15)).
