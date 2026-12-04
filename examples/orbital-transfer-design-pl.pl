% A Hohmann transfer is an elliptical path that joins two circular orbits
% around the Sun in the same plane, here those of Earth and Mars.
%
% eyemind estimates the total speed change, about 5.59 km/s, and the travel
% time, about 259 days, rounded to six decimal places. Only the Sun's
% gravity and instantaneous speed changes at departure and arrival count;
% launch, capture, plane changes and other bodies are left out. It shows
% float arithmetic with sqrt, pi and powers. Radii use kilometers, the
% gravitational parameter mu km^3/s^2, speed changes km/s, and time days.

transfer(earth_mars, 132712440018.0, 149597870.7, 227939200.0).

% The vis-viva equation gives the speed on the ellipse, whose semi-major
% axis is the mean of the two radii, at each end; each speed change is its
% difference from the circular speed there. The travel time is half the
% ellipse's period.
hohmann(Name, DepartureDV, ArrivalDV, Days) :-
  transfer(Name, Mu, R1, R2), Mu > 0, R1 > 0, R2 > 0,
  Axis is (R1+R2)/2,
  DepartureDV is abs(sqrt(Mu*(2/R1-1/Axis))-sqrt(Mu/R1)),
  ArrivalDV is abs(sqrt(Mu/R2)-sqrt(Mu*(2/R2-1/Axis))),
  Days is pi*sqrt(Axis**3/Mu)/86400.

% Round displayed delta-v and days to six decimal places.
transfer_report(Name, TotalDV, Days) :-
  hohmann(Name, Departure, Arrival, Time),
  TotalDV is round((Departure+Arrival)*1000000)/1000000,
  Days is round(Time*1000000)/1000000.

?- transfer_report(Name, DeltaV, Days).
?- check((hohmann(earth_mars, D1, D2, Days), D1 > 2.9, D1 < 3.0, D2 > 2.6, D2 < 2.7, Days > 258, Days < 260)).
?- check((hohmann(earth_mars, D1, D2, _), D1+D2 < 6)).
