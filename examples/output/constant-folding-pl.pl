% Answer 1
comparison(mixed, 5, expr(add, lit(6), expr(mul, reading, lit(4))), 26, 26).

% Answer 2
comparison(mixed, 9, expr(add, lit(6), expr(mul, reading, lit(4))), 42, 42).

% Answer 3
comparison(constant, 0, lit(20), 20, 20).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).
