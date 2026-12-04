% A radioactive sample's activity halves every half-life. A sample starts at
% 80 becquerels, with a half-life of 8 hours, and is measured after 16
% hours.
%
% eyemind finds that 2.0 half-lives have passed, that 20.0 becquerels
% remain, and that the activity fell by 60.0. It shows float arithmetic with
% the power operator **. Initial activity is in becquerels (decays per
% second); half-life and elapsed time are in hours. The model assumes no
% replenishment, and the decrease is in activity, not a count of decayed
% atoms.

% sample(Name, InitialActivity, HalfLife, Elapsed).
sample(demo, 80.0, 8.0, 16.0).

% The remaining activity is the initial one times 0.5 to the number of
% half-lives elapsed.
decay(Sample, HalfLives, Remaining, Decayed) :-
  sample(Sample, Initial, HalfLife, Elapsed),
  Initial >= 0, HalfLife > 0, Elapsed >= 0,
  HalfLives is Elapsed/HalfLife,
  Remaining is Initial*0.5**HalfLives,
  Decayed is Initial-Remaining.

?- decay(Sample, HalfLives, Remaining, Decayed).
?- check(decay(demo, 2.0, 20.0, 60.0)).
?- check((sample(demo, Initial, _, _), decay(demo, _, Remaining, Decayed), Remaining+Decayed =:= Initial)).
