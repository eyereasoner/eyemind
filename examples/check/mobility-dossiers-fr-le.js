// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'distance de marche', 3)
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'déplacement autonome', 2)
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'usage des transports', 1)
struct('le:answer', 'scores', 'dossier-Milan', 'dossier-Milan', 'distance de marche', 4)
struct('le:answer', 'scores', 'dossier-Milan', 'dossier-Milan', 'déplacement autonome', 3)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'distance de marche', 1)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'déplacement autonome', 2)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'usage des transports', 3)
struct('le:answer', 'scores-manquants', 'dossier-Milan', 'dossier-Milan', 'carte européenne du handicap', 'usage des transports')
struct('le:answer', 'évaluation', 'dossier-Zoë', 'dossier-Zoë', 'carte européenne du handicap', 'non admissible')
struct('le:answer', 'évaluation', 'dossier-Zoë', 'dossier-Zoë', 'place de stationnement réservée', 'admissible')
struct('le:answer', 'évaluation', 'dossier-Milan', 'dossier-Milan', 'carte européenne du handicap', 'incomplet')
struct('le:answer', 'évaluation', 'dossier-Milan', 'dossier-Milan', 'place de stationnement réservée', 'admissible')
struct('le:answer', 'évaluation', 'dossier-Samira', 'dossier-Samira', 'place de stationnement réservée', 'non admissible')
struct('le:answer', 'évaluation', 'dossier-Samira', 'dossier-Samira', 'carte européenne du handicap', 'admissible')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
