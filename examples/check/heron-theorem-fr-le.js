// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'aires', 'côtés', 'rectangle', 6.0)
struct('le:answer', 'aires', 'côtés', 'équilatéral', 0.4330127018922193)
struct('le:answer', 'aires', 'côtés', 'isocèle', 12.0)
struct('le:answer', 'aires', 'côtés', 'scalène', 26.832815729997478)
struct('le:answer', 'aires', 'côtés', 'aligné', 0.0)
struct('le:answer', 'aires', 'côtés', 'côtés fractionnaires', 5.84605155211618)
struct('le:answer', 'vérifications', 'côtés', 'rectangle')
struct('le:answer', 'vérifications', 'côtés', 'équilatéral')
struct('le:answer', 'vérifications', 'côtés', 'isocèle')
struct('le:answer', 'vérifications', 'côtés', 'scalène')
struct('le:answer', 'vérifications', 'côtés', 'aligné')
struct('le:answer', 'vérifications', 'côtés', 'côtés fractionnaires')
struct('le:answer', 'états', 'côtés', 'rectangle', 'valide')
struct('le:answer', 'états', 'côtés', 'équilatéral', 'valide')
struct('le:answer', 'états', 'côtés', 'isocèle', 'valide')
struct('le:answer', 'états', 'côtés', 'scalène', 'valide')
struct('le:answer', 'états', 'côtés', 'côtés fractionnaires', 'valide')
struct('le:answer', 'états', 'côtés', 'aligné', 'dégénéré')
struct('le:answer', 'états', 'côtés', 'côté trop long', 'invalide')
struct('le:answer', 'états', 'côtés', 'côté nul', 'invalide')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
