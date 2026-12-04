% The remainder of a large power divided by a positive integer is found by
% repeated squaring: the exponent halves at each step, and each intermediate
% result is reduced modulo the divisor.
%
% eyemind finds 7^560 mod 561 = 1, 2^1000 mod 1009 = 942, and
% 12345678901234567890^12345 mod 1000000007 = 418431219. The first shows
% that 561 = 3 * 11 * 17 passes Fermat's test for base 7 although it is
% composite, so passing the test does not prove a number prime. It shows a
% tabled, demand-driven recursion with exact integers, //, mod and =:=.

:- table pow_mod/4.
pow_mod(_, 0, Modulus, Result) :-
  Modulus > 0, Result is 1 mod Modulus.

% An even exponent squares the power of its half; an odd one also
% multiplies by the base once more.
pow_mod(Base, Exponent, Modulus, Result) :-
  Exponent > 0, Modulus > 0, Exponent mod 2 =:= 0,
  Half is Exponent//2,
  pow_mod(Base, Half, Modulus, Value),
  Result is (Value*Value) mod Modulus.
pow_mod(Base, Exponent, Modulus, Result) :-
  Exponent > 0, Modulus > 0, Exponent mod 2 =:= 1,
  Half is Exponent//2,
  pow_mod(Base, Half, Modulus, Value),
  Result is (Base*Value*Value) mod Modulus.

?- pow_mod(7, 560, 561, Result).
?- pow_mod(2, 1000, 1009, Result).
?- pow_mod(12345678901234567890, 12345, 1000000007, Result).

% mod takes the sign of the divisor, so -32 mod 7 is 3; a negative exponent
% has no answer.
?- check(pow_mod(7, 560, 561, 1)).
?- check(pow_mod(2, 1000, 1009, 942)).
?- check(pow_mod(99, 0, 1, 0)).
?- check(pow_mod(-2, 5, 7, 3)).
?- check(aggregate_all(count, pow_mod(2, -1, 7, _), 0)).
