% A partition of N writes it as an unordered sum of positive integers: the
% partitions of 4 are 4, 3+1, 2+2, 2+1+1 and 1+1+1+1. How many partitions
% do 12 and 15 have, how many of 16 use parts of at most 5, and what do the
% counts for 1 through 8 add up to?
%
% eyemind concludes p(12) = 77, p(15) = 176, 101 partitions of 16 with
% parts at most 5, and 66 for the sum. It shows tabled, demand-driven
% recursion with exact integers, and aggregate_all summing over a range.

:- table in_range/3, partition_count/2.

in_range(Low, High, Low) :- Low =< High.
in_range(Low, High, Value) :-
    Low < High, Next is Low + 1, in_range(Next, High, Value).

% partitions(N, K, Count) counts the partitions of N into parts of at most
% K. There is one empty partition of zero, and none of a positive number
% without parts.
:- table partitions/3.

partitions(0, _, 1).
partitions(N, 0, 0) :- N > 0.

% A part larger than N cannot be used.
partitions(N, K, Count) :-
    N > 0, K > 0, K > N,
    K1 is K - 1,
    partitions(N, K1, Count).

% Otherwise a partition either uses the largest allowed part K, leaving
% N - K with parts of at most K, or does not, leaving parts of at most
% K - 1; the counts add up without listing any partition.
partitions(N, K, Count) :-
    N > 0, K > 0, K =< N,
    Remainder is N - K,
    partitions(Remainder, K, WithK),
    K1 is K - 1,
    partitions(N, K1, WithoutK),
    Count is WithK + WithoutK.

partition_count(N, Count) :- partitions(N, N, Count).

partition_answer(p_12, Count) :- partition_count(12, Count).
partition_answer(p_15, Count) :- partition_count(15, Count).
partition_answer(p_16_using_parts_at_most_5, Count) :- partitions(16, 5, Count).
partition_answer(cumulative_p_1_to_8, Sum) :-
    aggregate_all(sum(C), (in_range(1, 8, N), partition_count(N, C)), Sum).

?- partition_answer(Kind, Count).
?- check(partition_count(0, 1)).
?- check(partition_count(4, 5)).
?- check(partition_count(12, 77)).
?- check(partition_count(15, 176)).
?- check(partitions(4, 1, 1)).
?- check(partitions(3, 0, 0)).
?- check(partition_answer(cumulative_p_1_to_8, 66)).
