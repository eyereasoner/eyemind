% Answer 1
abs_state(countdown, input, neg).
abs_state(countdown, input, zero).
abs_state(countdown, input, pos).
abs_state(guarded, input, neg).
abs_state(guarded, input, zero).
abs_state(guarded, input, pos).
abs_state(countdown, negative_branch, pos).
abs_state(countdown, nonnegative_branch, zero).
abs_state(countdown, nonnegative_branch, pos).
abs_state(guarded, negative_branch, pos).
abs_state(guarded, nonnegative_branch, zero).
abs_state(guarded, nonnegative_branch, pos).
abs_state(countdown, loop_head, pos).
abs_state(countdown, loop_head, zero).
abs_state(guarded, check, pos).
abs_state(guarded, check, zero).
abs_state(countdown, loop_body, zero).
abs_state(countdown, loop_body, pos).
abs_state(countdown, divide, zero).
abs_state(guarded, divide, pos).
abs_state(guarded, zero_result, zero).

% Answer 2
abs_warning(countdown, possible_division_by_zero(divide)).

% Answer 3
nonzero_divisor(guarded, divide).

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
