% An enzyme assay follows Michaelis-Menten kinetics, rate = Vmax S / (Km + S),
% and a competitive inhibitor raises the effective Km by the factor
% 1 + I / Ki. The assay values are illustrative: concentrations in
% micromolar, rates in micromolar per second.
%
% eyemind concludes that the inhibitor raises Km from 30 to 90, lowering the
% rate from 75 to about 42.857, a fractional decrease of 3/7 that exceeds the
% 0.25 significance threshold. It shows floats, arithmetic with is/2, a chain
% of derived quantities and goal checks with a tolerance.

assay(assay1, vmax_uM_s, 120.0).
assay(assay1, substrate_uM, 50.0).
assay(assay1, km_uM, 30.0).
assay(assay1, inhibitor_uM, 10.0).
assay(assay1, ki_uM, 5.0).
threshold(assay1, significant_inhibition_fraction, 0.25).

% A competitive inhibitor multiplies Km by 1 + I / Ki.
competitive_multiplier(Assay, Multiplier) :-
    assay(Assay, inhibitor_uM, Inhibitor),
    assay(Assay, ki_uM, Ki),
    Ratio is Inhibitor / Ki,
    Multiplier is 1.0 + Ratio.

effective_km(Assay, EffectiveKm) :-
    assay(Assay, km_uM, Km),
    competitive_multiplier(Assay, Multiplier),
    EffectiveKm is Km * Multiplier.

% The Michaelis-Menten rate without and with the inhibitor.
uninhibited_rate(Assay, Rate) :-
    assay(Assay, vmax_uM_s, Vmax),
    assay(Assay, substrate_uM, Substrate),
    assay(Assay, km_uM, Km),
    Numerator is Vmax * Substrate,
    Denominator is Km + Substrate,
    Rate is Numerator / Denominator.

inhibited_rate(Assay, Rate) :-
    assay(Assay, vmax_uM_s, Vmax),
    assay(Assay, substrate_uM, Substrate),
    effective_km(Assay, EffectiveKm),
    Numerator is Vmax * Substrate,
    Denominator is EffectiveKm + Substrate,
    Rate is Numerator / Denominator.

inhibition_fraction(Assay, Fraction) :-
    uninhibited_rate(Assay, Uninhibited),
    inhibited_rate(Assay, Inhibited),
    Delta is Uninhibited - Inhibited,
    Fraction is Delta / Uninhibited.

significant_inhibition(Assay) :-
    inhibition_fraction(Assay, Fraction),
    threshold(Assay, significant_inhibition_fraction, Limit),
    Fraction > Limit.

status(Assay, significant_inhibition) :-
    significant_inhibition(Assay).

reason(Assay, "competitive inhibitor raises effective Km and lowers reaction rate") :-
    significant_inhibition(Assay).

?- effective_km(Assay, EffectiveKm).
?- uninhibited_rate(Assay, Rate).
?- inhibited_rate(Assay, Rate).
?- status(Assay, Status).
?- reason(Assay, Reason).
?- check(effective_km(assay1, 90.0)).
?- check(uninhibited_rate(assay1, 75.0)).
?- check((inhibited_rate(assay1, R), abs(R - 300 / 7) < 1.0e-10)).
?- check((inhibition_fraction(assay1, F), abs(F - 3 / 7) < 1.0e-12)).
?- check(significant_inhibition(assay1)).
