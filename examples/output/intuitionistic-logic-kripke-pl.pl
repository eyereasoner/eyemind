% Answer 1
intuitionistic_result(monotone_p_reaches_both, both, atom(p), true).
intuitionistic_result(root_does_not_decide_branch, root, or(atom(p), atom(q)), false).
intuitionistic_result(
    constructive_case_analysis,
    root,
    implies(atom(p), or(atom(p), atom(q))),
    true
).
intuitionistic_result(
    excluded_middle_not_forced,
    root,
    or(atom(p), neg(atom(p))),
    false
).
intuitionistic_result(
    double_negated_branch_information,
    root,
    neg(neg(or(atom(p), atom(q)))),
    true
).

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

% Goal check 8
check_result(8, true).

% Goal check 9
check_result(9, true).
