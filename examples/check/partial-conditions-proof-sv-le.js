// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Ada', 'Ada', 'äldre-än-65', 'födelsedatum')
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Ada', 'Ada', 'inkomst-under-gräns', 'inkomstuppgift')
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Bo', 'Bo', 'äldre-än-65', 'bevisbekräftelse')
struct('le:answer', 'grunder', 'testansökningar', 'ansökan-Bo', 'Bo', 'inkomst-under-gräns', 'bevisbekräftelse')
struct('le:answer', 'rabattkort', 'testansökningar', 'ansökan-Ada', 'Ada')
struct('le:answer', 'rabattkort', 'testansökningar', 'ansökan-Bo', 'Bo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
