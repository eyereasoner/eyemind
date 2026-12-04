% Answer 1
metric(bp1, thermal_margin_c, -18.0).
metric(bp1, resistive_heating_w, 16.0).

% Answer 2
diagnosis(bp1, thermal_runaway_precursor).

% Answer 3
action(bp1, isolate_and_cool).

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
