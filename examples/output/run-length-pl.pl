% Answer 1
round_trip(
    example,
    [run(idle, 3), run(busy, 2), run(idle, 1)],
    [idle, idle, idle, busy, busy, idle]
).

% Answer 2
runs([], []).

% Answer 3
runs([busy], [run(busy, 1)]).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).
