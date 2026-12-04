% A shop totals each customer's purchases and gives every customer who spent
% at least 10 and is not blocked a voucher of their own.
%
% Ada spent 15 and gets a voucher; Bea is blocked. It shows an aggregate
% over each customer's lines, a negation, a comparison and a fresh witness:
% the voucher is a new value, made once for each customer and total.

customer(ada).
customer(bea).
line(ada, book, 12).
line(ada, pen, 3).
line(bea, map, 7).
blocked(bea).

% The goal before the aggregate binds the customer, so each customer's
% lines are summed apart.
subtotal(Customer, Total) :-
    customer(Customer),
    aggregate_all(sum(Price), line(Customer, _, Price), Total).

eligible(Customer, Total) :-
    subtotal(Customer, Total),
    \+ blocked(Customer),
    Total >= 10.

% fresh/1 gives each eligible customer and total a new voucher.
voucher(Customer, Voucher, Total) :-
    eligible(Customer, Total),
    fresh(Voucher).

?- voucher(Customer, Voucher, Total).
?- check(subtotal(bea, 7)).
?- check(\+ eligible(bea, _)).
