// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'mancanti', 'alberi', 'albero-centro', 'liceità', 'consenso-vicino')
struct('le:answer', 'mancanti', 'alberi', 'albero-centro', 'diritto-di-opposizione', 'più-alto-del-muro-divisorio')
struct('le:answer', 'mancanti', 'alberi', 'albero-centro', 'risarcimento', 'data-diffida')
struct('le:answer', 'mancanti', 'alberi', 'albero-esterno', 'liceità', 'consenso-vicino')
struct('le:answer', 'mancanti', 'alberi', 'albero-esterno', 'diritto-di-opposizione', 'più-alto-del-muro-divisorio')
struct('le:answer', 'mancanti', 'alberi', 'albero-esterno', 'risarcimento', 'data-diffida')
struct('le:answer', 'centimetri', 'alberi', 'albero-centro', 100, 'fictieve APV 2.75')
struct('le:answer', 'centimetri', 'alberi', 'albero-esterno', 200, 'BW 5:42 lid 2')
struct('le:answer', 'metri', 'alberi', 'albero-centro', 1)
struct('le:answer', 'metri', 'alberi', 'albero-esterno', 2)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
