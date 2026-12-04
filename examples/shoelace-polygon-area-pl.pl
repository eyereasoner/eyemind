% A closed polygon is a list of [X, Y] points whose last point repeats its
% first. Each pair of neighbouring points contributes (X1 * Y2 - Y1 * X2) / 2
% to the shoelace sum, the polygon's oriented area.
%
% eyemind finds that the sample six-sided outline has oriented area 7.5
% square units, and goal checks confirm that reversing the points reverses
% the sign. The polygon is assumed simple and closed: self-intersections are
% not detected and an open list is not closed. It shows tabled, demand-driven
% recursion over a list, with integers and floats.

:- table area/2.

sample_polygon([[3, 2], [6, 2], [7, 6], [4, 6], [5, 5], [5, 3], [3, 2]]).

% A single point closes the sum; each step adds one cross product, halved
% as a float, to the area of the rest of the list.
area([_], 0).
area([[A, B], [C, D]|Rest], Total) :-
    area([[C, D]|Rest], Subtotal),
    Ad is A * D,
    Bc is B * C,
    Cross is Ad - Bc,
    Half is Cross / 2.0,
    Total is Half + Subtotal.

polygon_area(sample, Area) :-
    sample_polygon(Points),
    area(Points, Area).

?- polygon_area(Polygon, Area).
?- check(polygon_area(sample, 7.5)).
?- check(area([[3, 2]], 0)).
?- check(area([[3, 2], [5, 3], [5, 5], [4, 6], [7, 6], [6, 2], [3, 2]], -7.5)).
?- check(area([[0, 0], [2, 0], [0, 2], [0, 0]], 2.0)).
