% Socrates is a human, and every human is mortal, written as RDF-shaped
% triples whose subjects and objects are full IRIs.
%
% eyemind concludes that Socrates is of type Mortal. It shows a relation
% of triples in which a rule carries class membership along a subclass link,
% with a head that shares its predicate with the facts. The triples are
% ordinary Prolog facts, not Turtle.

triple('https://example.org/Socrates', type, 'https://example.org/Human').
triple('https://example.org/Human', subclass, 'https://example.org/Mortal').

% A member of a class is a member of each of its superclasses.
triple(Thing, type, Superclass) :-
    triple(Thing, type, Class),
    triple(Class, subclass, Superclass).

?- triple(Who, type, 'https://example.org/Mortal').
