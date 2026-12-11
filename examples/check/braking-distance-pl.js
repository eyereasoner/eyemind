// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['city_dry', 'sufficient_in_model'])
struct('$pl:answer', 1, ['city_wet', 'sufficient_in_model'])
struct('$pl:answer', 1, ['highway_short_gap', 'insufficient_in_model'])
struct('$pl:answer', 1, ['city_ice', 'insufficient_in_model'])
struct('$pl:answer', 2, ['city_dry', 26.222066])
struct('$pl:answer', 2, ['highway_short_gap', 77.088265])
struct('$pl:answer', 2, ['city_wet', 38.544133])
struct('$pl:answer', 2, ['city_ice', 63.188265])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 8)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
