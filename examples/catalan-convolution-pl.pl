% Catalan numbers count binary tree shapes, ways to parenthesize a product
% and triangulations of a convex polygon. C(0) = 1, and C(N) sums
% C(I) * C(N-1-I) over every split of N-1 into two smaller structures.
%
% The query finds C(12) = 208012, the 208012 triangulations of a 14-gon,
% the 208012 parenthesizations of 13 factors, and 6918 as the sum of the
% first ten Catalan numbers; C(4) = 14. It shows tabled, demand-driven
% recursion with exact integers, an explicit recursive sum for the
% convolution, and one aggregate_all for the final summary.

:- table catalan/2, convolution/3, in_range/3.

catalan(0, 1).
catalan(N, Count) :- N > 0, Last is N-1, convolution(0, Last, Count).

% convolution(I, Last, Count) sums C(J) * C(Last-J) for J from I to Last;
% each catalan call it makes is answered once and reused.
convolution(I, Last, 0) :- I > Last.
convolution(I, Last, Count) :-
    I =< Last, J is Last-I, catalan(I, Left), catalan(J, Right),
    Next is I+1, convolution(Next, Last, Rest), Count is Left*Right+Rest.

% A polygon with Sides sides has C(Sides-2) triangulations, and a product
% of Factors factors C(Factors-1) parenthesizations.
polygon_triangulations(Sides, Count) :- Sides >= 3, N is Sides-2, catalan(N, Count).
parenthesizations(Factors, Count) :- Factors >= 1, N is Factors-1, catalan(N, Count).

in_range(Low, High, Low) :- Low =< High.
in_range(Low, High, Value) :-
    Low < High, Next is Low + 1, in_range(Next, High, Value).

catalan_answer(catalan_12, C) :- catalan(12, C).
catalan_answer(triangulations_14_gon, C) :- polygon_triangulations(14, C).
catalan_answer(parenthesizations_13_factors, C) :- parenthesizations(13, C).
catalan_answer(first_ten_sum, Sum) :-
    aggregate_all(sum(C), (in_range(0, 9, N), catalan(N, C)), Sum).

?- catalan_answer(Kind, Count).
?- catalan(4, Count).
?- check(catalan(0, 1)).
?- check(catalan(4, 14)).
?- check(catalan(12, 208012)).
?- check(polygon_triangulations(3, 1)).
?- check(parenthesizations(1, 1)).
?- check(catalan_answer(first_ten_sum, 6918)).
?- check(\+ catalan(-1, 0)).
