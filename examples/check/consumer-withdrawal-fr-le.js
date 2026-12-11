// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'exclus', 'boutique en ligne', 'réparation-chaudière', 'article 16(a)')
struct('le:answer', 'exclus', 'boutique en ligne', 'commande-bague-gravée', 'article 16(c)')
struct('le:answer', 'exclus', 'boutique en ligne', 'commande-crème-visage', 'article 16(e)')
struct('le:answer', 'délais', 'boutique en ligne', 'commande-casque', date(2026, 3, 18))
struct('le:answer', 'délais', 'boutique en ligne', 'commande-veste', date(2026, 3, 18))
struct('le:answer', 'délais', 'boutique en ligne', 'commande-cours-de-langue', date(2026, 3, 16))
struct('le:answer', 'délais', 'boutique en ligne', 'commande-machine-à-café', date(2026, 4, 24))
struct('le:answer', 'valables', 'boutique en ligne', 'commande-casque')
struct('le:answer', 'valables', 'boutique en ligne', 'commande-machine-à-café')
struct('le:answer', 'valables', 'boutique en ligne', 'commande-cours-de-langue')
struct('le:answer', 'tardives', 'boutique en ligne', 'commande-veste')
struct('le:answer', 'remboursements', 'boutique en ligne', 125, 'commande-casque', date(2026, 3, 29))
struct('le:answer', 'remboursements', 'boutique en ligne', 210, 'commande-machine-à-café', date(2026, 5, 4))
struct('le:answer', 'remboursements', 'boutique en ligne', 300, 'commande-cours-de-langue', date(2026, 3, 24))
struct('le:answer', 'différés', 'boutique en ligne', 'commande-machine-à-café')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
