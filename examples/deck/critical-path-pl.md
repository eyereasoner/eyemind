# The critical path of a release

*Tabled recursion over task dependencies finds the schedule and the tasks that set the launch date.*

[critical-path-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/critical-path-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/critical-path-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/critical-path-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/critical-path-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=critical-path-pl)

## The question

A team plans a release in eleven tasks, each with a duration in days and the
tasks that must finish first. When can each task start and finish, how long
does the release take, and which tasks would delay the launch if they slipped?

## Intuitive answer

The release takes 23 days, and seven tasks leave no room for delay. A task can start when the slowest task before it
is done. So the longest chain decides the date. Tasks on that chain are critical: one day late there is one day late
for all. The others have some slack.

## Historical background

James E. Kelley Jr. and Morgan R. Walker presented critical-path planning and
scheduling in 1959 as a tool for coordinating work on industrial projects. The
method separates the durations of tasks from the constraints on their order;
here both are facts, and the schedule follows from them by rules.
[Kelley and Walker, Critical-Path Planning and Scheduling](https://doi.org/10.1145/1460299.1460318)

## What we tell eyemind

A task starts when the last of its predecessors finishes, and a task without
predecessors starts at day 0. `earliest_start/2`, `latest_finish/2` and
`finish_time/2` call each other over the dependency lists, and the `table`
directive makes them demand-driven, so each task's times are computed once.
`project_finish/1` takes the maximum finish over every task with
`aggregate_all(max(Time), ...)`, and `critical_chain/2` follows the
predecessors that finish on the day their task starts, back from the final
task.

## What eyemind concludes

The release takes 23 days, and seven tasks are critical:

```js
struct('$pl:answer', 1, ['project_finish', 23])
struct('$pl:answer', 1, ['schedule', task('integration', 15, 19)])
```

```text
critical_path_answer(critical_task, launch).
critical_path_answer(critical_task, security_review).
critical_path_answer(critical_task, integration).
critical_path_answer(critical_task, backend).
critical_path_answer(critical_task, database).
critical_path_answer(critical_task, architecture).
critical_path_answer(critical_task, requirements).
```

The frontend finishes on day 9, but integration waits for the backend until
day 15, so a goal check confirms that the frontend is not critical.

## What the proof establishes

The saved proof is **checked**. The maximum rests on a complete listing of
the finish times, and every time replays the firing that derived it from its
predecessors' times.

## Try it

```sh
node bin/eyemind.js examples/critical-path-pl.pl
node bin/eyemind.js --check-proof examples/proof/critical-path-pl.jsonld examples/critical-path-pl.pl
```
