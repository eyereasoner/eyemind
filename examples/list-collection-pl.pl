% A warehouse builds a pick list for each order from its order lines, and a
% second list of only the lines that request at least ten units.
%
% eyemind gives alpha the pick list [item(bolts, 4), item(bolts, 4),
% item(nuts, 4)], beta [item(washers, 12)] and the order without lines [];
% only beta's line is a bulk line. It shows aggregate_all(list(Term), Goal,
% List): solutions are collected as a set, so two lines with different
% numbers stay two items, while a repeated line fact counts once.

order(alpha).
order(beta).
order(empty).

% line(Order, LineNumber, Product, Quantity).
line(alpha, 1, bolts, 4).
line(alpha, 2, nuts, 4).
line(alpha, 3, bolts, 4).
line(alpha, 3, bolts, 4).
line(beta, 1, washers, 12).

% The line number is part of each solution, so lines 1 and 3 give two
% bolts items; an order without lines collects the empty list.
pick_list(Order, Items) :-
    order(Order),
    aggregate_all(list(item(Product, Quantity)), line(Order, Line, Product, Quantity), Items).
bulk_list(Order, Items) :-
    order(Order),
    aggregate_all(list(item(Product, Quantity)),
        (line(Order, Line, Product, Quantity), Quantity >= 10), Items).

% Count an item's occurrences in a list, so the checks do not depend on
% the order of the collected list.
:- table occurrences/3.
occurrences(_, [], 0).
occurrences(Item, [Item | Rest], Count) :-
    occurrences(Item, Rest, Before),
    Count is Before + 1.
occurrences(Item, [Other | Rest], Count) :-
    Item \= Other,
    occurrences(Item, Rest, Count).

?- pick_list(Order, Items).
?- aggregate_all(list(Quantity), line(alpha, Line, Product, Quantity), Quantities).
?- bulk_list(Order, Items).
?- check((pick_list(alpha, Items), occurrences(item(bolts, 4), Items, 2), occurrences(item(nuts, 4), Items, 1))).
?- check(pick_list(beta, [item(washers, 12)])).
?- check(pick_list(empty, [])).
?- check(aggregate_all(list(Quantity), line(alpha, Line, Product, Quantity), [4, 4, 4])).
?- check(bulk_list(alpha, [])).
?- check(bulk_list(beta, [item(washers, 12)])).
