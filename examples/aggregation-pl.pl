% Three players, Milo, Luna and Rex, have scores of 7, 7 and 10; Luna's score
% is stated twice. Every player is also a team member.
%
% eyemind counts 3 players and 3 team members, sums the scores to 24, and
% finds the minimum 7 and the maximum 10. It shows aggregate_all with count,
% sum, min and max under set semantics: the repeated fact is one fact, while
% Milo's and Luna's equal scores still count apart, as different solutions.

is_a(milo, player).
is_a(luna, player).
is_a(rex, player).
score(milo, 7).
score(luna, 7).
score(rex, 10).
score(luna, 7).

% Team members are derived, so the second count rests on a rule.
is_a(Player, 'team-member') :-
    is_a(Player, player).

?- aggregate_all(count, is_a(Subject, player), Result).
?- aggregate_all(count, is_a(Subject, 'team-member'), Result).

% The sum is over the distinct solutions score(Subject, Value): the
% duplicate Luna fact adds nothing, but Milo's 7 and Luna's 7 both count.
?- aggregate_all(sum(Value), score(Subject, Value), Result).
?- aggregate_all(min(Value), score(Subject, Value), Result).
?- aggregate_all(max(Value), score(Subject, Value), Result).

?- check((aggregate_all(count, is_a(Subject, player), 3))).
?- check((aggregate_all(count, is_a(Subject, 'team-member'), 3))).
?- check((aggregate_all(sum(Value), score(Subject, Value), 24))).
?- check((aggregate_all(min(Value), score(Subject, Value), 7))).
?- check((aggregate_all(max(Value), score(Subject, Value), 10))).
