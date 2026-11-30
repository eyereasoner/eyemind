// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'detections', 'transit survey', 'rare wide orbit', 990, 10980)
struct('le:answer', 'detections', 'transit survey', 'short period', 198000, 206000)
struct('le:answer', 'detections', 'transit survey', 'hot Neptune', 237500, 260000)
struct('le:answer', 'detections', 'transit survey', 'hot Neptune low specificity', 237500, 312500)
struct('le:answer', 'verdicts', 'transit survey', 'short period', 'passes', 'reference')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune', 'passes', 'reference')
struct('le:answer', 'verdicts', 'transit survey', 'short period', 'passes', 'cautious')
struct('le:answer', 'verdicts', 'transit survey', 'rare wide orbit', 'passes', 'sensitivity screen')
struct('le:answer', 'verdicts', 'transit survey', 'short period', 'passes', 'sensitivity screen')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune', 'passes', 'sensitivity screen')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune low specificity', 'passes', 'sensitivity screen')
struct('le:answer', 'verdicts', 'transit survey', 'short period', 'passes', 'heuristic')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune', 'passes', 'heuristic')
struct('le:answer', 'verdicts', 'transit survey', 'rare wide orbit', 'needs review', 'reference')
struct('le:answer', 'verdicts', 'transit survey', 'rare wide orbit', 'needs review', 'heuristic')
struct('le:answer', 'verdicts', 'transit survey', 'rare wide orbit', 'needs review', 'cautious')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune', 'needs review', 'cautious')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune low specificity', 'needs review', 'reference')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune low specificity', 'needs review', 'heuristic')
struct('le:answer', 'verdicts', 'transit survey', 'hot Neptune low specificity', 'needs review', 'cautious')
struct('le:answer', 'model counts', 'transit survey', 'rare wide orbit', 1)
struct('le:answer', 'model counts', 'transit survey', 'short period', 4)
struct('le:answer', 'model counts', 'transit survey', 'hot Neptune', 3)
struct('le:answer', 'model counts', 'transit survey', 'hot Neptune low specificity', 1)

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
