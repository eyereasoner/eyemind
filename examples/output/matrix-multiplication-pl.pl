% Answer 1
product(a, b, m(7, 2, 3, 1)).

% Answer 2
product(b, a, m(1, 2, 3, 7)).

% Answer 3
matrix(a, m(1, 2, 0, 1)).
matrix(b, m(1, 0, 3, 1)).
commutator(m(1, 2, 0, 1), m(1, 0, 3, 1), m(6, 0, 0, -6)).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).

% Goal check 8
check_result(8, true).
