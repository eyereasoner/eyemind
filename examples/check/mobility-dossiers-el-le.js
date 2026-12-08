// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'βαθμολογίες', 'dossier-Zoë', 'dossier-Zoë', 'απόσταση βάδισης', 3)
struct('le:answer', 'βαθμολογίες', 'dossier-Zoë', 'dossier-Zoë', 'αυτόνομη μετακίνηση', 2)
struct('le:answer', 'βαθμολογίες', 'dossier-Zoë', 'dossier-Zoë', 'χρήση μεταφορικών μέσων', 1)
struct('le:answer', 'βαθμολογίες', 'dossier-Milan', 'dossier-Milan', 'απόσταση βάδισης', 4)
struct('le:answer', 'βαθμολογίες', 'dossier-Milan', 'dossier-Milan', 'αυτόνομη μετακίνηση', 3)
struct('le:answer', 'βαθμολογίες', 'dossier-Samira', 'dossier-Samira', 'απόσταση βάδισης', 1)
struct('le:answer', 'βαθμολογίες', 'dossier-Samira', 'dossier-Samira', 'αυτόνομη μετακίνηση', 2)
struct('le:answer', 'βαθμολογίες', 'dossier-Samira', 'dossier-Samira', 'χρήση μεταφορικών μέσων', 3)
struct('le:answer', 'ελλείπουσες-βαθμολογίες', 'dossier-Milan', 'dossier-Milan', 'Ευρωπαϊκή Κάρτα Αναπηρίας', 'χρήση μεταφορικών μέσων')
struct('le:answer', 'αξιολόγηση', 'dossier-Zoë', 'dossier-Zoë', 'Ευρωπαϊκή Κάρτα Αναπηρίας', 'μη επιλέξιμος')
struct('le:answer', 'αξιολόγηση', 'dossier-Zoë', 'dossier-Zoë', 'δεσμευμένη θέση στάθμευσης', 'επιλέξιμος')
struct('le:answer', 'αξιολόγηση', 'dossier-Milan', 'dossier-Milan', 'Ευρωπαϊκή Κάρτα Αναπηρίας', 'ελλιπής')
struct('le:answer', 'αξιολόγηση', 'dossier-Milan', 'dossier-Milan', 'δεσμευμένη θέση στάθμευσης', 'επιλέξιμος')
struct('le:answer', 'αξιολόγηση', 'dossier-Samira', 'dossier-Samira', 'δεσμευμένη θέση στάθμευσης', 'μη επιλέξιμος')
struct('le:answer', 'αξιολόγηση', 'dossier-Samira', 'dossier-Samira', 'Ευρωπαϊκή Κάρτα Αναπηρίας', 'επιλέξιμος')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
