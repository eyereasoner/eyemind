// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'rapporti', 'registro delle pubblicazioni', 'rapporto-pilota', 'raffreddamento', 'pilota-tetto', date(2026, 2, 10))
struct('le:answer', 'rapporti', 'registro delle pubblicazioni', 'rapporto-pilota', 'raffreddamento', 'pilota-tetto', date(2026, 3, 10))
struct('le:answer', 'rapporti', 'registro delle pubblicazioni', 'rapporto-di-replica', 'effetto-incerto', 'replica-tetto', date(2026, 3, 10))
struct('le:answer', 'rapporti', 'registro delle pubblicazioni', 'rapporto-pilota', 'raffreddamento', 'pilota-tetto', date(2026, 4, 10))
struct('le:answer', 'rapporti', 'registro delle pubblicazioni', 'rapporto-corretto', 'raffreddamento', 'replica-tetto', date(2026, 4, 10))
struct('le:answer', 'valutazioni', 'registro delle pubblicazioni', date(2026, 1, 31), 'nessun-risultato')
struct('le:answer', 'valutazioni', 'registro delle pubblicazioni', date(2026, 2, 10), 'sostegno-preliminare')
struct('le:answer', 'valutazioni', 'registro delle pubblicazioni', date(2026, 3, 10), 'risultati-misti')
struct('le:answer', 'valutazioni', 'registro delle pubblicazioni', date(2026, 4, 10), 'sostegno-replicato')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
