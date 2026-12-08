% A ranger spots a child, and the report leaves it unclear who has the
% binoculars. The grammar gives the whole sentence two distinct trees, one
% for an instrument and one for a modifier on the child.
% This shows structural ambiguity in definite clause grammars, as described
% by Pereira and Warren and taught in Sterling and Shapiro's The Art of Prolog.
% Hindle and Rooth discuss the classic telescope version of this ambiguity.

utterance(ambiguous, [the, ranger, spots, the, child, with, the, binoculars]).
utterance(plain, [the, ranger, spots, the, child]).
utterance(incomplete, [the, ranger, spots, the, child, with, the]).

reading(Name, Tree) :- utterance(Name, Words), phrase(sentence(Tree), Words).

% A sentence joins the observer to an action. The phrase starting with
% "with" can belong to that action or to the noun phrase naming its target.
sentence(scene(Observer, Action)) --> noun(Observer), action(Action).

action(spots(Target)) --> [spots], target(Target).
action(using(spots(Target), Instrument)) --> [spots], noun(Target), with_phrase(Instrument).

target(Name) --> noun(Name).
target(with(Name, Item)) --> noun(Name), with_phrase(Item).

noun(ranger) --> [the, ranger].
noun(child) --> [the, child].
with_phrase(binoculars) --> [with, the, binoculars].

?- reading(ambiguous, Tree).
?- reading(plain, Tree).
?- reading(incomplete, Tree).

?- check(reading(ambiguous, scene(ranger, using(spots(child), binoculars)))).
?- check(reading(ambiguous, scene(ranger, spots(with(child, binoculars))))).
?- check(\+ reading(incomplete, _)).
