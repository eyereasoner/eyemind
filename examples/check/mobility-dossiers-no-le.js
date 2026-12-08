// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'poeng', 'dossier-Zoë', 'dossier-Zoë', 'gangavstand', 3)
struct('le:answer', 'poeng', 'dossier-Zoë', 'dossier-Zoë', 'selvstendig forflytning', 2)
struct('le:answer', 'poeng', 'dossier-Zoë', 'dossier-Zoë', 'bruk av transportmidler', 1)
struct('le:answer', 'poeng', 'dossier-Milan', 'dossier-Milan', 'gangavstand', 4)
struct('le:answer', 'poeng', 'dossier-Milan', 'dossier-Milan', 'selvstendig forflytning', 3)
struct('le:answer', 'poeng', 'dossier-Samira', 'dossier-Samira', 'gangavstand', 1)
struct('le:answer', 'poeng', 'dossier-Samira', 'dossier-Samira', 'selvstendig forflytning', 2)
struct('le:answer', 'poeng', 'dossier-Samira', 'dossier-Samira', 'bruk av transportmidler', 3)
struct('le:answer', 'manglende-poeng', 'dossier-Milan', 'dossier-Milan', 'EU-funksjonshemmingskort', 'bruk av transportmidler')
struct('le:answer', 'vurdering', 'dossier-Zoë', 'dossier-Zoë', 'EU-funksjonshemmingskort', 'ikke berettiget')
struct('le:answer', 'vurdering', 'dossier-Zoë', 'dossier-Zoë', 'reservert parkeringsplass', 'berettiget')
struct('le:answer', 'vurdering', 'dossier-Milan', 'dossier-Milan', 'EU-funksjonshemmingskort', 'ufullstendig')
struct('le:answer', 'vurdering', 'dossier-Milan', 'dossier-Milan', 'reservert parkeringsplass', 'berettiget')
struct('le:answer', 'vurdering', 'dossier-Samira', 'dossier-Samira', 'reservert parkeringsplass', 'ikke berettiget')
struct('le:answer', 'vurdering', 'dossier-Samira', 'dossier-Samira', 'EU-funksjonshemmingskort', 'berettiget')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
