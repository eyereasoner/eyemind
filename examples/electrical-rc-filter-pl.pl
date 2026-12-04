% A low-pass filter is made from a 10 kilohm resistor and a 1 microfarad
% capacitor. Its time constant is R * C seconds and its cutoff frequency
% 1 / (2 * pi * R * C) hertz, for ideal components with no load on the
% output and no tolerances.
%
% eyemind finds a time constant of 0.01 seconds and a cutoff of
% 15.91549431 hertz, rounded to eight decimal places. It shows floats, pi,
% round, and comparisons with a tolerance in goal checks.

% components(Filter, Ohms, Farads).
components(filter1, 10000.0, 0.000001).

response(Filter, Tau, Cutoff) :-
    components(Filter, R, C), R > 0, C > 0,
    Tau is R*C,
    Cutoff is 1/(2*pi*Tau).

% round/1 needs a real and gives an integer; dividing by 100000000 keeps
% eight decimal places.
cutoff_hz(Filter, Rounded) :-
    response(Filter, _, Raw),
    Rounded is round(Raw*100000000)/100000000.

?- cutoff_hz(Filter, Cutoff).
?- response(Filter, Tau, _).
?- check(response(filter1, 0.01, _)).
?- check((response(filter1, Tau, F), abs(2*pi*Tau*F-1) < 1.0e-12)).
?- check((response(filter1, _, F), F > 15.91, F < 15.92)).
