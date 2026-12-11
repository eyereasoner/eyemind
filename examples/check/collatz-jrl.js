// Checked answers: these follow from the input program and are every answer of its questions.
jrl_result(and(in_range(1, 20, 1), trajectory(1, [1])))
jrl_result(and(in_range(1, 20, 2), trajectory(2, [2, 1])))
jrl_result(and(in_range(1, 20, 3), trajectory(3, [3, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 4), trajectory(4, [4, 2, 1])))
jrl_result(and(in_range(1, 20, 5), trajectory(5, [5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 6), trajectory(6, [6, 3, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 7), trajectory(7, [7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 8), trajectory(8, [8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 9), trajectory(9, [9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 10), trajectory(10, [10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 11), trajectory(11, [11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 12), trajectory(12, [12, 6, 3, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 13), trajectory(13, [13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 14), trajectory(14, [14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 15), trajectory(15, [15, 46, 23, 70, 35, 106, 53, 160, 80, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 16), trajectory(16, [16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 17), trajectory(17, [17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 18), trajectory(18, [18, 9, 28, 14, 7, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 19), trajectory(19, [19, 58, 29, 88, 44, 22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1])))
jrl_result(and(in_range(1, 20, 20), trajectory(20, [20, 10, 5, 16, 8, 4, 2, 1])))

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
