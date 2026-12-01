// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'inkomen', 'alleenstaande', 'zorgdossier', 2025, 79547, 'Awir 8')
struct('le:answer', 'toeslag', 'alleenstaande', 'zorgdossier', 2025, 157731, 'Wzt 2')
struct('le:answer', 'recht', 'alleenstaande', 'zorgdossier', 'Wzt 2')
struct('le:answer', 'motivering', 'alleenstaande', 'zorgdossier', 'Awb 3:46')
struct('le:answer', 'bezwaar', 'alleenstaande', 'zorgdossier', 6, 'Awb 6:7')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
