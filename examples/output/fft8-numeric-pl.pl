% Answer 1
spectrum(
    ramp,
    [
        c(28.0, 0.0),
        c(-4.0, 9.65685425),
        c(-4.0, 4.0),
        c(-4.0, 1.65685425),
        c(-4.0, 0.0),
        c(-4.0, -1.65685425),
        c(-4.0, -4.0),
        c(-4.0, -9.65685425)
    ]
).

% Answer 2
spectrum(
    alternating,
    [
        c(0.0, 0.0),
        c(0.0, 0.0),
        c(0.0, 0.0),
        c(0.0, 0.0),
        c(8.0, 0.0),
        c(0.0, 0.0),
        c(0.0, 0.0),
        c(0.0, 0.0)
    ]
).

% Goal check 3
check_result(3, true).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).
