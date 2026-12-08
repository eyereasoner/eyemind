// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'conflicts', 'negotiations', 'paper case', 'metered time exceeds elapsed time')
struct('le:answer', 'conflicts', 'negotiations', 'aligned case', 'metered time exceeds elapsed time')
struct('le:answer', 'conflicts', 'negotiations', 'brief case', 'metered time exceeds elapsed time')
struct('le:answer', 'conflicts', 'negotiations', 'late case', 'delay period exceeds elapsed time')
struct('le:answer', 'conflicts', 'negotiations', 'paper case', 'date time')
struct('le:answer', 'conflicts', 'negotiations', 'paper case', 'delay period')
struct('le:answer', 'conflicts', 'negotiations', 'paper case', 'time interval')
struct('le:answer', 'conflicts', 'negotiations', 'cutoff case', 'recurrence outside the window')
struct('le:answer', 'durations', 'negotiations', 'paper case', 'conflict', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'paper case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'aligned case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'aligned case', 'compatible', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'open case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'open case', 'compatible', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'agreed case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'agreed case', 'compatible', 'metered time')
struct('le:answer', 'durations', 'negotiations', 'agreed case', 'compatible', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'cutoff case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'cutoff case', 'compatible', 'metered time')
struct('le:answer', 'durations', 'negotiations', 'cutoff case', 'compatible', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'brief case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'brief case', 'compatible', 'metered time')
struct('le:answer', 'durations', 'negotiations', 'brief case', 'compatible', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'late case', 'compatible', 'elapsed time')
struct('le:answer', 'durations', 'negotiations', 'late case', 'compatible', 'metered time')
struct('le:answer', 'durations', 'negotiations', 'late case', 'compatible', 'delay period')
struct('le:answer', 'durations', 'negotiations', 'paper case', 'unknown', 'metered time')
struct('le:answer', 'durations', 'negotiations', 'aligned case', 'unknown', 'metered time')
struct('le:answer', 'durations', 'negotiations', 'open case', 'unknown', 'metered time')
struct('le:answer', 'dates', 'negotiations', 'aligned case', date(2026, 3, 2))
struct('le:answer', 'dates', 'negotiations', 'open case', date(2026, 3, 2))
struct('le:answer', 'dates', 'negotiations', 'agreed case', date(2026, 3, 2))
struct('le:answer', 'dates', 'negotiations', 'brief case', date(2026, 3, 2))
struct('le:answer', 'dates', 'negotiations', 'late case', date(2026, 3, 2))
struct('le:answer', 'verdicts', 'negotiations', 'paper case', 'conflict')
struct('le:answer', 'verdicts', 'negotiations', 'aligned case', 'conflict')
struct('le:answer', 'verdicts', 'negotiations', 'brief case', 'conflict')
struct('le:answer', 'verdicts', 'negotiations', 'late case', 'conflict')
struct('le:answer', 'verdicts', 'negotiations', 'cutoff case', 'conflict')
struct('le:answer', 'verdicts', 'negotiations', 'open case', 'unknown')
struct('le:answer', 'verdicts', 'negotiations', 'agreed case', 'compatible')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
