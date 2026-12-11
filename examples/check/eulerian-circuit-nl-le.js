// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'graden', 'zes knopen', 'v1', 4)
struct('le:answer', 'graden', 'zes knopen', 'v2', 4)
struct('le:answer', 'graden', 'zes knopen', 'v3', 4)
struct('le:answer', 'graden', 'zes knopen', 'v4', 4)
struct('le:answer', 'graden', 'zes knopen', 'v5', 2)
struct('le:answer', 'graden', 'zes knopen', 'v6', 4)
struct('le:answer', 'graden', 'open keten', 'v1', 1)
struct('le:answer', 'graden', 'open keten', 'v2', 2)
struct('le:answer', 'graden', 'open keten', 'v3', 1)
struct('le:answer', 'graden', 'twee driehoeken', 'v1', 2)
struct('le:answer', 'graden', 'twee driehoeken', 'v2', 2)
struct('le:answer', 'graden', 'twee driehoeken', 'v3', 2)
struct('le:answer', 'graden', 'twee driehoeken', 'v4', 2)
struct('le:answer', 'graden', 'twee driehoeken', 'v5', 2)
struct('le:answer', 'graden', 'twee driehoeken', 'v6', 2)
struct('le:answer', 'circuits', 'zes knopen', 'circuit bestaat')
struct('le:answer', 'circuits', 'open keten', 'oneven graad')
struct('le:answer', 'circuits', 'twee driehoeken', 'niet samenhangend')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
