% A sensor reading arrives as the text "0042", and a sensor's label is the
% atom 'café 😀'.
%
% eyemind builds the name sensor_0042 and reads the integer 42, turns the
% label into a string, and lists its code points, where the emoji is the
% single code 128512. Goal checks confirm a 21-digit number read exactly,
% and that empty text, a nondigit and a sign are rejected. It shows
% atom_codes/2 and string_codes/2 over Unicode code points, tabled list
% rules, and exact integer arithmetic.

:- table append/3, decimal_digits/3.

reading("0042").
label(sensor, 'café 😀').

append([], Right, Right).
append([Head | Tail], Right, [Head | Joined]) :-
  append(Tail, Right, Joined).

% Each digit code, from 48 for 0 to 57 for 9, adds one decimal place to
% the accumulated value.
decimal_digits([], Value, Value).
decimal_digits([Code | Rest], Accumulator, Value) :-
  Code >= 48,
  Code =< 57,
  Next is Accumulator * 10 + Code - 48,
  decimal_digits(Rest, Next, Value).

% The pattern [First | Rest] rejects empty text.
unsigned_decimal(Text, Value) :-
  string_codes(Text, [First | Rest]),
  decimal_digits([First | Rest], 0, Value).

sensor_record(Name, Value) :-
  reading(Text),
  unsigned_decimal(Text, Value),
  atom_codes(sensor_, Prefix),
  string_codes(Text, Digits),
  append(Prefix, Digits, Codes),
  atom_codes(Name, Codes).

label_text(Name, Text) :-
  label(Name, Atom),
  atom_codes(Atom, Codes),
  string_codes(Text, Codes).

?- sensor_record(Name, Value).
?- label_text(Name, Text).
?- string_codes("café 😀", Codes).
?- check(sensor_record(sensor_0042, 42)).
?- check(label_text(sensor, "café 😀")).
?- check(string_codes("café 😀", [99, 97, 102, 233, 32, 128512])).
?- check(unsigned_decimal("900719925474099312345", 900719925474099312345)).
?- check(unsigned_decimal("0", 0)).
?- check(\+ unsigned_decimal("", 0)).
?- check(\+ unsigned_decimal("4x", 4)).
?- check(\+ unsigned_decimal("-42", -42)).
?- check(atom_codes('', [])).
?- check(string_codes("", [])).
