% A list-maximum rule has a fault: when the head is larger than the maximum
% of the rest, it keeps the smaller candidate instead of the larger one.
%
% The faulty rule gives 1 for [1,5,3] and 3 for [5,3], but 3 for [3]: the
% base case is right and the fault already shows in a two-element list, the
% smallest call that goes wrong. The corrected rule gives 5, which an
% aggregate confirms as the maximum of the sample values. It shows tabled
% recursion over lists, guarded clauses for each comparison branch, an
% aggregate max and a negated goal check.

:- table buggy_list_max/2, fixed_list_max/2.

% The second clause is the fault: it keeps Before when X is larger.
buggy_list_max([X], X).
buggy_list_max([X | Rest], M) :- buggy_list_max(Rest, Before), X > Before, M = Before.
buggy_list_max([X | Rest], X) :- buggy_list_max(Rest, Before), X =< Before.
fixed_list_max([X], X).
fixed_list_max([X | Rest], X) :- fixed_list_max(Rest, Before), X > Before.
fixed_list_max([X | Rest], Before) :- fixed_list_max(Rest, Before), X =< Before.

sample_value(1).
sample_value(5).
sample_value(3).

% Calling the faulty rule on shorter and shorter suffixes localizes the
% fault: the whole list and the pair are wrong, the base case is right.
answer(Whole, Pair, Base, Fixed) :-
    buggy_list_max([1, 5, 3], Whole), buggy_list_max([5, 3], Pair),
    buggy_list_max([3], Base), fixed_list_max([1, 5, 3], Fixed).

?- answer(WholeList, TwoElements, BaseCase, Fixed).
?- check(answer(1, 3, 3, 5)).
?- check((fixed_list_max([1, 5, 3], M), aggregate_all(max(Value), sample_value(Value), M))).
?- check(fixed_list_max([3, 3], 3)).
?- check(\+ fixed_list_max([1, 5, 3], 1)).
