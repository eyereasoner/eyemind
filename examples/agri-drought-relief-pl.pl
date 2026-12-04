% A farm applies for drought relief. Under this illustrative policy a farm
% qualifies when its area is at least 5 hectares, rainfall over the last 30
% days is below 20 millimeters, and yield has fallen by at least 30
% kilograms per hectare, as an absolute drop rather than a percentage.
%
% Farm Alpha meets all three tests, so application dr01 gains the status
% approved beside submitted, and one payment record of its own. Submitted
% stays a recorded status: no fact is replaced and no payment is sent. It
% shows a tabled test, a comparison of computed values, a fresh witness, and
% goal checks with aggregate_all and negation.

:- table qualifies/4.

application(dr01, drought_relief, alpha).
status(dr01, submitted).
evidence(dr01, area).
evidence(dr01, rainfall).
evidence(dr01, yield).

% farm(Name, AreaHectares, RainMillimeters, BaselineYield, CurrentYield).
farm(alpha, 8, 12, 100, 60).

% The three tests of the policy; the drop is Baseline - Current.
qualifies(Area, Rain, Baseline, Current) :-
    Area >= 5, Rain < 20, Drop is Baseline-Current, Drop >= 30.

eligible(App, true) :-
    application(App, drought_relief, Farm),
    farm(Farm, Area, Rain, Baseline, Current),
    qualifies(Area, Rain, Baseline, Current).

% A decision adds a status; rejection needs an explicit false eligibility,
% so missing evidence does not reject an application.
status(App, approved) :- eligible(App, true), status(App, submitted).
status(App, rejected) :- eligible(App, false), status(App, submitted).

% An approved application gets a new payment record.
issued_payment(App, Payment) :- status(App, approved), fresh(Payment).

?- status(Application, Status).
?- issued_payment(Application, Payment).
?- check(eligible(dr01, true)).
?- check(status(dr01, approved)).
?- check(status(dr01, submitted)).
?- check(aggregate_all(count, issued_payment(dr01, Payment), 1)).
?- check(aggregate_all(count, evidence(dr01, Kind), 3)).
?- check(qualifies(5, 19, 100, 70)).
?- check(\+ qualifies(4, 12, 100, 60)).
?- check(\+ qualifies(8, 20, 100, 60)).
?- check(\+ qualifies(8, 12, 100, 71)).
?- check(\+ status(dr01, rejected)).
