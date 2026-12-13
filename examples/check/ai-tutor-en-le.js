// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'sources', 'observed', 'the preprint', 'class 2026')
struct('le:answer', 'sources', 'observed', 'the journal article', 'class 2026')
struct('le:answer', 'sources', 'observed', 'the follow-up', 'class 2026')
struct('le:answer', 'sources', 'balanced', 'the preprint', 'class 2026')
struct('le:answer', 'sources', 'balanced', 'the journal article', 'class 2026')
struct('le:answer', 'sources', 'balanced', 'the follow-up', 'class 2026')
struct('le:answer', 'evidence', 'observed', 'class 2026')
struct('le:answer', 'evidence', 'balanced', 'class 2026')
struct('le:answer', 'totals', 'observed', 'the tutor', 74, 100)
struct('le:answer', 'totals', 'observed', 'the workbook', 36, 100)
struct('le:answer', 'totals', 'balanced', 'the tutor', 50, 100)
struct('le:answer', 'totals', 'balanced', 'the workbook', 60, 100)
struct('le:answer', 'winners', 'observed', 'the tutor', 'the whole class')
struct('le:answer', 'winners', 'observed', 'the workbook', 'the higher group')
struct('le:answer', 'winners', 'observed', 'the workbook', 'the lower group')
struct('le:answer', 'winners', 'balanced', 'the workbook', 'the whole class')
struct('le:answer', 'winners', 'balanced', 'the workbook', 'the higher group')
struct('le:answer', 'winners', 'balanced', 'the workbook', 'the lower group')
struct('le:answer', 'reversal', 'observed')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
