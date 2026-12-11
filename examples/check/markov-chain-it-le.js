// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'righe', 'matrice-valida', 'alpha', [80, 15, 5])
struct('le:answer', 'righe', 'matrice-valida', 'beta', [10, 70, 20])
struct('le:answer', 'righe', 'matrice-valida', 'gamma', [25, 25, 50])
struct('le:answer', 'righe', 'riga-incompleta', 'alpha', [80, 15, 5])
struct('le:answer', 'righe', 'riga-incompleta', 'gamma', [25, 25, 50])
struct('le:answer', 'passi', 'matrice-valida', 0, [60, 30, 10], 100)
struct('le:answer', 'passi', 'matrice-valida', 1, [5350, 3250, 1400], 10000)
struct('le:answer', 'passi', 'matrice-valida', 2, [495500, 342750, 161750], 1000000)
struct('le:answer', 'passi', 'matrice-valida', 3, [47111250, 35468750, 17420000], 100000000)
struct('le:answer', 'passi', 'riga-incompleta', 0, [60, 30, 10], 100)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
