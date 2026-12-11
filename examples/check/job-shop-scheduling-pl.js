// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['best_makespan', 9])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 3, 5), op('j2_lathe', 0, 2), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 5, 8)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 3, 5), op('j2_lathe', 1, 3), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 5, 8)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 2, 5), op('j1_lathe', 5, 7), op('j2_lathe', 0, 2), op('j2_mill', 5, 9), op('j3_mill', 0, 2), op('j3_lathe', 2, 5)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 3, 5), op('j2_lathe', 0, 2), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 6, 9)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 3, 5), op('j2_lathe', 1, 3), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 6, 9)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 4, 6), op('j2_lathe', 0, 2), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 6, 9)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 4, 6), op('j2_lathe', 1, 3), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 6, 9)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 0, 3), op('j1_lathe', 4, 6), op('j2_lathe', 2, 4), op('j2_mill', 5, 9), op('j3_mill', 3, 5), op('j3_lathe', 6, 9)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 2, 5), op('j1_lathe', 6, 8), op('j2_lathe', 0, 2), op('j2_mill', 5, 9), op('j3_mill', 0, 2), op('j3_lathe', 2, 5)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 2, 5), op('j1_lathe', 6, 8), op('j2_lathe', 0, 2), op('j2_mill', 5, 9), op('j3_mill', 0, 2), op('j3_lathe', 3, 6)]])
struct('$pl:answer', 1, ['best_schedule', [op('j1_mill', 2, 5), op('j1_lathe', 6, 8), op('j2_lathe', 1, 3), op('j2_mill', 5, 9), op('j3_mill', 0, 2), op('j3_lathe', 3, 6)]])
struct('$pl:answer', 1, ['feasible_schedule_count', 35])
struct('$pl:check', 2)
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
