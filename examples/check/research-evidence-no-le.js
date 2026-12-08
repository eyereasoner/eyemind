// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'rapporter', 'publiseringsforløp', 'pilotrapport', 'avkjøling', 'takpilot', date(2026, 2, 10))
struct('le:answer', 'rapporter', 'publiseringsforløp', 'pilotrapport', 'avkjøling', 'takpilot', date(2026, 3, 10))
struct('le:answer', 'rapporter', 'publiseringsforløp', 'replikasjonsrapport', 'uklar-effekt', 'takreplikasjon', date(2026, 3, 10))
struct('le:answer', 'rapporter', 'publiseringsforløp', 'pilotrapport', 'avkjøling', 'takpilot', date(2026, 4, 10))
struct('le:answer', 'rapporter', 'publiseringsforløp', 'rettelsesrapport', 'avkjøling', 'takreplikasjon', date(2026, 4, 10))
struct('le:answer', 'vurderinger', 'publiseringsforløp', date(2026, 1, 31), 'ingen-funn')
struct('le:answer', 'vurderinger', 'publiseringsforløp', date(2026, 2, 10), 'foreløpig-støtte')
struct('le:answer', 'vurderinger', 'publiseringsforløp', date(2026, 3, 10), 'blandede-funn')
struct('le:answer', 'vurderinger', 'publiseringsforløp', date(2026, 4, 10), 'replikert-støtte')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
