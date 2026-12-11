// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'excluídos', 'loja online', 'reparação-caldeira', 'artigo 16(a)')
struct('le:answer', 'excluídos', 'loja online', 'encomenda-anel-gravado', 'artigo 16(c)')
struct('le:answer', 'excluídos', 'loja online', 'encomenda-creme-facial', 'artigo 16(e)')
struct('le:answer', 'prazos', 'loja online', 'encomenda-auscultadores', date(2026, 3, 18))
struct('le:answer', 'prazos', 'loja online', 'encomenda-casaco', date(2026, 3, 18))
struct('le:answer', 'prazos', 'loja online', 'encomenda-curso-de-línguas', date(2026, 3, 16))
struct('le:answer', 'prazos', 'loja online', 'encomenda-máquina-de-café', date(2026, 4, 24))
struct('le:answer', 'válidas', 'loja online', 'encomenda-auscultadores')
struct('le:answer', 'válidas', 'loja online', 'encomenda-máquina-de-café')
struct('le:answer', 'válidas', 'loja online', 'encomenda-curso-de-línguas')
struct('le:answer', 'tardias', 'loja online', 'encomenda-casaco')
struct('le:answer', 'reembolsos', 'loja online', 125, 'encomenda-auscultadores', date(2026, 3, 29))
struct('le:answer', 'reembolsos', 'loja online', 210, 'encomenda-máquina-de-café', date(2026, 5, 4))
struct('le:answer', 'reembolsos', 'loja online', 300, 'encomenda-curso-de-línguas', date(2026, 3, 24))
struct('le:answer', 'retidos', 'loja online', 'encomenda-máquina-de-café')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
