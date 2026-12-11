// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'areas', 'side lengths', 'right triangle', 6.0)
struct('le:answer', 'areas', 'side lengths', 'equilateral triangle', 0.4330127018922193)
struct('le:answer', 'areas', 'side lengths', 'isosceles triangle', 12.0)
struct('le:answer', 'areas', 'side lengths', 'scalene triangle', 26.832815729997478)
struct('le:answer', 'areas', 'side lengths', 'collinear case', 0.0)
struct('le:answer', 'areas', 'side lengths', 'fractional sides', 5.84605155211618)
struct('le:answer', 'checks', 'side lengths', 'right triangle')
struct('le:answer', 'checks', 'side lengths', 'equilateral triangle')
struct('le:answer', 'checks', 'side lengths', 'isosceles triangle')
struct('le:answer', 'checks', 'side lengths', 'scalene triangle')
struct('le:answer', 'checks', 'side lengths', 'collinear case')
struct('le:answer', 'checks', 'side lengths', 'fractional sides')
struct('le:answer', 'statuses', 'side lengths', 'right triangle', 'proper')
struct('le:answer', 'statuses', 'side lengths', 'equilateral triangle', 'proper')
struct('le:answer', 'statuses', 'side lengths', 'isosceles triangle', 'proper')
struct('le:answer', 'statuses', 'side lengths', 'scalene triangle', 'proper')
struct('le:answer', 'statuses', 'side lengths', 'fractional sides', 'proper')
struct('le:answer', 'statuses', 'side lengths', 'collinear case', 'degenerate')
struct('le:answer', 'statuses', 'side lengths', 'too long', 'invalid')
struct('le:answer', 'statuses', 'side lengths', 'zero side', 'invalid')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
