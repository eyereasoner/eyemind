% Three records store the atom '42', the string "42" and the integer 42, and
% a label gives a city IRI its French name.
%
% The first query selects the record whose value is the string "42", and
% the second lists every record with its value. It shows that atoms,
% strings and integers are distinct values, and quoted atoms that hold
% complete IRIs.

value(atom_record, '42').
value(text_record, "42").
value(number_record, 42).

% A quoted atom can hold an IRI, with its colons and slashes.
label('https://example.org/city/Brussels', "Bruxelles").

?- value(Record, "42").
?- value(Record, Value).
?- label(City, Name).
