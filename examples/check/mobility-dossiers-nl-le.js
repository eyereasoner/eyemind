// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'loopafstand', 3)
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'zelfstandig verplaatsen', 2)
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'gebruik van vervoer', 1)
struct('le:answer', 'scores', 'dossier-Milan', 'dossier-Milan', 'loopafstand', 4)
struct('le:answer', 'scores', 'dossier-Milan', 'dossier-Milan', 'zelfstandig verplaatsen', 3)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'loopafstand', 1)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'zelfstandig verplaatsen', 2)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'gebruik van vervoer', 3)
struct('le:answer', 'ontbrekende-scores', 'dossier-Milan', 'dossier-Milan', 'EU-handicaptenkaart', 'gebruik van vervoer')
struct('le:answer', 'beoordeling', 'dossier-Zoë', 'dossier-Zoë', 'EU-handicaptenkaart', 'niet in aanmerking')
struct('le:answer', 'beoordeling', 'dossier-Zoë', 'dossier-Zoë', 'voorbehouden parkeerplaats', 'in aanmerking')
struct('le:answer', 'beoordeling', 'dossier-Milan', 'dossier-Milan', 'EU-handicaptenkaart', 'onvolledig')
struct('le:answer', 'beoordeling', 'dossier-Milan', 'dossier-Milan', 'voorbehouden parkeerplaats', 'in aanmerking')
struct('le:answer', 'beoordeling', 'dossier-Samira', 'dossier-Samira', 'voorbehouden parkeerplaats', 'niet in aanmerking')
struct('le:answer', 'beoordeling', 'dossier-Samira', 'dossier-Samira', 'EU-handicaptenkaart', 'in aanmerking')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
