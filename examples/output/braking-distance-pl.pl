% Answer 1
gap_status(city_dry, sufficient_in_model).
gap_status(city_wet, sufficient_in_model).
gap_status(highway_short_gap, insufficient_in_model).
gap_status(city_ice, insufficient_in_model).

% Answer 2
stopping_distance_m(city_dry, 26.222066).
stopping_distance_m(highway_short_gap, 77.088265).
stopping_distance_m(city_wet, 38.544133).
stopping_distance_m(city_ice, 63.188265).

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
