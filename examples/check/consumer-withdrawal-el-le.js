// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'αποκλεισμένες', 'ηλεκτρονικό-κατάστημα', 'επισκευή-λέβητα', 'άρθρο 16(α)')
struct('le:answer', 'αποκλεισμένες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-χαραγμένου-δαχτυλιδιού', 'άρθρο 16(γ)')
struct('le:answer', 'αποκλεισμένες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-κρέμας-προσώπου', 'άρθρο 16(ε)')
struct('le:answer', 'προθεσμίες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-ακουστικών', date(2026, 3, 18))
struct('le:answer', 'προθεσμίες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-μπουφάν', date(2026, 3, 18))
struct('le:answer', 'προθεσμίες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-μαθημάτων-γλώσσας', date(2026, 3, 16))
struct('le:answer', 'προθεσμίες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-καφετιέρας', date(2026, 4, 24))
struct('le:answer', 'έγκυρες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-ακουστικών')
struct('le:answer', 'έγκυρες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-καφετιέρας')
struct('le:answer', 'έγκυρες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-μαθημάτων-γλώσσας')
struct('le:answer', 'εκπρόθεσμες', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-μπουφάν')
struct('le:answer', 'επιστροφές', 'ηλεκτρονικό-κατάστημα', 125, 'παραγγελία-ακουστικών', date(2026, 3, 29))
struct('le:answer', 'επιστροφές', 'ηλεκτρονικό-κατάστημα', 210, 'παραγγελία-καφετιέρας', date(2026, 5, 4))
struct('le:answer', 'επιστροφές', 'ηλεκτρονικό-κατάστημα', 300, 'παραγγελία-μαθημάτων-γλώσσας', date(2026, 3, 24))
struct('le:answer', 'παρακρατήσεις', 'ηλεκτρονικό-κατάστημα', 'παραγγελία-καφετιέρας')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
