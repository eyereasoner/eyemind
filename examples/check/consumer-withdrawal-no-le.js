// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'utelukkede', 'nettbutikk', 'kjelereparasjon', 'artikkel 16(a)')
struct('le:answer', 'utelukkede', 'nettbutikk', 'gravert-ring-ordre', 'artikkel 16(c)')
struct('le:answer', 'utelukkede', 'nettbutikk', 'ansiktskremordre', 'artikkel 16(e)')
struct('le:answer', 'frister', 'nettbutikk', 'hodetelefonordre', date(2026, 3, 18))
struct('le:answer', 'frister', 'nettbutikk', 'jakkeordre', date(2026, 3, 18))
struct('le:answer', 'frister', 'nettbutikk', 'språkkursordre', date(2026, 3, 16))
struct('le:answer', 'frister', 'nettbutikk', 'kaffemaskinordre', date(2026, 4, 24))
struct('le:answer', 'gyldige', 'nettbutikk', 'hodetelefonordre')
struct('le:answer', 'gyldige', 'nettbutikk', 'kaffemaskinordre')
struct('le:answer', 'gyldige', 'nettbutikk', 'språkkursordre')
struct('le:answer', 'for-sene', 'nettbutikk', 'jakkeordre')
struct('le:answer', 'tilbakebetalinger', 'nettbutikk', 125, 'hodetelefonordre', date(2026, 3, 29))
struct('le:answer', 'tilbakebetalinger', 'nettbutikk', 210, 'kaffemaskinordre', date(2026, 5, 4))
struct('le:answer', 'tilbakebetalinger', 'nettbutikk', 300, 'språkkursordre', date(2026, 3, 24))
struct('le:answer', 'tilbakeholdte', 'nettbutikk', 'kaffemaskinordre')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
