// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'stopnie', 'sześć wierzchołków', 'v1', 4)
struct('le:answer', 'stopnie', 'sześć wierzchołków', 'v2', 4)
struct('le:answer', 'stopnie', 'sześć wierzchołków', 'v3', 4)
struct('le:answer', 'stopnie', 'sześć wierzchołków', 'v4', 4)
struct('le:answer', 'stopnie', 'sześć wierzchołków', 'v5', 2)
struct('le:answer', 'stopnie', 'sześć wierzchołków', 'v6', 4)
struct('le:answer', 'stopnie', 'otwarty łańcuch', 'v1', 1)
struct('le:answer', 'stopnie', 'otwarty łańcuch', 'v2', 2)
struct('le:answer', 'stopnie', 'otwarty łańcuch', 'v3', 1)
struct('le:answer', 'stopnie', 'dwa trójkąty', 'v1', 2)
struct('le:answer', 'stopnie', 'dwa trójkąty', 'v2', 2)
struct('le:answer', 'stopnie', 'dwa trójkąty', 'v3', 2)
struct('le:answer', 'stopnie', 'dwa trójkąty', 'v4', 2)
struct('le:answer', 'stopnie', 'dwa trójkąty', 'v5', 2)
struct('le:answer', 'stopnie', 'dwa trójkąty', 'v6', 2)
struct('le:answer', 'cykle', 'sześć wierzchołków', 'istnieje cykl')
struct('le:answer', 'cykle', 'otwarty łańcuch', 'nieparzysty stopień')
struct('le:answer', 'cykle', 'dwa trójkąty', 'niespójny')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
