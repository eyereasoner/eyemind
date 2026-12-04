% A canary deployment serves 5,000 requests with 75 errors and a 180 ms
% 95th-percentile latency, against a 1 percent error budget and a 200 ms
% latency limit. The measurements and thresholds are illustrative, and the
% result is a recommendation recorded as a relation; nothing is deployed.
%
% eyemind finds an error rate of 0.015, which exceeds the budget, so it
% recommends rollback, while the latency check still reports ok. It shows
% float arithmetic with is/2, float comparisons, and a goal check that
% compares a float within a tolerance.

canary(canary42, 5000.0, 75.0, 180.0).
threshold(canary42, maximum_error_rate, 0.01).
threshold(canary42, maximum_p95_latency_ms, 200.0).

error_rate(Release, Rate) :-
  canary(Release, Requests, Errors, _p95latency),
  (Rate is Errors / Requests).

% Latency is judged on its own, so a release can pass it and still be
% rolled back for its errors.
latency_ok(Release) :-
  canary(Release, _requests, _errors, P95latency),
  threshold(Release, maximum_p95_latency_ms, Maximum),
  (P95latency < Maximum).

error_budget_exceeded(Release) :-
  error_rate(Release, Rate),
  threshold(Release, maximum_error_rate, Maximum),
  (Rate > Maximum).

rollback_recommended(Release) :-
  error_budget_exceeded(Release).

% The report relations name the results for a reader.
errorRate(Release, Rate) :-
  error_rate(Release, Rate).

p95Latency_ms(Release, P95latency) :-
  canary(Release, _requests, _errors, P95latency).

latencyCheck(Release, ok) :-
  latency_ok(Release).

status(Release, rollback_recommended) :-
  rollback_recommended(Release).

reason(Release, "canary error rate exceeds the allowed budget") :-
  rollback_recommended(Release).

?- error_rate(Release, Rate).
?- latencyCheck(Release, Result).
?- status(Release, Status).

?- check((error_rate(canary42, Rate), abs(Rate-0.015) < 1.0e-12)).
?- check(latency_ok(canary42)).
?- check(error_budget_exceeded(canary42)).
?- check(rollback_recommended(canary42)).
