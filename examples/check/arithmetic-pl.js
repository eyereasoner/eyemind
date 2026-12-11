// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 7, [[3.141592653589793, 2.718281828459045]])
struct('$pl:answer', 1, [9007199254740993])
struct('$pl:answer', 2, [[-2, -3, -1, 2]])
struct('$pl:answer', 3, [[-3, -2, -2, -2, -2.0, -0.5]])
struct('$pl:answer', 4, [[1e+21, 1000000000000000000001]])
struct('$pl:answer', 5, [6])
struct('$pl:answer', 6, [[4, 15, 11, -14, 104, 1]])
struct('$pl:answer', 8, [18.84955592153876])
struct('$pl:answer', 9, [0.9999999999999999])
struct('$pl:check', 10)
struct('$pl:check', 11)
struct('$pl:check', 12)
struct('$pl:check', 13)
struct('$pl:check', 14)
struct('$pl:check', 15)
struct('$pl:check', 16)
struct('$pl:check', 17)
struct('$pl:check', 18)
struct('$pl:check', 19)
struct('$pl:check', 20)
struct('$pl:check', 21)
struct('$pl:check', 22)
struct('$pl:check', 23)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
