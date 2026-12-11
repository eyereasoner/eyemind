// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'konflikty', 'dziennik drzwi', 4)
struct('le:answer', 'konflikty', 'dziennik drzwi', 5)
struct('le:answer', 'zmiany', 'dziennik drzwi', 5, 5, 'dodany')
struct('le:answer', 'zmiany', 'dziennik drzwi', 6, 6, 'dodany')
struct('le:answer', 'zmiany', 'dziennik drzwi', 5, 2, 'wygasł')
struct('le:answer', 'zmiany', 'dziennik drzwi', 6, 3, 'wygasł')
struct('le:answer', 'werdykty', 'dziennik drzwi', 5, 'zamknięte')
struct('le:answer', 'werdykty', 'dziennik drzwi', 6, 'zamknięte')
struct('le:answer', 'werdykty', 'dziennik drzwi', 4, 'nierozstrzygnięte')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
