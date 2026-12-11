// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['text_record'])
struct('$pl:answer', 2, ['atom_record', '42'])
struct('$pl:answer', 2, ['text_record', struct('$string', '42')])
struct('$pl:answer', 2, ['number_record', 42])
struct('$pl:answer', 3, ['https://example.org/city/Brussels', struct('$string', 'Bruxelles')])

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
