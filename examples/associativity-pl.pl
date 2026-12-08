% Two operation tables on e, a and b differ at a combined with a.
% Both are complete, have identity e and commute, but only the cyclic table
% associates. In the changed table, (a*a)*b gives e and a*(a*b) gives a.
% The rules find concrete counterexamples before confirming a law. Cayley's
% 1854 paper on groups uses tables like the cyclic one to record products.

table_name(cyclic).
table_name(changed).

column(e, 0).
column(a, 1).
column(b, 2).

% The entries of every row use column order e, a, b.
row(cyclic, e, [e, a, b]).
row(cyclic, a, [a, b, e]).
row(cyclic, b, [b, e, a]).

row(changed, e, [e, a, b]).
row(changed, a, [a, a, e]).
row(changed, b, [b, e, a]).

product(Table, Left, Right, Value) :-
    column(Left, _),
    row(Table, Left, Row),
    column(Right, Position),
    nth0(Position, Row, Value).

% Each pair must have exactly one distinct value in the carrier set.
cell(Table, Left, Right) :-
    aggregate_all(list(Value), product(Table, Left, Right, Value), [Only]),
    column(Only, _).

complete(Table) :-
    table_name(Table),
    forall((column(Left, _), column(Right, _)), cell(Table, Left, Right)).

identity(Table, Id) :-
    complete(Table),
    column(Id, _),
    forall(column(A, _), (product(Table, Id, A, A), product(Table, A, Id, A))).

commutative(Table) :-
    complete(Table),
    forall(product(Table, A, B, Value), product(Table, B, A, Value)).

% Each grouping reads two cells. Keep the triple and both results when
% the two lookups disagree.
associativity_failure(Table, A, B, C, Left, Right) :-
    product(Table, A, B, AB), product(Table, AB, C, Left),
    product(Table, B, C, BC), product(Table, A, BC, Right),
    Left \= Right.

associative(Table) :-
    complete(Table),
    \+ associativity_failure(Table, _, _, _, _, _).

?- complete(Table).
?- identity(Table, Id).
?- commutative(Table).
?- associative(Table).
?- associativity_failure(changed, A, B, C, Left, Right).

?- check(associativity_failure(changed, a, a, b, e, a)).
?- check(\+ associative(changed)).
?- check(associative(cyclic)).
