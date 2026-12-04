% Answer 1
pick_list(alpha, [item(bolts, 4), item(bolts, 4), item(nuts, 4)]).
pick_list(beta, [item(washers, 12)]).
pick_list(empty, []).

% Answer 2
answer(2, [
    binding("Quantities", [4, 4, 4])
]).

% Answer 3
bulk_list(alpha, []).
bulk_list(beta, [item(washers, 12)]).
bulk_list(empty, []).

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
