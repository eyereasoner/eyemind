% Two 2-by-2 integer matrices, A and B, are multiplied in both orders. The
% term m(A, B, C, D) holds the rows [A, B] and [C, D].
%
% eyemind finds A*B = m(7, 2, 3, 1) and B*A = m(1, 2, 3, 7), so matrix
% multiplication depends on order, and their difference, the commutator
% A*B - B*A, is m(6, 0, 0, -6). It shows exact integer arithmetic with is/2
% and tabled predicates over compound terms.

matrix(a, m(1, 2, 0, 1)).
matrix(b, m(1, 0, 3, 1)).

:- table multiply/3, commutator/3.

% Each entry is a row of the left matrix times a column of the right one.
multiply(m(A, B, C, D), m(E, F, G, H), m(I, J, K, L)) :-
  I is A*E + B*G,
  J is A*F + B*H,
  K is C*E + D*G,
  L is C*F + D*H.

commutator(A, B, m(I, J, K, L)) :-
  multiply(A, B, m(P, Q, R, S)),
  multiply(B, A, m(T, U, V, W)),
  I is P-T, J is Q-U, K is R-V, L is S-W.

product(Left, Right, Product) :-
  matrix(Left, A), matrix(Right, B), multiply(A, B, Product).

?- product(a, b, Product).
?- product(b, a, Product).
?- matrix(a, A), matrix(b, B), commutator(A, B, Difference).
?- check(product(a, b, m(7, 2, 3, 1))).
?- check(product(b, a, m(1, 2, 3, 7))).
?- check((product(a, b, AB), product(b, a, BA), AB \= BA)).
?- check((matrix(a, A), multiply(A, m(1, 0, 0, 1), A))).
?- check((matrix(a, A), matrix(b, B), commutator(A, B, m(6, 0, 0, -6)))).
