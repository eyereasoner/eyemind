// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'walking distance', 3)
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'independent movement', 2)
struct('le:answer', 'scores', 'dossier-Zoë', 'dossier-Zoë', 'use of transport', 1)
struct('le:answer', 'scores', 'dossier-Milan', 'dossier-Milan', 'walking distance', 4)
struct('le:answer', 'scores', 'dossier-Milan', 'dossier-Milan', 'independent movement', 3)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'walking distance', 1)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'independent movement', 2)
struct('le:answer', 'scores', 'dossier-Samira', 'dossier-Samira', 'use of transport', 3)
struct('le:answer', 'missing-scores', 'dossier-Milan', 'dossier-Milan', 'EU Disability Card', 'use of transport')
struct('le:answer', 'assessment', 'dossier-Zoë', 'dossier-Zoë', 'EU Disability Card', 'not eligible')
struct('le:answer', 'assessment', 'dossier-Zoë', 'dossier-Zoë', 'reserved parking space', 'eligible')
struct('le:answer', 'assessment', 'dossier-Milan', 'dossier-Milan', 'EU Disability Card', 'incomplete')
struct('le:answer', 'assessment', 'dossier-Milan', 'dossier-Milan', 'reserved parking space', 'eligible')
struct('le:answer', 'assessment', 'dossier-Samira', 'dossier-Samira', 'reserved parking space', 'not eligible')
struct('le:answer', 'assessment', 'dossier-Samira', 'dossier-Samira', 'EU Disability Card', 'eligible')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
