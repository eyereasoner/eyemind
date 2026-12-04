% A Kripke model for intuitionistic logic: information grows from root
% through left and right to both. Proposition p becomes known on the left
% and q on the right, and what is known stays known in every later world.
% An implication holds at a world only when every later world that forces
% its premise also forces its conclusion, and a negation is an implication
% to bottom.
%
% eyemind finds that p is forced at both, and that at root p implies p or q
% and the double negation of p or q are forced, while p or q and excluded
% middle, p or not p, are not. It shows Boolean values computed by ordinary
% rules and a list of later worlds folded over by recursion, so the
% semantics needs no recursive negation; the evaluation is tabled.

:- table evaluate/3, implications/4.

world(root).
world(left).
world(right).
world(both).
proposition(p).
proposition(q).
step(root, left).
step(root, right).
step(left, both).
step(right, both).
base(left, p).
base(right, q).

% leq(W, V): V is W or a world after it.
leq(W, W) :- world(W).
leq(From, To) :- step(From, Mid), leq(Mid, To).

% Knowledge persists upward: an atom known earlier is known now.
known(W, P) :- leq(Earlier, W), base(Earlier, P).
atomic_value(W, P, true) :- known(W, P).
atomic_value(W, P, false) :- world(W), proposition(P), \+ known(W, P).
future_worlds(W, Worlds) :- world(W), aggregate_all(list(Future), leq(W, Future), Worlds).

bool_and(true, true, true).
bool_and(true, false, false).
bool_and(false, true, false).
bool_and(false, false, false).
bool_or(true, true, true).
bool_or(true, false, true).
bool_or(false, true, true).
bool_or(false, false, false).

bool_implies(true, true, true).
bool_implies(true, false, false).
bool_implies(false, true, true).
bool_implies(false, false, true).

% Each formula evaluates to true or false at a world, so a formula that is
% not forced is decided by a false value rather than by negation.
evaluate(W, bottom, false) :- world(W).
evaluate(W, atom(P), Value) :- atomic_value(W, P, Value).
evaluate(W, and(A, B), Value) :-
    evaluate(W, A, AV), evaluate(W, B, BV), bool_and(AV, BV, Value).
evaluate(W, or(A, B), Value) :-
    evaluate(W, A, AV), evaluate(W, B, BV), bool_or(AV, BV, Value).
evaluate(W, implies(A, B), Value) :-
    future_worlds(W, Worlds), implications(Worlds, A, B, Value).
evaluate(W, neg(F), Value) :- evaluate(W, implies(F, bottom), Value).

% An implication is the conjunction of its classical value at every later
% world.
implications([], _, _, true).
implications([W | Rest], A, B, Value) :-
    evaluate(W, A, AV), evaluate(W, B, BV), bool_implies(AV, BV, Head),
    implications(Rest, A, B, Tail), bool_and(Head, Tail, Value).

formula(monotone_p_reaches_both, both, atom(p)).
formula(constructive_case_analysis, root, implies(atom(p), or(atom(p), atom(q)))).
formula(double_negated_branch_information, root, neg(neg(or(atom(p), atom(q))))).
formula(root_does_not_decide_branch, root, or(atom(p), atom(q))).
formula(excluded_middle_not_forced, root, or(atom(p), neg(atom(p)))).
intuitionistic_result(Name, W, F, Value) :- formula(Name, W, F), evaluate(W, F, Value).

?- intuitionistic_result(Name, World, Formula, Value).
?- check(evaluate(both, atom(p), true)).
?- check(evaluate(both, atom(q), true)).
?- check(evaluate(root, implies(atom(p), or(atom(p), atom(q))), true)).
?- check(evaluate(root, neg(neg(or(atom(p), atom(q)))), true)).
?- check(evaluate(root, or(atom(p), atom(q)), false)).
?- check(evaluate(root, or(atom(p), neg(atom(p))), false)).
?- check(aggregate_all(count, intuitionistic_result(Name, W, F, true), 3)).
?- check(aggregate_all(count, intuitionistic_result(Name, W, F, false), 2)).
