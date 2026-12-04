% S3 is the group of the six ways to rearrange three objects. A permutation
% lists where 1, 2 and 3 go, and the product P*Q applies Q first and then P.
% The subgroup H holds the identity and the swap of 1 and 2.
%
% eyemind finds the three left cosets of H, each with two members, so
% lagrange(6, 2, 3) holds: 6 = 2 * 3. It also finds permutations whose left
% and right cosets differ, so H is not normal, and goal checks confirm the
% group laws on this finite table. It shows tabled list patterns, negation,
% the standard order with @<, and aggregate_all counts.

:- table apply/3, compose/3.

element(e,    [1, 2, 3]).
element(t12,  [2, 1, 3]).
element(t13,  [3, 2, 1]).
element(t23,  [1, 3, 2]).
element(c123, [2, 3, 1]).
element(c132, [3, 1, 2]).
subgroup(e).
subgroup(t12).

% compose(P, Q, R) looks up the image under P of each image under Q.
apply([A, _, _], 1, A).
apply([_, B, _], 2, B).
apply([_, _, C], 3, C).
compose(P, [A, B, C], [X, Y, Z]) :- apply(P, A, X), apply(P, B, Y), apply(P, C, Z).
product(P, Q, R) :- element(P, ImagesP), element(Q, ImagesQ), compose(ImagesP, ImagesQ, ImagesR), element(R, ImagesR).
inverse(P, Q) :- product(P, Q, e), product(Q, P, e).
left_member(P, Member) :- element(P, _), subgroup(H), product(P, H, Member).
right_member(P, Member) :- element(P, _), subgroup(H), product(H, P, Member).

% A coset is named after its least member in the standard order: P names
% its coset when no member of P*H comes before P.
smaller_left_member(P) :- left_member(P, Member), Member @< P.
left_coset(P, Member) :- left_member(P, Member), \+ smaller_left_member(P).
representative(P) :- left_coset(P, _).
covered(Member) :- left_coset(_, Member).
cosets_overlap :- left_coset(P, Member), left_coset(Q, Member), P \= Q.
normality_counterexample(P, Member) :- left_member(P, Member), \+ right_member(P, Member).

% The failures look for counterexamples to the group laws; checks confirm
% there are none.
associativity_failure :-
  product(P, Q, PQ), product(PQ, R, Left), product(Q, R, QR), product(P, QR, Right), Left \= Right.
identity_failure :- element(P, _), product(e, P, Left), Left \= P.
identity_failure :- element(P, _), product(P, e, Right), Right \= P.
subgroup_closure_failure :- subgroup(P), subgroup(Q), product(P, Q, R), \+ subgroup(R).

% Lagrange's theorem: the group's order is the subgroup's order times the
% number of cosets.
lagrange(Order, SubgroupOrder, Index) :-
  aggregate_all(count, element(P, Images), Order),
  aggregate_all(count, subgroup(P), SubgroupOrder),
  aggregate_all(count, representative(P), Index),
  Order =:= SubgroupOrder * Index.

?- left_coset(Representative, Member).
?- lagrange(Order, SubgroupOrder, Index).
?- normality_counterexample(Permutation, Member).

?- check(lagrange(6, 2, 3)).
?- check(aggregate_all(count, product(P, Q, R), 36)).
?- check(aggregate_all(count, inverse(P, Q), 6)).
?- check(aggregate_all(count, covered(P), 6)).
?- check(aggregate_all(count, left_coset(P, Member), 6)).
?- check(\+ cosets_overlap).
?- check(\+ associativity_failure).
?- check(\+ identity_failure).
?- check(\+ subgroup_closure_failure).
?- check(normality_counterexample(c123, t13)).
?- check(product(c123, c132, e)).
