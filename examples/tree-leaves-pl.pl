% An orchard map branches into smaller plots, with fruit names at the leaves.
% A walk lists pear, quince and plum, in that order. Two definitions agree
% on the list, even when the map has empty plots or repeated fruit names.
% The second definition uses difference lists to avoid repeated appending,
% a technique taught by Sterling and Shapiro in The Art of Prolog.

:- table leaves_by_append/2, leaves/2, leaf_prefix/3.

orchard(mixed, branch(branch(leaf(pear), leaf(quince)), leaf(plum))).
orchard(repeated, branch(empty, branch(leaf(plum), leaf(plum)))).

% The reference builds a list for each child and appends the two lists.
leaves_by_append(empty, []).
leaves_by_append(leaf(Fruit), [Fruit]).
leaves_by_append(branch(Left, Right), Fruits) :-
    leaves_by_append(Left, First),
    leaves_by_append(Right, Second),
    append(First, Second, Fruits).

% Whole is the tree's leaves followed by Tail. Start with a known Tail,
% so the right call can give the left call its tail as a ground list.
leaves(Tree, Fruits) :- leaf_prefix(Tree, Fruits, []).

leaf_prefix(empty, Tail, Tail).
leaf_prefix(leaf(Fruit), [Fruit | Tail], Tail).
leaf_prefix(branch(Left, Right), Whole, Tail) :-
    leaf_prefix(Right, Middle, Tail),
    leaf_prefix(Left, Whole, Middle).

comparison(Name, ByAppend, ByTail) :-
    orchard(Name, Tree),
    leaves_by_append(Tree, ByAppend),
    leaves(Tree, ByTail).

?- comparison(mixed, ByAppend, ByTail).
?- comparison(repeated, ByAppend, ByTail).
?- leaf_prefix(leaf(pear), Whole, [packed]).

?- check(comparison(mixed, [pear, quince, plum], [pear, quince, plum])).
?- check(comparison(repeated, [plum, plum], [plum, plum])).
?- check(leaves(empty, [])).
?- check(\+ comparison(mixed, [pear, quince, plum], [plum, quince, pear])).
