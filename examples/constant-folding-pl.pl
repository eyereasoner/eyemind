% A sensor formula combines integer constants and a reading supplied later.
% Folding 2 * 3 into 6 leaves the formula's value at 26 for a reading of 5
% and at 42 for a reading of 9. A wholly constant formula becomes a literal.
% This shows expressions as terms, an evaluator, and a rewrite checked on
% examples, in the spirit of Sterling and Shapiro's The Art of Prolog.

:- table evaluate/3, fold/2, combine/4, operation/4, comparison/5.

formula(mixed, expr(add, expr(mul, lit(2), lit(3)), expr(mul, reading, lit(4)))).
formula(constant, expr(mul, expr(add, lit(2), lit(3)), lit(4))).

% The evaluator receives the reading as data and calculates at each node.
evaluate(lit(Number), _, Number).
evaluate(reading, Reading, Reading).
evaluate(expr(Op, Left, Right), Reading, Value) :-
    evaluate(Left, Reading, A),
    evaluate(Right, Reading, B),
    operation(Op, A, B, Value).

operation(add, A, B, Value) :- Value is A + B.
operation(mul, A, B, Value) :- Value is A * B.

% Fold the children before deciding whether their parent is constant.
fold(lit(Number), lit(Number)).
fold(reading, reading).
fold(expr(Op, Left, Right), Reduced) :-
    fold(Left, A),
    fold(Right, B),
    combine(Op, A, B, Reduced).

combine(Op, lit(A), lit(B), lit(Value)) :- operation(Op, A, B, Value).
combine(Op, Left, Right, expr(Op, Left, Right)) :-
    \+ (Left = lit(_), Right = lit(_)).

comparison(Name, Reading, Reduced, Before, After) :-
    formula(Name, Original),
    fold(Original, Reduced),
    evaluate(Original, Reading, Before),
    evaluate(Reduced, Reading, After).

?- comparison(mixed, 5, Reduced, Before, After).
?- comparison(mixed, 9, Reduced, Before, After).
?- comparison(constant, 0, Reduced, Before, After).

?- check(comparison(mixed, 5, expr(add, lit(6), expr(mul, reading, lit(4))), 26, 26)).
?- check(comparison(mixed, 9, expr(add, lit(6), expr(mul, reading, lit(4))), 42, 42)).
?- check(comparison(constant, 0, lit(20), 20, 20)).
?- check((formula(mixed, Original), fold(Original, Reduced), fold(Reduced, Reduced))).
