// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'esclusi', 'negozio online', 'riparazione-caldaia', 'articolo 16(a)')
struct('le:answer', 'esclusi', 'negozio online', 'ordine-anello-inciso', 'articolo 16(c)')
struct('le:answer', 'esclusi', 'negozio online', 'ordine-crema-viso', 'articolo 16(e)')
struct('le:answer', 'periodi', 'negozio online', 'ordine-cuffie', date(2026, 3, 18))
struct('le:answer', 'periodi', 'negozio online', 'ordine-giacca', date(2026, 3, 18))
struct('le:answer', 'periodi', 'negozio online', 'ordine-corso-di-lingua', date(2026, 3, 16))
struct('le:answer', 'periodi', 'negozio online', 'ordine-macchina-caffè', date(2026, 4, 24))
struct('le:answer', 'validi', 'negozio online', 'ordine-cuffie')
struct('le:answer', 'validi', 'negozio online', 'ordine-macchina-caffè')
struct('le:answer', 'validi', 'negozio online', 'ordine-corso-di-lingua')
struct('le:answer', 'tardivi', 'negozio online', 'ordine-giacca')
struct('le:answer', 'rimborsi', 'negozio online', 125, 'ordine-cuffie', date(2026, 3, 29))
struct('le:answer', 'rimborsi', 'negozio online', 210, 'ordine-macchina-caffè', date(2026, 5, 4))
struct('le:answer', 'rimborsi', 'negozio online', 300, 'ordine-corso-di-lingua', date(2026, 3, 24))
struct('le:answer', 'trattenuti', 'negozio online', 'ordine-macchina-caffè')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
