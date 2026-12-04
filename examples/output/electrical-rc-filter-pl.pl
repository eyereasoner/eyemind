% Answer 1
cutoff_hz(filter1, 15.91549431).

% Answer 2
answer(2, [
    binding("Filter", filter1),
    binding("Tau", 0.01)
]).

% Goal check 3
check_result(3, true).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).
