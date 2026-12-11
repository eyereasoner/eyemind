// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'reports', 'publication record', 'pilot report', 'cooling', 'roof pilot', date(2026, 2, 10))
struct('le:answer', 'reports', 'publication record', 'pilot report', 'cooling', 'roof pilot', date(2026, 3, 10))
struct('le:answer', 'reports', 'publication record', 'replication report', 'unclear effect', 'roof replication', date(2026, 3, 10))
struct('le:answer', 'reports', 'publication record', 'pilot report', 'cooling', 'roof pilot', date(2026, 4, 10))
struct('le:answer', 'reports', 'publication record', 'corrected report', 'cooling', 'roof replication', date(2026, 4, 10))
struct('le:answer', 'assessments', 'publication record', date(2026, 1, 31), 'no findings')
struct('le:answer', 'assessments', 'publication record', date(2026, 2, 10), 'preliminary support')
struct('le:answer', 'assessments', 'publication record', date(2026, 3, 10), 'mixed findings')
struct('le:answer', 'assessments', 'publication record', date(2026, 4, 10), 'replicated support')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
