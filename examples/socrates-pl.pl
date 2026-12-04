% Socrates is human, and every human is mortal.
%
% The query asks who is mortal and finds Socrates; a goal check confirms it.
% It shows the smallest Prolog program: a fact, a rule that runs forward, a
% query and a goal check.

human(socrates).

% The rule binds its head from its body, so it runs forward.
mortal(Person) :- human(Person).

?- mortal(Who).
?- check(mortal(socrates)).
