% Answer 1
end_to_end_latency(edge_path, 47.0).

% Answer 2
status(edge_path, sla_compliant).

% Answer 3
reason(edge_path, "path latency including jitter is below the SLA limit").

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).

% Goal check 6
check_result(6, true).

% Goal check 7
check_result(7, true).

% Goal check 8
check_result(8, true).
