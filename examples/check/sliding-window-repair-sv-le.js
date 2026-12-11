// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'konflikter', 'dörrlogg', 4)
struct('le:answer', 'konflikter', 'dörrlogg', 5)
struct('le:answer', 'ändringar', 'dörrlogg', 5, 5, 'nytillkommen')
struct('le:answer', 'ändringar', 'dörrlogg', 6, 6, 'nytillkommen')
struct('le:answer', 'ändringar', 'dörrlogg', 5, 2, 'utgången')
struct('le:answer', 'ändringar', 'dörrlogg', 6, 3, 'utgången')
struct('le:answer', 'omdömen', 'dörrlogg', 5, 'stängd')
struct('le:answer', 'omdömen', 'dörrlogg', 6, 'stängd')
struct('le:answer', 'omdömen', 'dörrlogg', 4, 'olöst')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
