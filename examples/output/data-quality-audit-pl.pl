% Answer 1
finding(customer(c2), empty_email).
finding(customer(c1), conflicting_email("ada@example.org", "ada.new@example.org")).
finding(order(o3), duplicate_key(r09, r10)).
finding(customer(c3), missing_email).
finding(order(o2), unknown_customer(c9)).
finding(order(o3), invalid_amount(-5)).
finding(record(r11), unsupported_shape(shipment, 1)).

% Answer 2
audit_summary(customer_count, 3).
audit_summary(finding_count, 7).

% Goal check 3
check_result(3, true).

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

% Goal check 9
check_result(9, true).

% Goal check 10
check_result(10, true).

% Goal check 11
check_result(11, true).

% Goal check 12
check_result(12, true).

% Goal check 13
check_result(13, true).
