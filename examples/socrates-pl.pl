% Socrates is a human, and the class of humans is a subclass of the mortals.
%
% A rule that follows the class hierarchy concludes that Socrates is mortal,
% as the Logic Script, Notation3 and SPARQL 1.2 RL versions conclude. The
% query asks for every class membership, and a goal check confirms the one in
% question. It shows the smallest Prolog program: facts, a rule that runs
% forward, a query and a goal check.

type(socrates, human).
subclass_of(human, mortal).

% The rule binds its head from its body, so it runs forward.
type(S, B) :- type(S, A), subclass_of(A, B).

?- type(X, Y).
?- check(type(socrates, mortal)).
