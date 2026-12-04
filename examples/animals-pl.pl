% Milo and Luna are cats, and every cat is an animal; nothing says whether
% Milo is a dog.
%
% eyemind concludes that Milo and Luna are animals and finds no answer for
% Milo being a dog: with no fact or rule for it, the call fails. The goal
% checks confirm both animals, their count and the failed dog call. It shows
% a rule over facts, a count with aggregate_all, and negation as failure,
% which says only that the dog fact cannot be derived, not that Milo is not a
% dog.

is_a(milo, cat).
is_a(luna, cat).

% Every cat is an animal.
is_a(Animal, animal) :-
    is_a(Animal, cat).

?- is_a(Who, animal).
?- is_a(milo, animal).
?- is_a(milo, dog).
?- check(is_a(milo, animal)).
?- check(is_a(luna, animal)).
?- check(aggregate_all(count, is_a(Subject, animal), 2)).
?- check(\+ is_a(milo, dog)).
