% Five queens on a five by five board, none attacking another.
%
% A placement lists the row of the queen in each column. Taking the rows as a
% permutation of 1 to 5 keeps rows and columns apart, and a test keeps the
% diagonals apart. The query finds the ten placements, and a second counts
% them.
% It shows the library predicates numlist/3, permutation/2, nth1/3 and
% length/2, forall/2 over a conjunction, and findall/3.

queens(N, Queens) :- numlist(1, N, Rows), permutation(Rows, Queens), safe(Queens).

% No two queens share a diagonal: for every pair of columns I < J, the rows
% differ by something other than J - I.
safe(Queens) :-
    forall((nth1(I, Queens, Q), nth1(J, Queens, R), I < J),
           (R - Q =\= J - I, Q - R =\= J - I)).

?- queens(5, Queens).
?- findall(Q, queens(5, Q), All), length(All, Count).
