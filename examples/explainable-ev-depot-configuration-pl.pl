% A depot chooses an electric-vehicle charger from a small catalog. Each
% charger is compared with the site's power, the charge rate it needs, its
% connector and its electrical supply, and the cheapest compatible one is
% recommended. Power is in kilowatts and costs in cents; the catalog values
% are illustrative.
%
% eyemind recommends fleet22, the only compatible charger, and explains the
% others: rapid50 needs 80 kW of site power where 60 are available, budget11
% charges at 11 kW where 22 are required, and legacy22 has a type2 connector.
% rapid50 would fit with 20 kW more site power. It shows negation, a minimum
% with aggregate_all, and the failed requirements as explanations.

site(depot_a, 60, 22, ccs2, three_phase).

% charger(Name, ChargeKw, SiteRequirementKw, Connector, Supply, CostCents).
charger(fleet22, 22, 45, ccs2, three_phase, 600000).
charger(rapid50, 50, 80, ccs2, three_phase, 900000).
charger(budget11, 11, 25, ccs2, three_phase, 220000).
charger(legacy22, 22, 45, type2, three_phase, 350000).

% Each failed requirement is a blocker that names what was offered and
% what was needed.
blocker(Site, Product, insufficient_site_power(Available, Needed)) :-
    site(Site, Available, _, _, _),
    charger(Product, _, Needed, _, _, _),
    Available < Needed.
blocker(Site, Product, insufficient_charge_rate(Offered, Required)) :-
    site(Site, _, Required, _, _),
    charger(Product, Offered, _, _, _, _),
    Offered < Required.
blocker(Site, Product, connector_mismatch(Offered, Required)) :-
    site(Site, _, _, Required, _),
    charger(Product, _, _, Offered, _, _),
    Offered \= Required.
blocker(Site, Product, supply_mismatch(Offered, Required)) :-
    site(Site, _, _, _, Required),
    charger(Product, _, _, _, Offered, _),
    Offered \= Required.
has_blocker(Site, Product) :- blocker(Site, Product, _).

% A charger without blockers is compatible, and the cheapest compatible one
% is recommended.
compatible(Site, Product) :-
    site(Site, _, _, _, _),
    charger(Product, _, _, _, _, _),
    \+ has_blocker(Site, Product).
priced_option(Site, Product, Cost) :-
    compatible(Site, Product),
    charger(Product, _, _, _, _, Cost).
recommendation(Site, Product) :-
    site(Site, _, _, _, _),
    aggregate_all(min(Cost), priced_option(Site, Candidate, Cost), Minimum),
    priced_option(Site, Product, Minimum).

% A required change names the requirement to recheck; it does not claim
% that existing hardware can be modified.
required_change(Site, Product, increase_site_power_to(Needed)) :-
    blocker(Site, Product, insufficient_site_power(_, Needed)).
required_change(Site, Product, choose_charger_at_least_kw(Required)) :-
    blocker(Site, Product, insufficient_charge_rate(_, Required)).
required_change(Site, Product, choose_connector(Required)) :-
    blocker(Site, Product, connector_mismatch(_, Required)).
required_change(Site, Product, choose_supply(Required)) :-
    blocker(Site, Product, supply_mismatch(_, Required)).

% The extra site power a charger needs when all its other requirements
% already match.
power_upgrade(Site, Product, ExtraKw) :-
    site(Site, Available, RequiredCharge, Connector, Supply),
    charger(Product, OfferedCharge, Needed, Connector, Supply, _),
    OfferedCharge >= RequiredCharge,
    Needed > Available,
    ExtraKw is Needed - Available.

?- recommendation(Site, Product).
?- blocker(Site, Product, Reason).
?- required_change(Site, Product, Change).
?- power_upgrade(Site, Product, ExtraKw).
?- check(recommendation(depot_a, fleet22)).
?- check(blocker(depot_a, rapid50, insufficient_site_power(60, 80))).
?- check(blocker(depot_a, budget11, insufficient_charge_rate(11, 22))).
?- check(blocker(depot_a, legacy22, connector_mismatch(type2, ccs2))).
?- check(power_upgrade(depot_a, rapid50, 20)).
?- check(\+ power_upgrade(depot_a, budget11, 0)).
?- check(aggregate_all(count, compatible(Site, Product), 1)).
?- check(aggregate_all(count, blocker(Site, Product, Reason), 3)).
