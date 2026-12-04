% Answer 1
job_shop_answer(best_makespan, 9).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 3, 5),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 5, 8)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 3, 5),
        op(j2_lathe, 1, 3),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 5, 8)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 2, 5),
        op(j1_lathe, 5, 7),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 0, 2),
        op(j3_lathe, 2, 5)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 3, 5),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 6, 9)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 3, 5),
        op(j2_lathe, 1, 3),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 6, 9)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 4, 6),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 6, 9)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 4, 6),
        op(j2_lathe, 1, 3),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 6, 9)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 0, 3),
        op(j1_lathe, 4, 6),
        op(j2_lathe, 2, 4),
        op(j2_mill, 5, 9),
        op(j3_mill, 3, 5),
        op(j3_lathe, 6, 9)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 2, 5),
        op(j1_lathe, 6, 8),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 0, 2),
        op(j3_lathe, 2, 5)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 2, 5),
        op(j1_lathe, 6, 8),
        op(j2_lathe, 0, 2),
        op(j2_mill, 5, 9),
        op(j3_mill, 0, 2),
        op(j3_lathe, 3, 6)
    ]
).
job_shop_answer(
    best_schedule,
    [
        op(j1_mill, 2, 5),
        op(j1_lathe, 6, 8),
        op(j2_lathe, 1, 3),
        op(j2_mill, 5, 9),
        op(j3_mill, 0, 2),
        op(j3_lathe, 3, 6)
    ]
).
job_shop_answer(feasible_schedule_count, 35).

% Goal check 2
check_result(2, true).

% Goal check 3
check_result(3, true).

% Goal check 4
check_result(4, true).

% Goal check 5
check_result(5, true).
