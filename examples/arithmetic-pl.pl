% A set of calculation cases compares exact integer arithmetic with float
% calculations: division, rounding, extrema, greatest common divisors, bit
% operations, pi, e, a circumference and a trigonometric round trip.
%
% eyemind gives the absolute value of -9007199254740993 exactly, the four
% integer divisions of -7 by 3 as [-2, -3, -1, 2], the roundings of -2.5 as
% [-3, -2, -2, -2, -2.0, -0.5], 6 for gcd(-42, 30), the bit results of 13 and
% 6 as [4, 15, 11, -14, 104, 1], and tan(atan(1)) as 0.9999999999999999.
% It shows exact, unbounded integers next to floats, which are never mixed up:
% min and max of 10^21 + 1 and 1e21 keep the integer and the float apart.

:- table absolute/2.
:- table result/2.
:- table constants/2.
:- table circumference/2.
:- table 'round-trip'/2.
is_a(mathematics, 'calculation-case').
input(magnitude, -9007199254740993).
inputs(division, [-7, 3]).
input(rounding, -2.5).
inputs(extrema, [1000000000000000000001, 1e+21]).
inputs(gcd, [-42, 30]).
inputs(bits, [13, 6]).
input(trigonometry, 1).
radius(circle, 3).

% 9007199254740993 is 2^53 + 1, the first integer a float cannot hold; the
% integer stays exact.
absolute(Case, Abs) :-
    input(Case, Number),
    Abs is abs(Number).

% Division results are [quotient toward zero, quotient toward negative
% infinity, remainder, modulo].
result(division, [Quot, Div, Rem, Mod]) :-
    inputs(division, [A, B]),
    Quot is A // B,
    Div is A div B,
    Rem is A rem B,
    Mod is A mod B.

% Rounding results are [floor, ceiling, nearest integer, truncate, float
% integer part, float fractional part]; halfway cases round toward positive
% infinity.
result(rounding, [Floor, Ceiling, Round, Truncate, IntPart, FracPart]) :-
    input(rounding, Number),
    Floor is floor(Number),
    Ceiling is ceiling(Number),
    Round is round(Number),
    Truncate is truncate(Number),
    IntPart is float_integer_part(Number),
    FracPart is float_fractional_part(Number).
result(extrema, [Min, Max]) :-
    inputs(extrema, [A, B]),
    Min is min(A, B),
    Max is max(A, B).
result(gcd, Gcd) :-
    inputs(gcd, [A, B]),
    Gcd is gcd(A, B).

% Bit results are [AND, OR, XOR, complement, left shift, right shift].
result(bits, [And, Or, Xor, Not, Left, Right]) :-
    inputs(bits, [A, B]),
    And is A /\ B,
    Or is A \/ B,
    Xor is xor(A, B),
    Not is \ A,
    Left is A << 3,
    Right is A >> 3.
constants(mathematics, [Pi, E]) :-
    is_a(mathematics, 'calculation-case'),
    Pi is pi,
    E is e.
circumference(Circle, Length) :-
    radius(Circle, Radius),
    Length is 2 * pi * Radius.
'round-trip'(trigonometry, Value) :-
    input(trigonometry, Number),
    Value is tan(atan(Number)).

?- absolute(magnitude, Value).
?- result(division, What).
?- result(rounding, What).
?- result(extrema, What).
?- result(gcd, What).
?- result(bits, What).
?- constants(mathematics, What).
?- circumference(circle, What).
?- 'round-trip'(trigonometry, What).

% The quotient and remainder pairs both rebuild the dividend.
?- check(absolute(magnitude, 9007199254740993)).
?- check(result(division, [-2, -3, -1, 2])).
?- check((X is (-7 // 3) * 3 + (-7 rem 3), X =:= -7)).
?- check((X is (-7 div 3) * 3 + (-7 mod 3), X =:= -7)).
?- check(result(rounding, [-3, -2, -2, -2, -2.0, -0.5])).
?- check((X is round(-1.5), X =:= -1)).
?- check(result(extrema, [1e+21, 1000000000000000000001])).
?- check(result(gcd, 6)).
?- check(result(bits, [4, 15, 11, -14, 104, 1])).
?- check((X is 1 << 100, X =:= 1267650600228229401496703205376)).
?- check((X is pi, X > 3)).
?- check((X is e, X < 3)).
?- check(circumference(circle, 18.84955592153876)).
?- check((X is abs(tan(atan(1)) - 1), X =< 1e-12)).
