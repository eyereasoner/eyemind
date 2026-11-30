// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'roots', 'polynomials', 'quartic', [-1, -1], 1)
struct('le:answer', 'roots', 'polynomials', 'quartic', [-1, 1], 1)
struct('le:answer', 'roots', 'polynomials', 'quartic', [1, -1], 1)
struct('le:answer', 'roots', 'polynomials', 'quartic', [1, 1], 1)
struct('le:answer', 'roots', 'polynomials', 'sextic', [0, -1], 2)
struct('le:answer', 'roots', 'polynomials', 'sextic', [0, 0], 1)
struct('le:answer', 'roots', 'polynomials', 'sextic', [1, 1], 3)
struct('le:answer', 'approximations', 'polynomials', 'floating quartic', [-0.5946035575013641, -0.5946035575013641], 1e-12)
struct('le:answer', 'approximations', 'polynomials', 'floating quartic', [-0.5946035575013641, 0.5946035575013641], 1e-12)
struct('le:answer', 'approximations', 'polynomials', 'floating quartic', [0.5946035575013641, -0.5946035575013641], 1e-12)
struct('le:answer', 'approximations', 'polynomials', 'floating quartic', [0.5946035575013641, 0.5946035575013641], 1e-12)
struct('le:answer', 'completeness', 'polynomials', 'quartic', 4, 4)
struct('le:answer', 'completeness', 'polynomials', 'sextic', 6, 6)

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
