% Two small programs divide by a value read from input. Rather than follow
% every possible integer, a sign analysis tracks whether the value can be
% negative, zero or positive at each program point. The countdown program
% subtracts one in a loop before dividing; the guarded program divides only
% when its value is positive.
%
% eyemind finds the signs each point can reach, warns that the countdown
% program may divide by zero, and finds that the guarded program's divisor is
% never zero. It shows recursion to a fixpoint: the signs at each point grow
% until no new ones appear, after which a negation and a count read the
% completed result. Only the listed operations and conditions are modelled,
% on integers without machine overflow.

program(countdown).
program(guarded).
entry(countdown, input).
entry(guarded, input).
input_sign(neg).
input_sign(zero).
input_sign(pos).

% transition(Program, From, To, Guard, Operation).
transition(countdown, input, negative_branch, negative, negate).
transition(countdown, input, nonnegative_branch, nonnegative, identity).
transition(countdown, negative_branch, loop_head, any, identity).
transition(countdown, nonnegative_branch, loop_head, any, identity).
transition(countdown, loop_head, loop_body, positive, decrement).
transition(countdown, loop_body, loop_head, any, identity).
transition(countdown, loop_head, divide, nonpositive, identity).
transition(guarded, input, negative_branch, negative, negate).
transition(guarded, input, nonnegative_branch, nonnegative, identity).
transition(guarded, negative_branch, check, any, identity).
transition(guarded, nonnegative_branch, check, any, identity).
transition(guarded, check, divide, positive, identity).
transition(guarded, check, zero_result, nonpositive, identity).
division(countdown, divide).
division(guarded, divide).

% The signs a guard lets through.
accepts(any, neg).
accepts(any, zero).
accepts(any, pos).
accepts(negative, neg).
accepts(nonnegative, zero).
accepts(nonnegative, pos).
accepts(positive, pos).
accepts(nonpositive, neg).
accepts(nonpositive, zero).

% The signs an operation can produce from a sign: decrementing a positive
% value can give zero or a positive value, so both are possible.
transfer(identity, neg, neg).
transfer(identity, zero, zero).
transfer(identity, pos, pos).
transfer(negate, neg, pos).
transfer(negate, zero, zero).
transfer(negate, pos, neg).
transfer(decrement, neg, neg).
transfer(decrement, zero, neg).
transfer(decrement, pos, zero).
transfer(decrement, pos, pos).

% A sign reaches a point from the entry, or along a transition whose guard
% accepts it; the loop makes this recursive, and it stops when no new sign
% reaches any point.
abs_state(Program, Point, Sign) :- entry(Program, Point), input_sign(Sign).
abs_state(Program, To, Result) :-
  abs_state(Program, From, Sign), transition(Program, From, To, Guard, Operation),
  accepts(Guard, Sign), transfer(Operation, Sign, Result).

% A warning means zero is possible in this analysis, not that it happens.
zero_possible(Program, Point) :- abs_state(Program, Point, zero).
reachable_division(Program, Point) :- division(Program, Point), abs_state(Program, Point, _).
abs_warning(Program, possible_division_by_zero(Point)) :- division(Program, Point), zero_possible(Program, Point).
nonzero_divisor(Program, Point) :- reachable_division(Program, Point), \+ zero_possible(Program, Point).

?- abs_state(Program, Point, Sign).
?- abs_warning(Program, Warning).
?- nonzero_divisor(Program, Point).
?- check(abs_warning(countdown, possible_division_by_zero(divide))).
?- check(abs_state(countdown, loop_head, zero)).
?- check(abs_state(countdown, loop_head, pos)).
?- check(\+ abs_state(countdown, loop_head, neg)).
?- check(abs_state(countdown, divide, zero)).
?- check(abs_state(guarded, divide, pos)).
?- check(nonzero_divisor(guarded, divide)).
?- check(\+ nonzero_divisor(countdown, divide)).
?- check(\+ abs_warning(guarded, possible_division_by_zero(divide))).
?- check(aggregate_all(count, abs_warning(Program, Warning), 1)).
