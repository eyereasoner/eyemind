% Euler's totient phi(N) counts the integers from 1 through N whose greatest
% common divisor with N is 1, and the summatory totient adds phi(1) through
% phi(N).
%
% eyemind finds phi(36) = 12, phi(97) = 96, phi(84) = 24 and the sum of
% phi(1) through phi(30), 278, and goal checks confirm them and
% gcd(84, 30) = 6. It shows Euclid's remainder algorithm as a tabled
% recursion, a generated integer range, and aggregate_all count and sum,
% with exact integers.

:- table in_range/3, totient/2, coprime_upto/2, summatory_totient/2.

in_range(Low, High, Low) :- Low =< High.
in_range(Low, High, Value) :-
    Low < High, Next is Low + 1, in_range(Next, High, Value).

% Euclid: gcd(A, B) = gcd(B, A mod B), until the remainder is 0.
:- table gcd/3.

gcd(A, 0, A) :- (A >= 0).
gcd(A, B, G) :-
  (B > 0),
  (R is A mod B),
  gcd(B, R, G).

coprime_upto(N, K) :-
  in_range(1, N, K),
  gcd(N, K, 1).

% The count binds N first, so each totient counts its own coprimes.
totient(N, Count) :-
  (N > 0),
  aggregate_all(count, coprime_upto(N, _k), Count).

summatory_totient(Limit, Sum) :-
  aggregate_all(sum(Phi), (in_range(1, Limit, N), totient(N, Phi)), Sum).

totient_answer(phi_36, Phi) :- totient(36, Phi).
totient_answer(phi_97, Phi) :- totient(97, Phi).
totient_answer(coprime_count_84, Count) :- totient(84, Count).
totient_answer(summatory_phi_30, Sum) :- summatory_totient(30, Sum).

?- totient_answer(Kind, Count).

?- check(totient(1, 1)).
?- check(totient(36, 12)).
?- check(totient(97, 96)).
?- check(totient(84, 24)).
?- check(summatory_totient(30, 278)).
?- check(gcd(84, 30, 6)).
