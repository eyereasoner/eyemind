// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Punktzahlen', 'dossier-Zoë', 'dossier-Zoë', 'Gehstrecke', 3)
struct('le:answer', 'Punktzahlen', 'dossier-Zoë', 'dossier-Zoë', 'selbständige Fortbewegung', 2)
struct('le:answer', 'Punktzahlen', 'dossier-Zoë', 'dossier-Zoë', 'Nutzung von Verkehrsmitteln', 1)
struct('le:answer', 'Punktzahlen', 'dossier-Milan', 'dossier-Milan', 'Gehstrecke', 4)
struct('le:answer', 'Punktzahlen', 'dossier-Milan', 'dossier-Milan', 'selbständige Fortbewegung', 3)
struct('le:answer', 'Punktzahlen', 'dossier-Samira', 'dossier-Samira', 'Gehstrecke', 1)
struct('le:answer', 'Punktzahlen', 'dossier-Samira', 'dossier-Samira', 'selbständige Fortbewegung', 2)
struct('le:answer', 'Punktzahlen', 'dossier-Samira', 'dossier-Samira', 'Nutzung von Verkehrsmitteln', 3)
struct('le:answer', 'fehlende-Punktzahlen', 'dossier-Milan', 'dossier-Milan', 'EU-Behindertenausweis', 'Nutzung von Verkehrsmitteln')
struct('le:answer', 'Beurteilung', 'dossier-Zoë', 'dossier-Zoë', 'EU-Behindertenausweis', 'nicht berechtigt')
struct('le:answer', 'Beurteilung', 'dossier-Zoë', 'dossier-Zoë', 'Behindertenparkplatz', 'berechtigt')
struct('le:answer', 'Beurteilung', 'dossier-Milan', 'dossier-Milan', 'EU-Behindertenausweis', 'unvollständig')
struct('le:answer', 'Beurteilung', 'dossier-Milan', 'dossier-Milan', 'Behindertenparkplatz', 'berechtigt')
struct('le:answer', 'Beurteilung', 'dossier-Samira', 'dossier-Samira', 'Behindertenparkplatz', 'nicht berechtigt')
struct('le:answer', 'Beurteilung', 'dossier-Samira', 'dossier-Samira', 'EU-Behindertenausweis', 'berechtigt')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
