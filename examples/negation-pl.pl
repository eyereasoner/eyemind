% Players can join a game when nothing in the program says they need rest.
% Luna is listed as tired, and a rule says a tired player needs rest.
%
% eyemind finds Milo and Rex ready and eager, and Luna neither: two ready
% players. It shows negation as failure with \+, decided only after the
% rules it depends on have finished, whatever their order in the file. A
% missing fact is absent within this program, not a statement about the
% world.

is_a(milo, player).
is_a(luna, player).
is_a(rex, player).
is_a(luna, 'tired-player').

% The ready rule comes before the rest rule it negates; stratification
% still completes needs/2 first.
is_a(Player, 'ready-player') :-
    is_a(Player, player),
    \+ (needs(Player, rest)).
needs(Player, rest) :-
    is_a(Player, 'tired-player').
is_a(Player, 'eager-player') :-
    is_a(Player, player),
    \+ (is_a(Player, 'tired-player')).

?- is_a(Who, 'ready-player').
?- is_a(Who, 'eager-player').
?- \+ (needs(milo, rest)).
?- \+ (needs(luna, rest)).
?- aggregate_all(count, is_a(Subject, 'ready-player'), Result).
?- check((is_a(milo, 'ready-player'))).
?- check((is_a(rex, 'ready-player'))).
?- check((\+ (is_a(luna, 'ready-player')))).
?- check((needs(luna, rest))).
?- check((\+ (needs(milo, rest)))).
?- check((aggregate_all(count, is_a(Subject, 'ready-player'), 2))).
