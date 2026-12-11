// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'conflitos', 'registo de a porta', 4)
struct('le:answer', 'conflitos', 'registo de a porta', 5)
struct('le:answer', 'alterações', 'registo de a porta', 5, 5, 'incluída')
struct('le:answer', 'alterações', 'registo de a porta', 6, 6, 'incluída')
struct('le:answer', 'alterações', 'registo de a porta', 5, 2, 'expirada')
struct('le:answer', 'alterações', 'registo de a porta', 6, 3, 'expirada')
struct('le:answer', 'veredictos', 'registo de a porta', 5, 'fechada')
struct('le:answer', 'veredictos', 'registo de a porta', 6, 'fechada')
struct('le:answer', 'veredictos', 'registo de a porta', 4, 'indeterminado')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
