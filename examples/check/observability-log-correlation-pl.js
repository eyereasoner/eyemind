// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 2, ['l1', 'ts', '2026-06-18T10:00:00Z'])
struct('$pl:answer', 2, ['l2', 'ts', '2026-06-18T10:00:03Z'])
struct('$pl:answer', 2, ['l3', 'ts', '2026-06-18T10:01:12Z'])
struct('$pl:answer', 2, ['l1', 'level', 'warn'])
struct('$pl:answer', 2, ['l2', 'level', 'error'])
struct('$pl:answer', 2, ['l3', 'level', 'info'])
struct('$pl:check', 6)
struct('$pl:answer', 2, ['l1', 'event', 'login_failed'])
struct('$pl:answer', 2, ['l2', 'event', 'payment_denied'])
struct('$pl:answer', 2, ['l3', 'event', 'login_success'])
struct('$pl:check', 7)
struct('$pl:answer', 2, ['l1', 'user', 'alice'])
struct('$pl:answer', 2, ['l2', 'user', 'alice'])
struct('$pl:answer', 2, ['l3', 'user', 'bob'])
struct('$pl:check', 8)
struct('$pl:answer', 2, ['l1', 'ip', '203.0.113.9'])
struct('$pl:answer', 2, ['l2', 'ip', '203.0.113.9'])
struct('$pl:answer', 2, ['l3', 'ip', '198.51.100.4'])
struct('$pl:answer', 1, ['l1', 'login_failed', 'alice', '203.0.113.9', '4bf92f3577b34da6a3ce929d0e0e4736'])
struct('$pl:answer', 1, ['l2', 'payment_denied', 'alice', '203.0.113.9', '4bf92f3577b34da6a3ce929d0e0e4736'])
struct('$pl:answer', 1, ['l3', 'login_success', 'bob', '198.51.100.4', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'])
struct('$pl:answer', 2, ['l1', 'trace_id', '4bf92f3577b34da6a3ce929d0e0e4736'])
struct('$pl:answer', 2, ['l2', 'trace_id', '4bf92f3577b34da6a3ce929d0e0e4736'])
struct('$pl:answer', 2, ['l3', 'trace_id', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'])
struct('$pl:answer', 3, ['alice', '4bf92f3577b34da6a3ce929d0e0e4736', '203.0.113.9'])
struct('$pl:check', 5)
struct('$pl:answer', 2, ['l1', 'span_id', '00f067aa0ba902b7'])
struct('$pl:answer', 2, ['l2', 'span_id', 'aaf067aa0ba90000'])
struct('$pl:answer', 2, ['l3', 'span_id', 'bbbbbbbbbbbbbbbb'])
struct('$pl:answer', 2, ['l1', 'flags', '01'])
struct('$pl:answer', 2, ['l2', 'flags', '01'])
struct('$pl:answer', 2, ['l3', 'flags', '01'])
struct('$pl:check', 9)
struct('$pl:answer', 4, ['noise'])
struct('$pl:check', 10)
struct('$pl:check', 11)
struct('$pl:check', 12)
struct('$pl:check', 13)
struct('$pl:check', 14)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
