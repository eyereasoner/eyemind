// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'trasy', 'otwarte drzwi', 'wejście', 'dziedziniec', 'galeria')
struct('le:answer', 'trasy', 'otwarte drzwi', 'dziedziniec', 'sala wschodnia', 'sala zachodnia')
struct('le:answer', 'trasy', 'otwarte drzwi', 'galeria', 'sala zachodnia', 'atrium')
struct('le:answer', 'trasy', 'zamknięte atrium', 'wejście', 'dziedziniec', 'galeria')
struct('le:answer', 'trasy', 'zamknięte atrium', 'dziedziniec', 'sala wschodnia', 'sala zachodnia')
struct('le:answer', 'trasy', 'zamknięte atrium', 'galeria', 'sala zachodnia', 'atrium')
struct('le:answer', 'dostęp', 'otwarte drzwi')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
