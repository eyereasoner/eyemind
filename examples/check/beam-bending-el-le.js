// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'τάσεις', 'φορτία', 'ελαφρύ ράφι', 8333.333333333334)
struct('le:answer', 'τάσεις', 'φορτία', 'δοκός δαπέδου', 11250)
struct('le:answer', 'τάσεις', 'φορτία', 'υπερφορτωμένη δοκός', 22500)
struct('le:answer', 'τάσεις', 'φορτία', 'ψηλότερη δοκός', 5000)
struct('le:answer', 'αξιολογήσεις', 'φορτία', 'ελαφρύ ράφι', 'εντός ορίου')
struct('le:answer', 'αξιολογήσεις', 'φορτία', 'δοκός δαπέδου', 'εντός ορίου')
struct('le:answer', 'αξιολογήσεις', 'φορτία', 'ψηλότερη δοκός', 'εντός ορίου')
struct('le:answer', 'αξιολογήσεις', 'φορτία', 'υπερφορτωμένη δοκός', 'πάνω από το όριο')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
