// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 8)
struct('$pl:answer', 1, [customer('c2'), 'empty_email'])
struct('$pl:answer', 1, [customer('c1'), conflicting_email(struct('$string', 'ada@example.org'), struct('$string', 'ada.new@example.org'))])
struct('$pl:answer', 1, [order('o3'), duplicate_key('r09', 'r10')])
struct('$pl:answer', 1, [customer('c3'), 'missing_email'])
struct('$pl:answer', 1, [order('o2'), unknown_customer('c9')])
struct('$pl:answer', 1, [order('o3'), invalid_amount(-5)])
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 10)
struct('$pl:answer', 1, [record('r11'), unsupported_shape('shipment', 1)])
struct('$pl:check', 9)
struct('$pl:answer', 2, ['customer_count', 3])
struct('$pl:answer', 2, ['finding_count', 7])
struct('$pl:check', 11)
struct('$pl:check', 12)
struct('$pl:check', 13)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
