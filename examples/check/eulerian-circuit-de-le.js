// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Grade', 'sechs Knoten', 'v1', 4)
struct('le:answer', 'Grade', 'sechs Knoten', 'v2', 4)
struct('le:answer', 'Grade', 'sechs Knoten', 'v3', 4)
struct('le:answer', 'Grade', 'sechs Knoten', 'v4', 4)
struct('le:answer', 'Grade', 'sechs Knoten', 'v5', 2)
struct('le:answer', 'Grade', 'sechs Knoten', 'v6', 4)
struct('le:answer', 'Grade', 'offene Kette', 'v1', 1)
struct('le:answer', 'Grade', 'offene Kette', 'v2', 2)
struct('le:answer', 'Grade', 'offene Kette', 'v3', 1)
struct('le:answer', 'Grade', 'zwei Dreiecke', 'v1', 2)
struct('le:answer', 'Grade', 'zwei Dreiecke', 'v2', 2)
struct('le:answer', 'Grade', 'zwei Dreiecke', 'v3', 2)
struct('le:answer', 'Grade', 'zwei Dreiecke', 'v4', 2)
struct('le:answer', 'Grade', 'zwei Dreiecke', 'v5', 2)
struct('le:answer', 'Grade', 'zwei Dreiecke', 'v6', 2)
struct('le:answer', 'Kreise', 'sechs Knoten', 'Kreis vorhanden')
struct('le:answer', 'Kreise', 'offene Kette', 'ungerader Grad')
struct('le:answer', 'Kreise', 'zwei Dreiecke', 'nicht zusammenhängend')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
