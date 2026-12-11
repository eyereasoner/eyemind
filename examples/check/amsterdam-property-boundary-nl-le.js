// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'ontbrekend', 'bomen', 'centrumboom', 'geoorloofdheid', 'toestemming-nabuur')
struct('le:answer', 'ontbrekend', 'bomen', 'centrumboom', 'verzetsrecht', 'hoger-dan-scheidsmuur')
struct('le:answer', 'ontbrekend', 'bomen', 'centrumboom', 'schadevergoeding', 'datum-aanmaning')
struct('le:answer', 'ontbrekend', 'bomen', 'buitenboom', 'geoorloofdheid', 'toestemming-nabuur')
struct('le:answer', 'ontbrekend', 'bomen', 'buitenboom', 'verzetsrecht', 'hoger-dan-scheidsmuur')
struct('le:answer', 'ontbrekend', 'bomen', 'buitenboom', 'schadevergoeding', 'datum-aanmaning')
struct('le:answer', 'centimeters', 'bomen', 'centrumboom', 100, 'fictieve APV 2.75')
struct('le:answer', 'centimeters', 'bomen', 'buitenboom', 200, 'BW 5:42 lid 2')
struct('le:answer', 'meters', 'bomen', 'centrumboom', 1)
struct('le:answer', 'meters', 'bomen', 'buitenboom', 2)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
