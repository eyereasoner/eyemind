// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:check', 8)
struct('$pl:answer', 2, ['depot_a', 'legacy22', connector_mismatch('type2', 'ccs2')])
struct('$pl:answer', 2, ['depot_a', 'rapid50', insufficient_site_power(60, 80)])
struct('$pl:answer', 2, ['depot_a', 'budget11', insufficient_charge_rate(11, 22)])
struct('$pl:answer', 3, ['depot_a', 'legacy22', choose_connector('ccs2')])
struct('$pl:answer', 3, ['depot_a', 'rapid50', increase_site_power_to(80)])
struct('$pl:answer', 3, ['depot_a', 'budget11', choose_charger_at_least_kw(22)])
struct('$pl:answer', 4, ['depot_a', 'rapid50', 20])
struct('$pl:check', 6)
struct('$pl:check', 7)
struct('$pl:check', 9)
struct('$pl:check', 10)
struct('$pl:check', 12)
struct('$pl:answer', 1, ['depot_a', 'fleet22'])
struct('$pl:check', 5)
struct('$pl:check', 11)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
