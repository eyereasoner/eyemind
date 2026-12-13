% Find signed integer values for the apple, banana and pineapple so that
% A/(B+C) + B/(A+C) + C/(A+B) = 4.
% With each fruit value and each pair sum in -22..22 and A =< B =< C,
% eyemind finds four triples. The rules check the sum with exact integers.
%
% Andrew Bremner and Allan Macleod studied this equation in
% "An unusual cubic representation problem" (2014).
% https://ami.uni-eszterhazy.hu/uploads/papers/finalpdf/AMI_43_from29to41.pdf

fruit_values(A, B, C) :-
    between(-22, 22, A),
    between(-22, 22, B),
    A =< B,
    AB is A + B,
    abs(AB) =< 22,
    AB =\= 0,

    between(-22, 22, C),
    B =< C,
    AC is A + C,
    BC is B + C,
    abs(AC) =< 22,
    abs(BC) =< 22,
    AC =\= 0,
    BC =\= 0,

    % Multiply both sides by the product of the three denominators.
    A*AC*AB + B*BC*AB + C*BC*AC =:= 4*BC*AC*AB.

?- fruit_values(Apple, Banana, Pineapple).
