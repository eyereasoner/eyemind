// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'uitgesloten', 'webwinkel', 'ketelreparatie', 'artikel 16(a)')
struct('le:answer', 'uitgesloten', 'webwinkel', 'gegraveerde-ringbestelling', 'artikel 16(c)')
struct('le:answer', 'uitgesloten', 'webwinkel', 'gezichtscrèmebestelling', 'artikel 16(e)')
struct('le:answer', 'termijnen', 'webwinkel', 'koptelefoonbestelling', date(2026, 3, 18))
struct('le:answer', 'termijnen', 'webwinkel', 'jasbestelling', date(2026, 3, 18))
struct('le:answer', 'termijnen', 'webwinkel', 'taalcursusbestelling', date(2026, 3, 16))
struct('le:answer', 'termijnen', 'webwinkel', 'koffiemachinebestelling', date(2026, 4, 24))
struct('le:answer', 'geldig', 'webwinkel', 'koptelefoonbestelling')
struct('le:answer', 'geldig', 'webwinkel', 'koffiemachinebestelling')
struct('le:answer', 'geldig', 'webwinkel', 'taalcursusbestelling')
struct('le:answer', 'laat', 'webwinkel', 'jasbestelling')
struct('le:answer', 'terugbetalingen', 'webwinkel', 125, 'koptelefoonbestelling', date(2026, 3, 29))
struct('le:answer', 'terugbetalingen', 'webwinkel', 210, 'koffiemachinebestelling', date(2026, 5, 4))
struct('le:answer', 'terugbetalingen', 'webwinkel', 300, 'taalcursusbestelling', date(2026, 3, 24))
struct('le:answer', 'ingehouden', 'webwinkel', 'koffiemachinebestelling')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
