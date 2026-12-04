% A batch of records is checked against a schema of expected names and
% numbers of arguments, and each accepted record gets a receipt. For
% example, temperature(room, 21) matches the temperature schema, which
% expects two arguments.
%
% eyemind accepts temperature(room, 21) and location(sensor, north, 3),
% rejects location(sensor, north) and unexpected(on), and builds a receipt
% accepted_record(Name, Arguments) for each accepted record. It shows =../2
% both ways: decomposing a term into [Name | Arguments] and constructing a
% term from such a list. A constructed term is data; it is never run as a
% goal.

:- table member/2, length/2.

batch([temperature(room, 21), location(sensor, north, 3),
       location(sensor, north), unexpected(on)]).
schema(temperature, 2).
schema(location, 3).

member(Head, [Head | _]).
member(Value, [_ | Rest]) :- member(Value, Rest).
length([], 0).
length([_ | Rest], Count) :- length(Rest, Previous), Count is Previous + 1.

% =.. decomposes each record into its name and arguments.
record_shape(Record, Name, Arity) :-
  batch(Records),
  member(Record, Records),
  Record =.. [Name | Arguments],
  length(Arguments, Arity).

accepted(Record) :-
  record_shape(Record, Name, Arity),
  schema(Name, Arity).
rejected(Record, Name, Arity) :-
  record_shape(Record, Name, Arity),
  \+ schema(Name, Arity).

% =.. constructs the receipt from a list.
receipt(Record, Receipt) :-
  accepted(Record),
  Record =.. [Name | Arguments],
  Receipt =.. [accepted_record, Name, Arguments].

?- record_shape(Record, Name, Arity).
?- rejected(Record, Name, Arity).
?- receipt(Record, Receipt).
?- check(accepted(temperature(room, 21))).
?- check(accepted(location(sensor, north, 3))).
?- check(rejected(location(sensor, north), location, 2)).
?- check(rejected(unexpected(on), unexpected, 1)).
?- check(aggregate_all(count, accepted(Record), 2)).
?- check(aggregate_all(count, rejected(Record, Name, Arity), 2)).
?- check(receipt(temperature(room, 21), accepted_record(temperature, [room, 21]))).
?- check(([a, b] =.. ['.', a, [b]])).
?- check((List =.. ['.', a, [b]], List = [a, b])).
?- check((Term =.. [reading, Value], Value = 42, Term = reading(42))).
