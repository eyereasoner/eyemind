// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'συγκρούσεις', 'αρχείο πόρτας', 4)
struct('le:answer', 'συγκρούσεις', 'αρχείο πόρτας', 5)
struct('le:answer', 'αλλαγές', 'αρχείο πόρτας', 5, 5, 'εισήλθε')
struct('le:answer', 'αλλαγές', 'αρχείο πόρτας', 6, 6, 'εισήλθε')
struct('le:answer', 'αλλαγές', 'αρχείο πόρτας', 5, 2, 'έληξε')
struct('le:answer', 'αλλαγές', 'αρχείο πόρτας', 6, 3, 'έληξε')
struct('le:answer', 'κρίσεις', 'αρχείο πόρτας', 5, 'κλειστή')
struct('le:answer', 'κρίσεις', 'αρχείο πόρτας', 6, 'κλειστή')
struct('le:answer', 'κρίσεις', 'αρχείο πόρτας', 4, 'αδιευκρίνιστο')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
