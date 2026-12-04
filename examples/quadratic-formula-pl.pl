% For a quadratic equation A*x*x + B*x + C = 0 with nonzero A, the quadratic
% formula gives the roots (-B + sqrt(B*B - 4*A*C))/(2*A) and its minus
% branch. What are the real roots of x*x - 5x + 6 = 0 and
% 2x*x - 4x - 6 = 0?
%
% eyemind finds the discriminants 1 and 64 and the roots 2 and 3, and -1
% and 3, and a goal check substitutes all four roots back into their
% equations. It shows float arithmetic, a guard that leaves a negative
% discriminant without real roots, two rules for one predicate, and a
% negated goal check.

equation(eq1, 1.0, -5.0, 6.0).
equation(eq2, 2.0, -4.0, -6.0).

discriminant(Case, D) :-
    equation(Case, A, B, C),
    B2 is B ** 2,
    FourA is 4.0 * A,
    FourAC is FourA * C,
    D is B2 - FourAC.

% A negative discriminant has no real square root, so no roots follow.
sqrt_discriminant(Case, S) :-
    discriminant(Case, D),
    D >= 0.0,
    S is D ** 0.5.

negative_b(Case, NB) :-
    equation(Case, _, B, _),
    NB is -(B).

denominator(Case, Den) :-
    equation(Case, A, _, _),
    Den is 2.0 * A.

root_plus(Case, Root) :-
    negative_b(Case, NB),
    sqrt_discriminant(Case, S),
    denominator(Case, Den),
    Numerator is NB + S,
    Root is Numerator / Den.

root_minus(Case, Root) :-
    negative_b(Case, NB),
    sqrt_discriminant(Case, S),
    denominator(Case, Den),
    Numerator is NB - S,
    Root is Numerator / Den.

% A root from either branch is a root; a repeated root would be one answer.
root(Case, Root) :- root_plus(Case, Root).
root(Case, Root) :- root_minus(Case, Root).

root_satisfies(Case, X) :-
    root(Case, X), equation(Case, A, B, C), abs(A*X*X+B*X+C) < 1.0e-12.

?- discriminant(Case, Discriminant).
?- root(Case, Root).
?- check(discriminant(eq1, 1.0)).
?- check(discriminant(eq2, 64.0)).
?- check(root(eq1, 2.0)).
?- check(root(eq1, 3.0)).
?- check(root(eq2, -1.0)).
?- check(root(eq2, 3.0)).
?- check(aggregate_all(count, root_satisfies(Case, X), 4)).
?- check(\+ root(eq1, 0.0)).
