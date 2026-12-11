// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'missing', 'trees', 'centre-tree', 'permissibility', 'neighbour-consent')
struct('le:answer', 'missing', 'trees', 'centre-tree', 'right-to-object', 'higher-than-party-wall')
struct('le:answer', 'missing', 'trees', 'centre-tree', 'damages', 'notice-date')
struct('le:answer', 'missing', 'trees', 'outer-tree', 'permissibility', 'neighbour-consent')
struct('le:answer', 'missing', 'trees', 'outer-tree', 'right-to-object', 'higher-than-party-wall')
struct('le:answer', 'missing', 'trees', 'outer-tree', 'damages', 'notice-date')
struct('le:answer', 'centimetres', 'trees', 'centre-tree', 100, 'fictieve APV 2.75')
struct('le:answer', 'centimetres', 'trees', 'outer-tree', 200, 'BW 5:42 lid 2')
struct('le:answer', 'metres', 'trees', 'centre-tree', 1)
struct('le:answer', 'metres', 'trees', 'outer-tree', 2)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
