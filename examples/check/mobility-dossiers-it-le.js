// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'punteggi', 'dossier-Zoë', 'dossier-Zoë', 'distanza di cammino', 3)
struct('le:answer', 'punteggi', 'dossier-Zoë', 'dossier-Zoë', 'spostamento autonomo', 2)
struct('le:answer', 'punteggi', 'dossier-Zoë', 'dossier-Zoë', 'uso dei trasporti', 1)
struct('le:answer', 'punteggi', 'dossier-Milan', 'dossier-Milan', 'distanza di cammino', 4)
struct('le:answer', 'punteggi', 'dossier-Milan', 'dossier-Milan', 'spostamento autonomo', 3)
struct('le:answer', 'punteggi', 'dossier-Samira', 'dossier-Samira', 'distanza di cammino', 1)
struct('le:answer', 'punteggi', 'dossier-Samira', 'dossier-Samira', 'spostamento autonomo', 2)
struct('le:answer', 'punteggi', 'dossier-Samira', 'dossier-Samira', 'uso dei trasporti', 3)
struct('le:answer', 'punteggi-mancanti', 'dossier-Milan', 'dossier-Milan', 'Carta europea della disabilità', 'uso dei trasporti')
struct('le:answer', 'valutazione', 'dossier-Zoë', 'dossier-Zoë', 'Carta europea della disabilità', 'non idoneo')
struct('le:answer', 'valutazione', 'dossier-Zoë', 'dossier-Zoë', 'posto auto riservato', 'idoneo')
struct('le:answer', 'valutazione', 'dossier-Milan', 'dossier-Milan', 'Carta europea della disabilità', 'incompleto')
struct('le:answer', 'valutazione', 'dossier-Milan', 'dossier-Milan', 'posto auto riservato', 'idoneo')
struct('le:answer', 'valutazione', 'dossier-Samira', 'dossier-Samira', 'posto auto riservato', 'non idoneo')
struct('le:answer', 'valutazione', 'dossier-Samira', 'dossier-Samira', 'Carta europea della disabilità', 'idoneo')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
