% A request carries the attributes A, B and C, and asks for PolicyX, which
% needs all of A and B, at least one of C, and none of D.
%
% PolicyX accepts the request: each of its three tests passes, and goal
% checks confirm each test, that exactly three pass, and that no required
% attribute is missing and no forbidden one present. It shows negation as
% failure over helper predicates, and an aggregate count.

policy(test1, 'PolicyX').
has(test1, 'A').
has(test1, 'B').
has(test1, 'C').
policy('PolicyX').
allOf('PolicyX', 'A').
allOf('PolicyX', 'B').
anyOf('PolicyX', 'C').
noneOf('PolicyX', 'D').

% A helper records a missing required attribute. Negation then tests one
% completed, ground policy rather than a nested negative conjunction.
missing_all(Policy) :-
    policy(Request, Policy),
    policy(Policy),
    allOf(Policy, Attribute),
    \+ has(Request, Attribute).
matched_any(Policy) :-
    policy(Request, Policy),
    policy(Policy),
    anyOf(Policy, Attribute),
    has(Request, Attribute).
matched_none(Policy) :-
    policy(Request, Policy),
    policy(Policy),
    noneOf(Policy, Attribute),
    has(Request, Attribute).

% Each test passes on its own; the all-of and none-of tests pass when
% their helper finds nothing.
pass(Policy, allOfTest) :-
    policy(Policy),
    \+ missing_all(Policy).
pass(Policy, anyOfTest) :-
    policy(Policy),
    matched_any(Policy).
pass(Policy, noneOfTest) :-
    policy(Policy),
    \+ matched_none(Policy).
accepted(Policy) :-
    policy(Policy),
    pass(Policy, allOfTest),
    pass(Policy, anyOfTest),
    pass(Policy, noneOfTest).

?- accepted(Policy).
?- pass('PolicyX', Test).
?- check(accepted('PolicyX')).
?- check(pass('PolicyX', allOfTest)).
?- check(pass('PolicyX', anyOfTest)).
?- check(pass('PolicyX', noneOfTest)).
?- check(aggregate_all(count, pass('PolicyX', Test), 3)).
?- check(\+ missing_all('PolicyX')).
?- check(\+ matched_none('PolicyX')).
