% Milo likes Luna, and Luna is a cat. In this program a friend is someone who
% likes a cat.
%
% eyemind concludes that Milo is a friend, and the goal checks confirm that
% he is the only one and that Luna is not: no rule makes the relation
% mutual. It shows a rule whose head shares its predicate with a fact,
% queries with a variable in either position, an aggregate count and a
% negated check.

likes(milo, luna).
is_a(luna, cat).

% Someone who likes a cat is a friend.
is_a(Person, friend) :-
    likes(Person, Friend),
    is_a(Friend, cat).

?- is_a(Who, friend).
?- likes(Who, luna).
?- likes(milo, What).
?- check((is_a(milo, friend))).
?- check((aggregate_all(count, is_a(Subject, friend), 1))).
?- check((\+ (is_a(luna, friend)))).
