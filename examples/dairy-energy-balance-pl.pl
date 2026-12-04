% Four dairy cows differ in body weight, milk yield and feed intake. Does
% each ration supply the energy the cow needs, and how much milk could it
% support after maintenance?
%
% The early-lactation cow is 43.5 MJ/day short, the late-lactation cow
% has 20.4 MJ/day to spare, and the other two are near balance. It shows
% float arithmetic over chained rules, three ranges that classify a value,
% rounding with round/1, and goal checks with a tolerance and a count.

% cow(Name, BodyWeight kg, MilkYield kg/day, FeedEnergyDensity MJ/kg dry
% matter, DryMatterIntake kg/day).
cow(early_lactation, 650.0, 40.0, 6.5, 21.0).
cow(mid_lactation, 620.0, 28.0, 6.5, 22.5).
cow(late_lactation, 650.0, 18.0, 6.5, 20.0).
cow(pasture, 600.0, 14.0, 5.3, 16.0).

% A simplified model: maintenance is 0.08 MJ per kg of body weight and
% milk takes 3.2 MJ per kg; energies are MJ/day.
maintenance(Cow, Energy) :- cow(Cow, Weight, _, _, _), Energy is 0.08*Weight.
milk_energy(Cow, Energy) :- cow(Cow, _, Yield, _, _), Energy is 3.2*Yield.
requirement(Cow, Energy) :-
    maintenance(Cow, M), milk_energy(Cow, Milk), Energy is M + Milk.
supply(Cow, Energy) :- cow(Cow, _, _, Density, Intake), Energy is Density*Intake.
balance(Cow, Energy) :- supply(Cow, S), requirement(Cow, R), Energy is S-R.
milk_supported(Cow, Milk) :- supply(Cow, S), maintenance(Cow, M), Milk is (S-M)/3.2.

% Balances from -10 through 10 inclusive are near balance.
energy_status(Cow, negative) :- balance(Cow, E), E < -10.
energy_status(Cow, near) :- balance(Cow, E), E >= -10, E =< 10.
energy_status(Cow, positive) :- balance(Cow, E), E > 10.

% The report rounds to six decimal places; the checks below use the
% unrounded balances.
report(Cow, Balance, Milk, Status) :-
    balance(Cow, E), milk_supported(Cow, M), energy_status(Cow, Status),
    Balance is round(E*1000000)/1000000, Milk is round(M*1000000)/1000000.

?- report(Cow, Balance, SupportedMilk, Status).
?- check((balance(early_lactation, E), abs(E+43.5) < 1.0e-10)).
?- check((balance(mid_lactation, E), abs(E-7.05) < 1.0e-10)).
?- check((balance(late_lactation, E), abs(E-20.4) < 1.0e-10)).
?- check((balance(pasture, E), abs(E+8) < 1.0e-10)).
?- check((milk_supported(early_lactation, M), abs(M-26.40625) < 1.0e-10)).
?- check(energy_status(mid_lactation, near)).
?- check(energy_status(late_lactation, positive)).
?- check(energy_status(pasture, near)).
?- check(aggregate_all(count, report(Cow, Balance, Milk, Status), 4)).
