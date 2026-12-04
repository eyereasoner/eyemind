% A six-vertex undirected graph has eleven edges. A Hamiltonian path visits
% every vertex exactly once, following an edge at every step.
%
% eyemind counts 120 directed Hamiltonian paths; a path and its reverse
% count separately, so they are 60 routes up to reversal. A second query
% completes the path that starts v5, v1, v2, v3, v6 with v4. It shows a
% finite rule over six positions, a tabled recursive list helper with \=,
% and aggregate_all counting the whole answer set.

:- table not_member/2.

% not_member(X, List): X differs from every element of List.
not_member(_, []).
not_member(X, [Y | Rest]) :- X \= Y, not_member(X, Rest).

edge(v1, v2).
edge(v1, v3).
edge(v1, v5).
edge(v1, v6).
edge(v2, v3).
edge(v2, v4).
edge(v2, v6).
edge(v3, v4).
edge(v3, v6).
edge(v4, v5).
edge(v4, v6).

% The graph is undirected.
adjacent(V, U) :- edge(V, U).
adjacent(V, U) :- edge(U, V).

vertex(v1).
vertex(v2).
vertex(v3).
vertex(v4).
vertex(v5).
vertex(v6).

% Each new vertex is adjacent to the one before and not in the prefix.
hamiltonian_path([A, B, C, D, E, F]) :-
    vertex(A),
    vertex(B), adjacent(A, B), not_member(B, [A]),
    vertex(C), adjacent(B, C), not_member(C, [A, B]),
    vertex(D), adjacent(C, D), not_member(D, [A, B, C]),
    vertex(E), adjacent(D, E), not_member(E, [A, B, C, D]),
    vertex(F), adjacent(E, F), not_member(F, [A, B, C, D, E]).

hasHamiltonianPath(graph, true) :-
    hamiltonian_path(_).

hamiltonianPath(graph, Path) :-
    hamiltonian_path(Path).

?- aggregate_all(count, hamiltonian_path(Path), Count).
?- hamiltonian_path([v5, v1, v2, v3, v6, Last]).
?- check(aggregate_all(count, hamiltonian_path(Path), 120)).
?- check(hamiltonian_path([v5, v1, v2, v3, v6, v4])).
?- check(\+ hamiltonian_path([v1, v2, v3, v4, v5, v1])).
?- check(\+ hamiltonian_path([v1, v2, v3, v4, v6, v5])).
