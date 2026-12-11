// Checked answers: these follow from the input program and are every answer of its questions.
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'public_coastline_brugge_oostende'], 2800.0, 0.012, 0.9602999999999999, 0.9503999999999999, 'low', 'none', ['t', 't', 't', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['train_gent_brugge', 'public_coastline_brugge_oostende'], 2900.0, 0.018000000000000002, 0.974025, 0.9551999999999999, 'mid', 'none', ['t', 't', 't', 't', 't'])])
struct('$pl:check', 2)
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'buy_permit_brugge', 'public_coastline_brugge_oostende'], 3250.0, 0.014, 0.941094, 0.9503999999999999, 'low', 'yes', ['t', 't', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'topup_brugge', 'public_coastline_brugge_oostende'], 3100.0, 0.015000000000000001, 0.96428475, 0.931392, 'mid', 'none', ['t', 't', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['train_gent_brugge', 'buy_permit_brugge', 'cross_corridor_brugge_oostende'], 3050.0, 0.018000000000000002, 0.9594396, 0.995, 'mid', 'yes', ['t', 't', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['train_gent_brugge', 'buy_permit_brugge', 'public_coastline_brugge_oostende'], 3350.0, 0.02, 0.9545445, 0.9551999999999999, 'mid', 'yes', ['t', 't', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'buy_permit_brugge', 'topup_brugge', 'cross_corridor_brugge_oostende'], 3250.0, 0.015000000000000001, 0.9498452039999999, 0.9702, 'mid', 'yes', ['t', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'buy_permit_brugge', 'topup_brugge', 'public_coastline_brugge_oostende'], 3550.0, 0.017, 0.944999055, 0.931392, 'mid', 'yes', ['t', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'topup_brugge', 'buy_permit_brugge', 'cross_corridor_brugge_oostende'], 3250.0, 0.015000000000000001, 0.9498452039999999, 0.9702, 'mid', 'yes', ['t', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_brugge', 'topup_brugge', 'buy_permit_brugge', 'public_coastline_brugge_oostende'], 3550.0, 0.017, 0.944999055, 0.931392, 'mid', 'yes', ['t', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'fly_kortrijk_brugge', 'quick_charge_brugge', 'public_coastline_brugge_oostende'], 5000.0, 0.024, 0.9546419025, 0.9126691199999999, 'mid', 'none', ['t', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'get_zone_permit_kortrijk', 'emergency_charge_kortrijk', 'direct_corridor_kortrijk_oostende'], 3500.0, 0.02, 0.9435600454499999, 0.86526, 'mid', 'yes', ['t', 't', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'emergency_charge_kortrijk', 'get_zone_permit_kortrijk', 'direct_corridor_kortrijk_oostende'], 3500.0, 0.019999999999999997, 0.9435600454499999, 0.86526, 'mid', 'yes', ['t', 't', 't'])])
struct('$pl:check', 3)
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'fly_kortrijk_brugge', 'buy_permit_brugge', 'quick_charge_brugge', 'cross_corridor_brugge_oostende'], 5150.0, 0.024, 0.94034675196, 0.9506969999999999, 'mid', 'yes', ['t', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'fly_kortrijk_brugge', 'quick_charge_brugge', 'buy_permit_brugge', 'cross_corridor_brugge_oostende'], 5150.0, 0.024, 0.94034675196, 0.9506969999999999, 'mid', 'yes', ['t', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'get_zone_permit_kortrijk', 'fly_kortrijk_brugge', 'quick_charge_brugge', 'cross_corridor_brugge_oostende'], 5000.0, 0.023, 0.958577964498, 0.9506969999999999, 'mid', 'yes', ['t', 't'])])
struct('$pl:answer', 1, ['d1', plan(['fly_gent_kortrijk', 'get_zone_permit_kortrijk', 'fly_kortrijk_brugge', 'quick_charge_brugge', 'public_coastline_brugge_oostende'], 5300.0, 0.025, 0.9536872605975, 0.9126691199999999, 'mid', 'yes', ['t', 't'])])
struct('$pl:check', 4)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
