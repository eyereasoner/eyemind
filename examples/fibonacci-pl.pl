% The Fibonacci numbers start with 0 and 1, and each next one is the sum of
% the two before it.
%
% The queries compute F(10), F(100) and F(300) exactly, and a goal check
% confirms Cassini's identity, F(n+1) F(n-1) - F(n)^2 = (-1)^n, at n = 300.
% It shows a tabled, demand-driven predicate: each call is answered once, so
% the recursion takes time linear in the index.

:- table fibonacci/2.
fibonacci(0, 0).
fibonacci(1, 1).

% The rule needs its call's index, and its two calls demand the two
% smaller indexes, whose answers every later call reuses.
fibonacci(N, F) :-
    N > 1,
    A is N - 1,
    fibonacci(A, X),
    B is N - 2,
    fibonacci(B, Y),
    F is X + Y.

% Cassini's identity at the index N, with exact integers.
cassini(N) :-
    Before is N - 1,
    After is N + 1,
    fibonacci(Before, P),
    fibonacci(N, F),
    fibonacci(After, Q),
    Q * P - F * F =:= (-1) ^ N.

?- fibonacci(10, F).
?- fibonacci(100, F).
?- fibonacci(300, F).
?- check(cassini(300)).
