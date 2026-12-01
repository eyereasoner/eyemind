// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'versies', 'verblijf', 'verblijfsbesluit', date(2026, 1, 1), 'Awb-1994', 'Awb')
struct('le:answer', 'versies', 'verblijf', 'verblijfsbesluit', date(2026, 1, 1), 'Vw2000-2000', 'Vw2000')
struct('le:answer', 'versies', 'algemeen', 'algemeen-besluit', date(2026, 1, 1), 'Awb-1994', 'Awb')
struct('le:answer', 'versies', 'proefversie', 'besluit-voor-wissel', date(2026, 1, 1), 'Awb-1994', 'Awb')
struct('le:answer', 'versies', 'proefversie', 'besluit-voor-wissel', date(2026, 1, 1), 'Vw2000-2000', 'Vw2000')
struct('le:answer', 'versies', 'proefversie', 'besluit-op-wissel', date(2026, 1, 2), 'Awb-1994', 'Awb')
struct('le:answer', 'versies', 'proefversie', 'besluit-op-wissel', date(2026, 1, 2), 'Vw2000-proefversie', 'Vw2000')
struct('le:answer', 'bevoegdheid', 'verblijf', 'verblijfsbesluit', 'Vw 2000 14 lid 1')
struct('le:answer', 'bevoegdheid', 'proefversie', 'besluit-voor-wissel', 'Vw 2000 14 lid 1')
struct('le:answer', 'bevoegdheid', 'proefversie', 'besluit-op-wissel', 'Vw 2000 14 lid 1')
struct('le:answer', 'motivering', 'verblijf', 'verblijfsbesluit', 'Awb 3:46')
struct('le:answer', 'motivering', 'algemeen', 'algemeen-besluit', 'Awb 3:46')
struct('le:answer', 'motivering', 'proefversie', 'besluit-voor-wissel', 'Awb 3:46')
struct('le:answer', 'motivering', 'proefversie', 'besluit-op-wissel', 'Awb 3:46')
struct('le:answer', 'termijn', 'verblijf', 'verblijfsbesluit', 4, 'Vw 2000 69 lid 1')
struct('le:answer', 'termijn', 'algemeen', 'algemeen-besluit', 6, 'Awb 6:7')
struct('le:answer', 'termijn', 'proefversie', 'besluit-voor-wissel', 4, 'Vw 2000 69 lid 1')
struct('le:answer', 'termijn', 'proefversie', 'besluit-op-wissel', 5, 'fictief proefartikel')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
