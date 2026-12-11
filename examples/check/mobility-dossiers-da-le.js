// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'scorer', 'dossier-Zoë', 'dossier-Zoë', 'gangdistance', 3)
struct('le:answer', 'scorer', 'dossier-Zoë', 'dossier-Zoë', 'selvstændig færden', 2)
struct('le:answer', 'scorer', 'dossier-Zoë', 'dossier-Zoë', 'brug af transportmidler', 1)
struct('le:answer', 'scorer', 'dossier-Milan', 'dossier-Milan', 'gangdistance', 4)
struct('le:answer', 'scorer', 'dossier-Milan', 'dossier-Milan', 'selvstændig færden', 3)
struct('le:answer', 'scorer', 'dossier-Samira', 'dossier-Samira', 'gangdistance', 1)
struct('le:answer', 'scorer', 'dossier-Samira', 'dossier-Samira', 'selvstændig færden', 2)
struct('le:answer', 'scorer', 'dossier-Samira', 'dossier-Samira', 'brug af transportmidler', 3)
struct('le:answer', 'manglende-scorer', 'dossier-Milan', 'dossier-Milan', 'EU-handicapkort', 'brug af transportmidler')
struct('le:answer', 'vurdering', 'dossier-Zoë', 'dossier-Zoë', 'EU-handicapkort', 'ikke berettiget')
struct('le:answer', 'vurdering', 'dossier-Zoë', 'dossier-Zoë', 'reserveret parkeringsplads', 'berettiget')
struct('le:answer', 'vurdering', 'dossier-Milan', 'dossier-Milan', 'EU-handicapkort', 'ufuldstændig')
struct('le:answer', 'vurdering', 'dossier-Milan', 'dossier-Milan', 'reserveret parkeringsplads', 'berettiget')
struct('le:answer', 'vurdering', 'dossier-Samira', 'dossier-Samira', 'reserveret parkeringsplads', 'ikke berettiget')
struct('le:answer', 'vurdering', 'dossier-Samira', 'dossier-Samira', 'EU-handicapkort', 'berettiget')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
