% Answer 1
complete(cyclic).
complete(changed).

% Answer 2
identity(cyclic, e).
identity(changed, e).

% Answer 3
commutative(cyclic).
commutative(changed).

% Answer 4
associative(cyclic).

% Answer 5
associativity_failure(changed, b, a, a, a, e).
associativity_failure(changed, a, a, b, e, a).
associativity_failure(changed, a, b, b, b, a).
associativity_failure(changed, b, b, a, a, b).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).

% Goal check 8
check_result(8, true).
