% Answer 1
period_s(pendulum1, 2.0).

% Answer 2
periodError_s(pendulum1, 0.0).

% Answer 3
status(pendulum1, within_period_tolerance).

% Answer 4
reason(pendulum1, "small-angle period matches the two-second target").

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).
