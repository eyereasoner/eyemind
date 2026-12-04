% A tiny program takes addresses, copies pointers, stores through a pointer
% and loads the stored value: x = &object_a, z = &object_b, y = x, *y = z,
% q = *x and r = q. A flow-insensitive points-to analysis in the style of
% Andersen's propagates the possible targets until no new facts appear.
%
% eyemind concludes that x and y point to object_a, and z, q and r to
% object_b: the load q = *x recovers object_b through the store *y = z,
% since x and y both point to object_a. It shows mutually recursive rules
% run forward to a fixpoint, and a negation checking q never points to
% object_a.

addr(x, object_a).
addr(z, object_b).
assign(y, x).
store(y, z).
load(q, x).
assign(r, q).

% An address gives a target, and a copy passes the targets on.
points_to(Var, Object) :- addr(Var, Object).
points_to(To, Object) :- assign(To, From), points_to(From, Object).

% Each object has one abstract field: a store through a pointer puts the
% value's targets into the field of every object the pointer may reach,
% and a load reads them back.
field_points_to(HeapObject, ValueObject) :-
    store(Pointer, Value),
    points_to(Pointer, HeapObject),
    points_to(Value, ValueObject).
points_to(To, ValueObject) :-
    load(To, Pointer),
    points_to(Pointer, HeapObject),
    field_points_to(HeapObject, ValueObject).

pointsTo(Var, Object) :- points_to(Var, Object).
heapField(HeapObject, ValueObject) :- field_points_to(HeapObject, ValueObject).
pointerFlow(load_q_from_x, Object) :- points_to(q, Object).
pointerConclusion(case, "the load q = *x recovers object_b through the store *y = z and y = x") :-
    points_to(q, object_b).

?- points_to(Variable, Object).
?- field_points_to(HeapObject, ValueObject).
?- check(points_to(x, object_a)).
?- check(points_to(y, object_a)).
?- check(points_to(q, object_b)).
?- check(points_to(r, object_b)).
?- check(field_points_to(object_a, object_b)).
?- check(\+ points_to(q, object_a)).
?- check(aggregate_all(count, points_to(Variable, Object), 5)).
