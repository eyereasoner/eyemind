// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'πολίτες', 'οικογένειες', 'Εύα')
struct('le:answer', 'πολίτες', 'οικογένειες', 'Γκουέν')
struct('le:answer', 'γονείς', 'οικογένειες', 'Φαρίντ', 'Άννα')
struct('le:answer', 'γονείς', 'οικογένειες', 'Γκουέν', 'Ούγκο')
struct('le:answer', 'πολίτες', 'οικογένειες', 'Άννα')
struct('le:answer', 'γονείς', 'οικογένειες', 'Άννα', 'Μπεν')
struct('le:answer', 'γονείς', 'οικογένειες', 'Άννα', 'Τζο')
struct('le:answer', 'πολίτες', 'οικογένειες', 'Μπεν')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
