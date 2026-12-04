% A network path crosses three links with delays of 12, 18 and 9
% milliseconds, and jitter adds 8 more. Its service-level agreement allows
% strictly less than 50 milliseconds end to end. The delays are supplied
% constants, not live measurements.
%
% eyemind concludes an end-to-end latency of 47 ms, so the path complies
% with its agreement; a latency equal to the limit would not. It shows a
% tabled recursion over a list that totals the link delays, floats and a
% strict comparison.

:- table latency_sum/2.

path(edge_path, [link_a, link_b, link_c]).
link_latency(link_a, 12.0).
link_latency(link_b, 18.0).
link_latency(link_c, 9.0).
jitter(edge_path, 8.0).
sla(edge_path, maximum_latency_ms, 50.0).

% The delays of a list of links, summed from its end.
latency_sum([], 0.0).
latency_sum([Link | Links], Total) :-
    link_latency(Link, LinkLatency),
    latency_sum(Links, Rest),
    Total is LinkLatency + Rest.

end_to_end_latency(Path, Latency) :-
    path(Path, Links),
    latency_sum(Links, LinkLatency),
    jitter(Path, Jitter),
    Latency is LinkLatency + Jitter.

% The limit is strict: a latency equal to it does not comply.
sla_compliant(Path) :-
    end_to_end_latency(Path, Latency),
    sla(Path, maximum_latency_ms, Maximum),
    Latency < Maximum.

status(Path, sla_compliant) :-
    sla_compliant(Path).

reason(Path, "path latency including jitter is below the SLA limit") :-
    sla_compliant(Path).

?- end_to_end_latency(Path, Milliseconds).
?- status(Path, Status).
?- reason(Path, Reason).
?- check(latency_sum([], 0.0)).
?- check(latency_sum([link_a, link_b, link_c], 39.0)).
?- check(end_to_end_latency(edge_path, 47.0)).
?- check(sla_compliant(edge_path)).
?- check(aggregate_all(count, status(Path, Status), 1)).
