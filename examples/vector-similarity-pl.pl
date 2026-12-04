% Two vectors, (1, 2, 3) and (4, -5, 6), are compared by their dot product,
% their Euclidean lengths and their cosine similarity, the dot product over
% the product of the lengths, which measures how closely they point the same
% way.
%
% eyemind concludes a dot product of 12, lengths sqrt(14) and sqrt(77), and
% a cosine similarity of about 0.365. It shows tabled recursion over lists
% that folds their coordinates, floats, a real power with ** for the square
% root, and a negated call on lists of unequal length.

:- table dot/3, sum_squares/2, norm/2.

vector(pair1, a, [1.0, 2.0, 3.0]).
vector(pair1, b, [4.0, -5.0, 6.0]).

% Recursive list folds compute dot products and sums of squares; lists of
% unequal length have no dot product.
dot([], [], 0.0).
dot([A | As], [B | Bs], Dot) :-
    Product is A * B,
    dot(As, Bs, Rest),
    Dot is Product + Rest.

sum_squares([], 0.0).
sum_squares([X | Xs], Total) :-
    Squared is X ** 2,
    sum_squares(Xs, Rest),
    Total is Squared + Rest.

norm(Vector, Norm) :-
    sum_squares(Vector, SumSquares),
    Norm is SumSquares ** 0.5.

% cosine = dot(A, B) / (norm(A) * norm(B)).
cosine_similarity(Case, Similarity) :-
    vector(Case, a, A),
    vector(Case, b, B),
    dot(A, B, Dot),
    norm(A, NormA),
    norm(B, NormB),
    Denominator is NormA * NormB,
    Similarity is Dot / Denominator.

% The answers for the pair.
dotProduct(Case, Dot) :-
    vector(Case, a, A),
    vector(Case, b, B),
    dot(A, B, Dot).

normA(Case, NormA) :-
    vector(Case, a, A),
    norm(A, NormA).

normB(Case, NormB) :-
    vector(Case, b, B),
    norm(B, NormB).

cosineSimilarity(Case, Similarity) :-
    cosine_similarity(Case, Similarity).

?- dotProduct(pair1, Dot).
?- normA(pair1, Norm).
?- normB(pair1, Norm).
?- cosineSimilarity(pair1, Similarity).
?- check(dotProduct(pair1, 12.0)).
?- check((vector(pair1, a, A), sum_squares(A, 14.0))).
?- check((vector(pair1, b, B), sum_squares(B, 77.0))).
?- check((normA(pair1, A), abs(A * A - 14) < 1.0e-12)).
?- check((normB(pair1, B), abs(B * B - 77) < 1.0e-12)).
?- check((cosineSimilarity(pair1, S), abs(S - 0.3654869423239036) < 1.0e-12)).
?- check(dot([], [], 0.0)).
?- check(\+ dot([1.0], [], 0.0)).
