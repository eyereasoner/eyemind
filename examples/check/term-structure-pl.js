// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 11)
struct('$pl:check', 12)
struct('$pl:check', 13)
struct('$pl:answer', 1, [unexpected('on'), 'unexpected', 1])
struct('$pl:answer', 2, [unexpected('on'), 'unexpected', 1])
struct('$pl:check', 7)
struct('$pl:answer', 1, [temperature('room', 21), 'temperature', 2])
struct('$pl:answer', 1, [location('sensor', 'north'), 'location', 2])
struct('$pl:answer', 2, [location('sensor', 'north'), 'location', 2])
struct('$pl:answer', 3, [temperature('room', 21), accepted_record('temperature', ['room', 21])])
struct('$pl:check', 4)
struct('$pl:check', 6)
struct('$pl:check', 10)
struct('$pl:answer', 1, [location('sensor', 'north', 3), 'location', 3])
struct('$pl:answer', 3, [location('sensor', 'north', 3), accepted_record('location', ['sensor', 'north', 3])])
struct('$pl:check', 5)
struct('$pl:check', 8)
struct('$pl:check', 9)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
