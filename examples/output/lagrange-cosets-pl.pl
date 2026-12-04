% Answer 1
left_coset(e, e).
left_coset(e, t12).
left_coset(c123, c123).
left_coset(c123, t13).
left_coset(c132, c132).
left_coset(c132, t23).

% Answer 2
lagrange(6, 2, 3).

% Answer 3
normality_counterexample(t13, c123).
normality_counterexample(t23, c132).
normality_counterexample(c123, t13).
normality_counterexample(c132, t23).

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

% Goal check 9
check_result(9, true).

% Goal check 10
check_result(10, true).

% Goal check 11
check_result(11, true).

% Goal check 12
check_result(12, true).

% Goal check 13
check_result(13, true).

% Goal check 14
check_result(14, true).
