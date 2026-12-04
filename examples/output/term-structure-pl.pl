% Answer 1
record_shape(unexpected(on), unexpected, 1).
record_shape(temperature(room, 21), temperature, 2).
record_shape(location(sensor, north), location, 2).
record_shape(location(sensor, north, 3), location, 3).

% Answer 2
rejected(unexpected(on), unexpected, 1).
rejected(location(sensor, north), location, 2).

% Answer 3
receipt(temperature(room, 21), accepted_record(temperature, [room, 21])).
receipt(location(sensor, north, 3), accepted_record(location, [sensor, north, 3])).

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
