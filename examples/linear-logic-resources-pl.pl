% A kitchen holds wheat, yeast and heat, which milling, mixing and baking
% turn into bread, and a wallet holds one coin that buys flour or yeast.
% Each step consumes its input tokens from a state list and adds its
% outputs, so resources are used up as in linear logic, with ordinary rules
% over explicit lists. Repeated tokens are separate list entries.
%
% eyemind concludes that the three-step plan mill, mix, bake ends in bread,
% the only plan of three steps that does, and that the wallet cannot buy both
% flour and yeast: the first purchase spends the only coin. It shows tables
% over list predicates, demand-driven recursion with a step bound, and
% negation and a count over completed helper goals.

:- table select/3, append/3, consume_all/3, linear_step/3, run_linear/4, double_spend_possible/1.

select(X, [X | Rest], Rest).
select(X, [Head | Tail], [Head | Rest]) :-
    select(X, Tail, Rest).

append([], Ys, Ys).
append([X | Xs], Ys, [X | Rest]) :-
    append(Xs, Ys, Rest).

initial(kitchen, [wheat, yeast, heat]).
initial(wallet, [coin]).

linear_rule(mill, [wheat], [flour]).
linear_rule(mix, [flour, yeast], [dough]).
linear_rule(bake, [dough, heat], [bread]).
linear_rule(buy_flour, [coin], [flour]).
linear_rule(buy_yeast, [coin], [yeast]).

% Each needed token is removed from the state once.
consume_all([], State, State).
consume_all([Need | Needs], State0, State2) :-
    select(Need, State0, State1),
    consume_all(Needs, State1, State2).

linear_step(State0, Rule, State2) :-
    linear_rule(Rule, Inputs, Outputs),
    consume_all(Inputs, State0, Rest),
    append(Outputs, Rest, State2).

% A plan of exactly Steps steps; the count bounds the search.
run_linear(0, State, [], State).
run_linear(Steps, State0, [Rule | Plan], State2) :-
    Steps > 0,
    linear_step(State0, Rule, State1),
    Remaining is Steps - 1,
    run_linear(Remaining, State1, Plan, State2).

linear_result(kitchen, Plan, FinalState) :-
    initial(kitchen, State),
    run_linear(3, State, Plan, FinalState),
    FinalState = [bread].

% Spending one coin twice must be impossible.
linear_check(double_spend_rejected, yes) :-
    initial(wallet, State),
    \+ double_spend_possible(State).

double_spend_possible(State) :-
    run_linear(2, State, [buy_flour, buy_yeast], _).

?- linear_result(Scenario, Plan, Final).
?- linear_check(Check, Result).
?- check(linear_result(kitchen, [mill, mix, bake], [bread])).
?- check(linear_check(double_spend_rejected, yes)).
?- check(consume_all([coin, coin], [coin, coin], [])).
?- check(aggregate_all(count, consume_all([coin, coin], [coin], Rest), 0)).
?- check(aggregate_all(count, linear_result(Scenario, Plan, Final), 1)).
