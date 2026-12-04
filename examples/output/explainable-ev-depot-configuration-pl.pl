% Answer 1
recommendation(depot_a, fleet22).

% Answer 2
blocker(depot_a, legacy22, connector_mismatch(type2, ccs2)).
blocker(depot_a, rapid50, insufficient_site_power(60, 80)).
blocker(depot_a, budget11, insufficient_charge_rate(11, 22)).

% Answer 3
required_change(depot_a, legacy22, choose_connector(ccs2)).
required_change(depot_a, rapid50, increase_site_power_to(80)).
required_change(depot_a, budget11, choose_charger_at_least_kw(22)).

% Answer 4
power_upgrade(depot_a, rapid50, 20).

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).

% Goal check 8
check_result(8, true).

% Goal check 9
check_result(9, true).

% Goal check 10
check_result(10, true).

% Goal check 11
check_result(11, true).

% Goal check 12
check_result(12, true).
