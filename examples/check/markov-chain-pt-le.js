// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'linhas', 'matriz-válida', 'alpha', [80, 15, 5])
struct('le:answer', 'linhas', 'matriz-válida', 'beta', [10, 70, 20])
struct('le:answer', 'linhas', 'matriz-válida', 'gamma', [25, 25, 50])
struct('le:answer', 'linhas', 'linha-incompleta', 'alpha', [80, 15, 5])
struct('le:answer', 'linhas', 'linha-incompleta', 'gamma', [25, 25, 50])
struct('le:answer', 'passos', 'matriz-válida', 0, [60, 30, 10], 100)
struct('le:answer', 'passos', 'matriz-válida', 1, [5350, 3250, 1400], 10000)
struct('le:answer', 'passos', 'matriz-válida', 2, [495500, 342750, 161750], 1000000)
struct('le:answer', 'passos', 'matriz-válida', 3, [47111250, 35468750, 17420000], 100000000)
struct('le:answer', 'passos', 'linha-incompleta', 0, [60, 30, 10], 100)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
