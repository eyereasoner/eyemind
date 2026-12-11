// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'poäng', 'dossier-Zoë', 'dossier-Zoë', 'gångavstånd', 3)
struct('le:answer', 'poäng', 'dossier-Zoë', 'dossier-Zoë', 'självständig förflyttning', 2)
struct('le:answer', 'poäng', 'dossier-Zoë', 'dossier-Zoë', 'användning av transportmedel', 1)
struct('le:answer', 'poäng', 'dossier-Milan', 'dossier-Milan', 'gångavstånd', 4)
struct('le:answer', 'poäng', 'dossier-Milan', 'dossier-Milan', 'självständig förflyttning', 3)
struct('le:answer', 'poäng', 'dossier-Samira', 'dossier-Samira', 'gångavstånd', 1)
struct('le:answer', 'poäng', 'dossier-Samira', 'dossier-Samira', 'självständig förflyttning', 2)
struct('le:answer', 'poäng', 'dossier-Samira', 'dossier-Samira', 'användning av transportmedel', 3)
struct('le:answer', 'saknade-poäng', 'dossier-Milan', 'dossier-Milan', 'EU-funktionshinderkort', 'användning av transportmedel')
struct('le:answer', 'bedömning', 'dossier-Zoë', 'dossier-Zoë', 'EU-funktionshinderkort', 'inte berättigad')
struct('le:answer', 'bedömning', 'dossier-Zoë', 'dossier-Zoë', 'reserverad parkeringsplats', 'berättigad')
struct('le:answer', 'bedömning', 'dossier-Milan', 'dossier-Milan', 'EU-funktionshinderkort', 'ofullständig')
struct('le:answer', 'bedömning', 'dossier-Milan', 'dossier-Milan', 'reserverad parkeringsplats', 'berättigad')
struct('le:answer', 'bedömning', 'dossier-Samira', 'dossier-Samira', 'reserverad parkeringsplats', 'inte berättigad')
struct('le:answer', 'bedömning', 'dossier-Samira', 'dossier-Samira', 'EU-funktionshinderkort', 'berättigad')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
