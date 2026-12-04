% Answer 1
modal_result(all_accessible_worlds_clear, w0, box(atom(clear)), true).
modal_result(repair_is_possible, w0, diamond(atom(repaired)), true).
modal_result(repair_not_necessary, w0, box(atom(repaired)), false).
modal_result(nested_possibility, w1, diamond(and(atom(clear), atom(clear))), true).

% Goal check 2
check_result(2, true).

% Goal check 3
check_result(3, true).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).
