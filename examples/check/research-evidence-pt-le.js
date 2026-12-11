// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'relatórios', 'registo de publicações', 'relatório-piloto', 'arrefecimento', 'piloto-telhado', date(2026, 2, 10))
struct('le:answer', 'relatórios', 'registo de publicações', 'relatório-piloto', 'arrefecimento', 'piloto-telhado', date(2026, 3, 10))
struct('le:answer', 'relatórios', 'registo de publicações', 'relatório-de-replicação', 'efeito-incerto', 'replicação-telhado', date(2026, 3, 10))
struct('le:answer', 'relatórios', 'registo de publicações', 'relatório-piloto', 'arrefecimento', 'piloto-telhado', date(2026, 4, 10))
struct('le:answer', 'relatórios', 'registo de publicações', 'relatório-corrigido', 'arrefecimento', 'replicação-telhado', date(2026, 4, 10))
struct('le:answer', 'avaliações', 'registo de publicações', date(2026, 1, 31), 'sem-resultados')
struct('le:answer', 'avaliações', 'registo de publicações', date(2026, 2, 10), 'apoio-preliminar')
struct('le:answer', 'avaliações', 'registo de publicações', date(2026, 3, 10), 'resultados-mistos')
struct('le:answer', 'avaliações', 'registo de publicações', date(2026, 4, 10), 'apoio-replicado')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
