% A buck converter steps a 24 V DC supply down to 5 V for a 2 A load,
% switching at 500 kHz with a 22 uH inductor and a 47 uF capacitor. Ripple is
% the variation between the minimum and maximum current or voltage during a
% switching cycle.
%
% eyemind reports the duty cycle, the inductor current ripple and the output
% voltage ripple, rounded to eight decimal places, and concludes that the
% design stays within its limits of 30% current ripple and 50 mV voltage
% ripple. The model is ideal: the inductor current stays positive and the
% capacitor has no internal resistance, and passing the limits does not
% establish control-system stability. It shows float arithmetic and
% comparisons. Inputs use volts, amperes, hertz, henries and farads.

converter(demo, 24.0, 5.0, 2.0, 500000.0, 0.000022, 0.000047).
limits(demo, 0.30, 0.05).

% The duty cycle is Vout/Vin; the inductor current ripple follows from the
% voltage across the inductor while the switch is on, and must stay below
% twice the load current so the current never reaches zero.
ripple(Name, Duty, CurrentPP, Ratio, VoltagePP) :-
  converter(Name, Vin, Vout, Load, Frequency, L, C),
  Vin > Vout, Vout > 0, Load > 0, Frequency > 0, L > 0, C > 0,
  Duty is Vout/Vin,
  CurrentPP is (Vin-Vout)*Duty/(L*Frequency),
  CurrentPP < 2*Load,
  Ratio is CurrentPP/Load,
  VoltagePP is CurrentPP/(8*Frequency*C).

within_ripple_limits(Name) :-
  ripple(Name, _, _, Ratio, Voltage), limits(Name, MaxRatio, MaxVoltage),
  Ratio =< MaxRatio, Voltage =< MaxVoltage.

% Round the report to eight decimal places; evaluate limits on raw values.
ripple_report(Name, Duty, CurrentPP, VoltagePP) :-
  ripple(Name, D, I, _, V),
  Duty is round(D*100000000)/100000000,
  CurrentPP is round(I*100000000)/100000000,
  VoltagePP is round(V*100000000)/100000000.

?- ripple_report(Name, Duty, CurrentPP, VoltagePP).
?- within_ripple_limits(Name).
?- check(within_ripple_limits(demo)).
?- check((ripple(demo, D, I, Ratio, V), abs(D-5/24) < 1.0e-12, I > 0.35, I < 0.37, Ratio < 0.30, V < 0.002)).
