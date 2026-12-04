% A farmer must take a wolf, a goat and a cabbage across a river in a boat
% that holds the farmer and at most one of them; the wolf must never be left
% alone with the goat, nor the goat with the cabbage.
%
% The shortest plans take seven crossings, and there are two, which differ
% in whether the wolf or the cabbage crosses first. It shows a search with
% a negation as its loop check and a minimum aggregate over the routes.

:- table move/3, member/2, crossings/6.

side(west).
side(east).
change(west, east).
change(east, west).

% A state gives the banks of the farmer, wolf, goat and cabbage, in that
% order. The wolf eats the goat, and the goat the cabbage, on a bank the
% farmer is not on.
unsafe(state(Person, Wolf, Goat, Cabbage)) :-
    side(Person), side(Wolf), side(Goat), side(Cabbage),
    Wolf = Goat, Person \= Goat.
unsafe(state(Person, Wolf, Goat, Cabbage)) :-
    side(Person), side(Wolf), side(Goat), side(Cabbage),
    Goat = Cabbage, Person \= Goat.
safe(state(Person, Wolf, Goat, Cabbage)) :-
    side(Person), side(Wolf), side(Goat), side(Cabbage),
    \+ unsafe(state(Person, Wolf, Goat, Cabbage)).

move(state(X, X, G, C), wolf, state(Y, Y, G, C)) :- change(X, Y).
move(state(X, W, X, C), goat, state(Y, W, Y, C)) :- change(X, Y).
move(state(X, W, G, X), cabbage, state(Y, W, G, Y)) :- change(X, Y).
move(state(X, W, G, C), nothing, state(Y, W, G, C)) :- change(X, Y).
crossing(From, Item, To) :- safe(From), move(From, Item, To), safe(To).

% A route visits no state twice: the negation of member/2 decides that,
% within the recursion that demands it.
member(X, [X | _]).
member(X, [_ | Rest]) :- member(X, Rest).
crossings(Goal, Goal, _, [Goal], [], 0).
crossings(State, Goal, Visited, [State | States], [Item | Moves], Cost) :-
    State \= Goal, crossing(State, Item, Next), \+ member(Next, Visited),
    crossings(Next, Goal, [Next | Visited], States, Moves, Before),
    Cost is Before + 1.
route(States, Moves, Cost) :-
    crossings(state(west, west, west, west), state(east, east, east, east),
        [state(west, west, west, west)], States, Moves, Cost).
% The shortest routes: the least cost, then every route of that cost.
solution(Moves, Cost) :-
    aggregate_all(min(Value), route(States, Items, Value), Cost),
    route(Path, Moves, Cost).

?- solution(Moves, Cost).
?- check(aggregate_all(count, safe(State), 10)).
?- check(\+ crossing(state(west, west, west, west), nothing, state(east, west, west, west))).
