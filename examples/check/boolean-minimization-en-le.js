// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'primes', 'four inputs', [0, 0, 'either', 'either'])
struct('le:answer', 'primes', 'four inputs', [0, 'either', 'either', 1])
struct('le:answer', 'primes', 'four inputs', ['either', 'either', 1, 1])
struct('le:answer', 'minima', 'four inputs', [[0, 'either', 'either', 1], ['either', 'either', 1, 1]])
struct('le:answer', 'minima', 'four inputs', [[0, 0, 'either', 'either'], ['either', 'either', 1, 1]])
struct('le:answer', 'first cover', 'four inputs', [[0, 0, 'either', 'either'], ['either', 'either', 1, 1]])

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
