% Arithmetic written as text, such as '2*(3+4)-5', and its value.
%
% A grammar reads the characters of an expression and computes its value as
% it reads: '2*(3+4)-5' is 9 and '12+30*2' is 72, while '2+*3' is not an
% expression and has no value. Multiplication binds tighter than addition,
% and operators of one level group from the left.
% It shows grammar rules (-->) with { Goals }, phrase/2, and the library
% predicates atom_chars/2, atom_number/2 and char_code/2.

value(Text, Value) :- atom_chars(Text, Chars), phrase(expression(Value), Chars).

% An expression is terms joined by + and -, a term factors joined by *.
expression(V) --> term(T), more_terms(T, V).
more_terms(A, V) --> ['+'], term(T), { B is A + T }, more_terms(B, V).
more_terms(A, V) --> ['-'], term(T), { B is A - T }, more_terms(B, V).
more_terms(V, V) --> [].
term(V) --> factor(F), more_factors(F, V).
more_factors(A, V) --> ['*'], factor(F), { B is A * F }, more_factors(B, V).
more_factors(V, V) --> [].
factor(V) --> ['('], expression(V), [')'].
factor(V) --> digits(Ds), { atom_chars(A, Ds), atom_number(A, V) }.

% A number is one or more digits.
digits([D|Ds]) --> digit(D), more_digits(Ds).
more_digits([D|Ds]) --> digit(D), more_digits(Ds).
more_digits([]) --> [].
digit(D) --> [D], { char_code(D, C), C >= 48, C =< 57 }.

?- value('2*(3+4)-5', V).
?- value('12+30*2', V).
?- value('2+*3', V).
