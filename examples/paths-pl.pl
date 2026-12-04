% Ada follows Ben, Ben follows Cara, and Cara follows Ada: a cycle of three.
% Every follows link is a direct reaches link, and a second rule extends a
% known route by one link only when that link ends at Ada.
%
% eyemind finds that Ben and Cara reach Ada; Ben's route goes through Cara.
% The restricted rule does not compute every path through the cycle: it
% does not conclude that Ada reaches Ada. It shows a recursive rule whose
% head has a constant, and goal checks with negation.

follows(ada, ben).
follows(ben, cara).
follows(cara, ada).

reaches(From, To) :-
    follows(From, To).

% Only routes that end at Ada are extended, and only by a link to Ada, so
% the route ada-ben-cara is never followed back to Ada.
reaches(From, ada) :-
    reaches(From, Via),
    follows(Via, ada).

?- reaches(Who, ada).
?- reaches(ben, ada).
?- check((\+ (reaches(ada, ada)))).
?- check((reaches(ben, ada))).
?- check((reaches(cara, ada))).
?- check((reaches(ben, cara))).
